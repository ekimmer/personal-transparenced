require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const compression = require("compression");
const { z } = require("zod");
const { v4: uuidv4 } = require("uuid");
const { CognitoJwtVerifier } = require("aws-jwt-verify");
const { CognitoIdentityProviderClient, AdminAddUserToGroupCommand } = require("@aws-sdk/client-cognito-identity-provider");
const { SESv2Client, SendEmailCommand } = require("@aws-sdk/client-sesv2");
const { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand, PutCommand, QueryCommand, UpdateCommand } = require("@aws-sdk/lib-dynamodb");

const app = express();

const PORT = Number(process.env.PORT || 9090);
const AWS_REGION = process.env.AWS_REGION || "us-east-1";
const USERS_TABLE_NAME = process.env.USERS_TABLE_NAME || "";
const ENTITIES_TABLE_NAME = process.env.ENTITIES_TABLE_NAME || "";
const COGNITO_USER_POOL_ID = process.env.COGNITO_USER_POOL_ID || "";
const COGNITO_CLIENT_ID = process.env.COGNITO_CLIENT_ID || "";
const DEVOPS_GROUP_NAME = process.env.DEVOPS_GROUP_NAME || "DevOps";
const APP_BASE_URL = process.env.APP_BASE_URL || "http://localhost:5173";
const SES_FROM_EMAIL = process.env.SES_FROM_EMAIL || "";
const DOCUMENTS_BUCKET_NAME = process.env.DOCUMENTS_BUCKET_NAME || "";
const CORS_ORIGINS = (process.env.CORS_ALLOWED_ORIGINS || "http://localhost:5173,http://127.0.0.1:5173")
  .split(",")
  .map((v) => v.trim())
  .filter(Boolean);

const dynamo = DynamoDBDocumentClient.from(new DynamoDBClient({ region: AWS_REGION }));
const cognitoIdp = new CognitoIdentityProviderClient({ region: AWS_REGION });
const ses = new SESv2Client({ region: AWS_REGION });
const s3 = new S3Client({ region: AWS_REGION });
const verifier = COGNITO_USER_POOL_ID && COGNITO_CLIENT_ID
  ? CognitoJwtVerifier.create({
      userPoolId: COGNITO_USER_POOL_ID,
      tokenUse: "id",
      clientId: COGNITO_CLIENT_ID,
    })
  : null;

const missingEnv = [
  !USERS_TABLE_NAME ? "USERS_TABLE_NAME" : null,
  !ENTITIES_TABLE_NAME ? "ENTITIES_TABLE_NAME" : null,
  !COGNITO_USER_POOL_ID ? "COGNITO_USER_POOL_ID" : null,
  !COGNITO_CLIENT_ID ? "COGNITO_CLIENT_ID" : null,
  !DOCUMENTS_BUCKET_NAME ? "DOCUMENTS_BUCKET_NAME" : null,
].filter(Boolean);
if (missingEnv.length > 0) {
  console.warn(`[backend] Missing required env vars: ${missingEnv.join(", ")}`);
}

app.use(helmet());
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || CORS_ORIGINS.includes(origin)) return cb(null, true);
    return cb(new Error("CORS blocked"), false);
  },
  credentials: true,
}));
app.use(compression());
app.use(express.json({ limit: "1mb" }));

// Normalize API Gateway/Lambda request paths to local-style `/api/...` routes.
// Some gateway integrations can forward paths as `/dev/...` or without the `/api` base.
app.use((req, _res, next) => {
  const stagePrefix = /^\/(dev|prod)(?=\/|$)/;
  if (stagePrefix.test(req.url)) {
    req.url = req.url.replace(stagePrefix, "") || "/";
  }
  if (!req.url.startsWith("/api")) {
    req.url = `/api${req.url.startsWith("/") ? "" : "/"}${req.url}`;
  }
  next();
});

app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const ms = Date.now() - start;
    console.log(`${res.statusCode} ${req.method} ${req.originalUrl} ${ms}ms`);
  });
  next();
});

function err(res, status, message, code = "error") {
  return res.status(status).json({ error: message, code });
}

async function authRequired(req, res, next) {
  try {
    if (!verifier) return err(res, 500, "Backend auth verifier is not configured", "auth_not_configured");
    const auth = req.headers.authorization || "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : "";
    if (!token) return err(res, 401, "Unauthorized", "missing_token");
    const claims = await verifier.verify(token);
    req.auth = {
      sub: claims.sub,
      email: claims.email || "",
      groups: claims["cognito:groups"] || [],
    };
    return next();
  } catch {
    return err(res, 401, "Unauthorized", "invalid_token");
  }
}

function isDevops(req) {
  const groups = Array.isArray(req.auth?.groups) ? req.auth.groups : [];
  return groups.includes("DevOps") || groups.includes("devops");
}

async function getMembership(orgId, userId) {
  const ownMembership = await dynamo.send(new QueryCommand({
    TableName: ENTITIES_TABLE_NAME,
    IndexName: "ByOrg",
    KeyConditionExpression: "org_id = :org AND user_id = :uid",
    ExpressionAttributeValues: { ":org": orgId, ":uid": userId },
    Limit: 1,
  }));
  return ownMembership.Items?.[0] || null;
}

function canInvite(memberRole, targetRole) {
  if (memberRole === "admin") return ["admin", "tutor", "parent", "student"].includes(targetRole);
  if (memberRole === "tutor") return ["parent", "student"].includes(targetRole);
  return false;
}

function canManageOrgDocuments(req, membership) {
  if (isDevops(req)) return true;
  return ["owner", "admin"].includes(String(membership?.role || "").toLowerCase());
}

function safeFileName(value) {
  const base = String(value || "document")
    .replace(/[^\w.\- ]/g, "_")
    .replace(/\s+/g, "_")
    .slice(0, 160);
  return base || "document";
}

async function sendInviteEmailIfConfigured({ toEmail, inviteUrl, role, inviterName }) {
  if (!SES_FROM_EMAIL) return { sent: false, reason: "ses_not_configured" };
  const subject = `You're invited to TransparencEd (${role})`;
  const textBody = [
    `Hello,`,
    ``,
    `${inviterName || "A team member"} invited you to join TransparencEd as ${role}.`,
    `Use this link to accept: ${inviteUrl}`,
    ``,
    `If you did not expect this, you can ignore this email.`,
  ].join("\n");

  await ses.send(new SendEmailCommand({
    FromEmailAddress: SES_FROM_EMAIL,
    Destination: { ToAddresses: [toEmail] },
    Content: {
      Simple: {
        Subject: { Data: subject },
        Body: { Text: { Data: textBody } },
      },
    },
  }));
  return { sent: true };
}

function getDevopsInviteUrl(baseUrl, inviteId, email) {
  return `${baseUrl.replace(/\/$/, "")}/invite/accept/devops/${inviteId}?email=${encodeURIComponent(email || "")}`;
}

function getDevopsInviteStatus(item) {
  if (!item) return "unknown";
  if (item.used_at) return "used";
  if (item.revoked_at) return "revoked";
  if (item.expires_at && new Date(item.expires_at).getTime() < Date.now()) return "expired";
  return "active";
}

async function writeDevopsAudit({ action, actorSub, actorEmail, inviteId = "", targetEmail = "", details = {} }) {
  if (!ENTITIES_TABLE_NAME) return;
  const now = new Date().toISOString();
  const auditId = uuidv4();
  await dynamo.send(new PutCommand({
    TableName: ENTITIES_TABLE_NAME,
    Item: {
      PK: "DEVOPS_AUDIT",
      SK: `${now}#${auditId}`,
      action,
      actor_sub: actorSub || "",
      actor_email: actorEmail || "",
      invite_id: inviteId || "",
      target_email: targetEmail || "",
      details,
      created_at: now,
      kind: "devops_audit",
    },
  }));
}

const profileSchema = z.object({
  email: z.string().email().optional(),
  display_name: z.string().max(120).optional(),
  phone: z.string().max(40).optional(),
  organization_name: z.string().max(160).optional(),
  time_zone: z.string().max(100).optional(),
  available_times: z.array(z.object({
    day: z.string(),
    start: z.string(),
    end: z.string(),
  })).optional(),
  profile_complete: z.boolean().optional(),
});

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "backend", region: AWS_REGION });
});

app.get("/api/user", authRequired, async (req, res) => {
  if (!USERS_TABLE_NAME) return err(res, 500, "USERS_TABLE_NAME missing", "users_table_missing");
  const userId = req.auth.sub;
  const r = await dynamo.send(new GetCommand({
    TableName: USERS_TABLE_NAME,
    Key: { userId },
  }));
  if (!r.Item) return err(res, 404, "User not found", "user_not_found");
  return res.json(r.Item);
});

app.put("/api/user", authRequired, async (req, res) => {
  if (!USERS_TABLE_NAME) return err(res, 500, "USERS_TABLE_NAME missing", "users_table_missing");
  const parsed = profileSchema.safeParse(req.body || {});
  if (!parsed.success) return err(res, 400, "Invalid profile payload", "validation_failed");
  const userId = req.auth.sub;
  const now = new Date().toISOString();

  const current = await dynamo.send(new GetCommand({
    TableName: USERS_TABLE_NAME,
    Key: { userId },
  }));

  const existing = current.Item || {};
  const input = parsed.data;
  const next = {
    userId,
    email: input.email ?? existing.email ?? req.auth.email ?? "",
    display_name: input.display_name ?? existing.display_name ?? "",
    phone: input.phone ?? existing.phone ?? "",
    organization_name: input.organization_name ?? existing.organization_name ?? "",
    time_zone: input.time_zone ?? existing.time_zone ?? "",
    available_times: input.available_times ?? existing.available_times ?? [],
    profile_complete: input.profile_complete ?? existing.profile_complete ?? false,
    created_at: existing.created_at ?? now,
    updated_at: now,
    org_id: existing.org_id ?? null,
  };

  await dynamo.send(new PutCommand({
    TableName: USERS_TABLE_NAME,
    Item: next,
  }));
  return res.json(next);
});

app.put("/api/onboarding/admin/state", authRequired, async (req, res) => {
  if (!USERS_TABLE_NAME) return err(res, 500, "USERS_TABLE_NAME missing", "users_table_missing");
  const schema = z.object({
    step: z.number().int().min(1).max(6),
    status: z.enum(["in_progress", "completed"]),
    formDraft: z.record(z.unknown()).optional(),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) return err(res, 400, "Invalid state payload", "validation_failed");

  const userId = req.auth.sub;
  const now = new Date().toISOString();
  await dynamo.send(new UpdateCommand({
    TableName: USERS_TABLE_NAME,
    Key: { userId },
    UpdateExpression: "SET onboarding_step = :step, onboarding_status = :status, onboarding_form_draft = :draft, updated_at = :now",
    ExpressionAttributeValues: {
      ":step": parsed.data.step,
      ":status": parsed.data.status,
      ":draft": parsed.data.formDraft || {},
      ":now": now,
    },
  }));
  return res.json({ ok: true, step: parsed.data.step, status: parsed.data.status });
});

app.post("/api/onboarding/admin", authRequired, async (req, res) => {
  if (!USERS_TABLE_NAME || !ENTITIES_TABLE_NAME) return err(res, 500, "Tables not configured", "tables_missing");
  const organizationName = String(req.body?.organizationName || "").trim();
  if (!organizationName) return err(res, 400, "organizationName is required", "validation_failed");

  const userId = req.auth.sub;
  const now = new Date().toISOString();

  const existingUser = await dynamo.send(new GetCommand({
    TableName: USERS_TABLE_NAME,
    Key: { userId },
  }));
  if (existingUser.Item?.org_id) {
    return err(res, 409, "User is already assigned to an organization", "org_already_assigned");
  }

  const orgId = uuidv4();

  await dynamo.send(new PutCommand({
    TableName: ENTITIES_TABLE_NAME,
    Item: {
      PK: `ORG#${orgId}`,
      SK: "META",
      org_id: orgId,
      name: organizationName,
      created_at: now,
      created_by: userId,
      kind: "org",
    },
  }));

  await dynamo.send(new PutCommand({
    TableName: ENTITIES_TABLE_NAME,
    Item: {
      PK: `ORG#${orgId}`,
      SK: `USER#${userId}`,
      org_id: orgId,
      user_id: userId,
      role: "admin",
      joined_at: now,
      kind: "membership",
      GSI1PK: `USER#${userId}`,
      GSI1SK: `ORG#${orgId}`,
    },
  }));

  await dynamo.send(new UpdateCommand({
    TableName: USERS_TABLE_NAME,
    Key: { userId },
    UpdateExpression: "SET org_id = :orgId, organization_name = if_not_exists(organization_name, :orgName), onboarding_status = :completed, onboarding_step = :finalStep, updated_at = :now REMOVE onboarding_form_draft",
    ExpressionAttributeValues: {
      ":orgId": orgId,
      ":orgName": organizationName,
      ":completed": "completed",
      ":finalStep": 6,
      ":now": now,
    },
  }));

  return res.status(201).json({ ok: true, orgId });
});

app.get("/api/orgs/:orgId/users", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  const { orgId } = req.params;
  const callerSub = req.auth.sub;
  const ownMembership = await getMembership(orgId, callerSub);
  if (!ownMembership && !isDevops(req)) return err(res, 403, "Forbidden", "forbidden");

  const members = await dynamo.send(new QueryCommand({
    TableName: ENTITIES_TABLE_NAME,
    IndexName: "ByOrg",
    KeyConditionExpression: "org_id = :org",
    ExpressionAttributeValues: { ":org": orgId },
  }));
  return res.json({ users: members.Items || [] });
});

app.get("/api/me/memberships", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  const userId = req.auth.sub;
  const memberships = await dynamo.send(new QueryCommand({
    TableName: ENTITIES_TABLE_NAME,
    IndexName: "GSI1",
    KeyConditionExpression: "GSI1PK = :pk",
    ExpressionAttributeValues: { ":pk": `USER#${userId}` },
  }));

  return res.json({
    memberships: memberships.Items || [],
  });
});

app.post("/api/invites", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  const schema = z.object({
    orgId: z.string().min(1),
    email: z.string().email(),
    role: z.enum(["admin", "tutor", "parent", "student"]),
    expiresInHours: z.number().min(1).max(168).optional(),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) return err(res, 400, "Invalid invite payload", "validation_failed");
  const { orgId, email, role, expiresInHours = 72 } = parsed.data;
  const userId = req.auth.sub;

  const member = await getMembership(orgId, userId);
  const memberRole = isDevops(req) ? "devops" : member?.role;
  if (!memberRole) return err(res, 403, "Forbidden", "forbidden");
  if (memberRole !== "devops" && !canInvite(memberRole, role)) return err(res, 403, "Insufficient role", "forbidden_role");

  const orgMeta = await dynamo.send(new GetCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: `ORG#${orgId}`, SK: "META" },
  }));
  const inviterUser = await dynamo.send(new GetCommand({
    TableName: USERS_TABLE_NAME,
    Key: { userId },
  }));
  const inviterName = inviterUser.Item?.display_name || inviterUser.Item?.email || req.auth.email || "";
  const orgName = orgMeta.Item?.name || "";

  const inviteId = uuidv4();
  const now = new Date();
  const expiresAt = new Date(now.getTime() + expiresInHours * 60 * 60 * 1000).toISOString();

  await dynamo.send(new PutCommand({
    TableName: ENTITIES_TABLE_NAME,
    Item: {
      PK: `INVITE#${inviteId}`,
      SK: "META",
      invite_id: inviteId,
      org_id: orgId,
      email: email.toLowerCase(),
      role,
      created_by: userId,
      inviter_name: inviterName,
      org_name: orgName,
      created_at: now.toISOString(),
      expires_at: expiresAt,
      used_at: null,
      used_by: null,
      kind: "invite",
    },
  }));

  const baseUrl = req.headers.origin || APP_BASE_URL;
  const inviteUrl = `${baseUrl.replace(/\/$/, "")}/invite/accept/${role}/${inviteId}?email=${encodeURIComponent(email.toLowerCase())}`;
  let emailResult = { sent: false, reason: "skipped" };
  try {
    emailResult = await sendInviteEmailIfConfigured({
      toEmail: email.toLowerCase(),
      inviteUrl,
      role,
      inviterName,
    });
  } catch (e) {
    emailResult = { sent: false, reason: e?.name || "send_failed" };
  }

  return res.status(201).json({ inviteId, orgId, email, role, expiresAt, inviteUrl, emailSent: emailResult.sent, emailReason: emailResult.reason });
});

app.get("/api/invites/validate/:inviteId", async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  const inviteId = req.params.inviteId;
  const item = await dynamo.send(new GetCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: `INVITE#${inviteId}`, SK: "META" },
  }));
  if (!item.Item) return err(res, 404, "Invite not found", "invite_not_found");
  if (item.Item.used_at) return err(res, 410, "Invite already used", "invite_used");
  if (new Date(item.Item.expires_at).getTime() < Date.now()) return err(res, 410, "Invite expired", "invite_expired");

  return res.json({
    inviteId,
    orgId: item.Item.org_id,
    orgName: item.Item.org_name || "",
    inviterName: item.Item.inviter_name || "",
    email: item.Item.email,
    role: item.Item.role,
    fullName: "",
  });
});

app.post("/api/invites/consume", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME || !USERS_TABLE_NAME) return err(res, 500, "Tables not configured", "tables_missing");
  const schema = z.object({
    inviteId: z.string().min(1),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) return err(res, 400, "inviteId required", "validation_failed");

  const inviteId = parsed.data.inviteId;
  const userId = req.auth.sub;
  const email = (req.auth.email || "").toLowerCase();
  const now = new Date().toISOString();

  const existingUser = await dynamo.send(new GetCommand({
    TableName: USERS_TABLE_NAME,
    Key: { userId },
  }));

  const invite = await dynamo.send(new GetCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: `INVITE#${inviteId}`, SK: "META" },
  }));
  const item = invite.Item;
  if (!item) return err(res, 404, "Invite not found", "invite_not_found");
  if (item.used_at) return err(res, 410, "Invite already used", "invite_used");
  if (new Date(item.expires_at).getTime() < Date.now()) return err(res, 410, "Invite expired", "invite_expired");
  if (email && item.email && email !== String(item.email).toLowerCase()) return err(res, 403, "Email mismatch", "email_mismatch");
  if (existingUser.Item?.org_id && existingUser.Item.org_id !== item.org_id) {
    return err(res, 409, "User is already assigned to another organization", "org_already_assigned");
  }

  await dynamo.send(new PutCommand({
    TableName: ENTITIES_TABLE_NAME,
    Item: {
      PK: `ORG#${item.org_id}`,
      SK: `USER#${userId}`,
      org_id: item.org_id,
      user_id: userId,
      role: item.role,
      joined_at: now,
      invite_id: inviteId,
      kind: "membership",
      GSI1PK: `USER#${userId}`,
      GSI1SK: `ORG#${item.org_id}`,
    },
  }));

  await dynamo.send(new UpdateCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: `INVITE#${inviteId}`, SK: "META" },
    UpdateExpression: "SET used_at = :usedAt, used_by = :usedBy",
    ExpressionAttributeValues: { ":usedAt": now, ":usedBy": userId },
  }));

  await dynamo.send(new UpdateCommand({
    TableName: USERS_TABLE_NAME,
    Key: { userId },
    UpdateExpression: "SET org_id = :orgId, updated_at = :now",
    ExpressionAttributeValues: { ":orgId": item.org_id, ":now": now },
  }));

  return res.json({ ok: true, orgId: item.org_id, role: item.role });
});

app.get("/api/devops/invites", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  if (!isDevops(req)) return err(res, 403, "Forbidden", "forbidden");

  const scan = await dynamo.send(new QueryCommand({
    TableName: ENTITIES_TABLE_NAME,
    KeyConditionExpression: "PK = :pk",
    ExpressionAttributeValues: { ":pk": "DEVOPS_INVITES" },
  }));

  return res.json({ invites: scan.Items || [] });
});

app.post("/api/devops/invites", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  if (!isDevops(req)) return err(res, 403, "Forbidden", "forbidden");
  const schema = z.object({
    email: z.string().email(),
    expiresInHours: z.number().min(1).max(24 * 365).nullable().optional(),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) return err(res, 400, "Invalid payload", "validation_failed");
  const { email, expiresInHours = 72 } = parsed.data;
  const inviteId = uuidv4();
  const now = new Date();
  const expiresAt = expiresInHours === null
    ? null
    : new Date(now.getTime() + Number(expiresInHours) * 60 * 60 * 1000).toISOString();
  const inviterName = req.auth.email || req.auth.sub;
  const normalizedEmail = email.toLowerCase();
  const existing = await dynamo.send(new QueryCommand({
    TableName: ENTITIES_TABLE_NAME,
    KeyConditionExpression: "PK = :pk",
    ExpressionAttributeValues: { ":pk": "DEVOPS_INVITES" },
  }));
  const activeForEmail = (existing.Items || []).find((x) => {
    const sameEmail = String(x.email || "").toLowerCase() === normalizedEmail;
    if (!sameEmail) return false;
    return getDevopsInviteStatus(x) === "active";
  });
  if (activeForEmail) {
    return err(res, 409, "Active invite already exists for this email", "invite_exists");
  }

  await dynamo.send(new PutCommand({
    TableName: ENTITIES_TABLE_NAME,
    Item: {
      PK: "DEVOPS_INVITES",
      SK: `INVITE#${inviteId}`,
      invite_id: inviteId,
      email: normalizedEmail,
      role: "devops",
      created_by: req.auth.sub,
      inviter_name: inviterName,
      created_at: now.toISOString(),
      expires_at: expiresAt,
      used_at: null,
      used_by: null,
      revoked_at: null,
      revoked_by: null,
      resend_count: 0,
      last_emailed_at: null,
      kind: "devops_invite",
    },
  }));

  const baseUrl = req.headers.origin || APP_BASE_URL;
  const inviteUrl = `${baseUrl.replace(/\/$/, "")}/invite/accept/devops/${inviteId}?email=${encodeURIComponent(normalizedEmail)}`;
  let emailResult = { sent: false, reason: "skipped" };
  try {
    emailResult = await sendInviteEmailIfConfigured({
      toEmail: normalizedEmail,
      inviteUrl,
      role: "devops",
      inviterName,
    });
  } catch (e) {
    emailResult = { sent: false, reason: e?.name || "send_failed" };
  }
  if (emailResult.sent) {
    await dynamo.send(new UpdateCommand({
      TableName: ENTITIES_TABLE_NAME,
      Key: { PK: "DEVOPS_INVITES", SK: `INVITE#${inviteId}` },
      UpdateExpression: "SET last_emailed_at = :now",
      ExpressionAttributeValues: { ":now": new Date().toISOString() },
    }));
  }
  await writeDevopsAudit({
    action: "invite_created",
    actorSub: req.auth.sub,
    actorEmail: req.auth.email,
    inviteId,
    targetEmail: normalizedEmail,
    details: { emailSent: emailResult.sent, emailReason: emailResult.reason },
  });

  return res.status(201).json({
    inviteId,
    email: normalizedEmail,
    role: "devops",
    expiresAt,
    inviteUrl,
    emailSent: emailResult.sent,
    emailReason: emailResult.reason,
  });
});

app.post("/api/devops/invites/:inviteId/revoke", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  if (!isDevops(req)) return err(res, 403, "Forbidden", "forbidden");
  const inviteId = req.params.inviteId;
  const current = await dynamo.send(new GetCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: "DEVOPS_INVITES", SK: `INVITE#${inviteId}` },
  }));
  const item = current.Item;
  if (!item) return err(res, 404, "Invite not found", "invite_not_found");
  if (item.used_at) return err(res, 409, "Invite already used", "invite_used");
  if (item.revoked_at) return err(res, 409, "Invite already revoked", "invite_revoked");

  const now = new Date().toISOString();
  await dynamo.send(new UpdateCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: "DEVOPS_INVITES", SK: `INVITE#${inviteId}` },
    UpdateExpression: "SET revoked_at = :revokedAt, revoked_by = :revokedBy",
    ExpressionAttributeValues: {
      ":revokedAt": now,
      ":revokedBy": req.auth.sub,
    },
  }));
  await writeDevopsAudit({
    action: "invite_revoked",
    actorSub: req.auth.sub,
    actorEmail: req.auth.email,
    inviteId,
    targetEmail: item.email || "",
  });
  return res.json({ ok: true, inviteId, revokedAt: now });
});

app.post("/api/devops/invites/:inviteId/resend", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  if (!isDevops(req)) return err(res, 403, "Forbidden", "forbidden");
  const inviteId = req.params.inviteId;
  const current = await dynamo.send(new GetCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: "DEVOPS_INVITES", SK: `INVITE#${inviteId}` },
  }));
  const item = current.Item;
  if (!item) return err(res, 404, "Invite not found", "invite_not_found");
  if (item.used_at) return err(res, 409, "Invite already used", "invite_used");
  if (item.revoked_at) return err(res, 409, "Invite revoked", "invite_revoked");
  if (item.expires_at && new Date(item.expires_at).getTime() < Date.now()) return err(res, 409, "Invite expired", "invite_expired");

  const baseUrl = req.headers.origin || APP_BASE_URL;
  const inviteUrl = getDevopsInviteUrl(baseUrl, inviteId, item.email || "");
  let emailResult = { sent: false, reason: "skipped" };
  try {
    emailResult = await sendInviteEmailIfConfigured({
      toEmail: item.email,
      inviteUrl,
      role: "devops",
      inviterName: req.auth.email || req.auth.sub,
    });
  } catch (e) {
    emailResult = { sent: false, reason: e?.name || "send_failed" };
  }
  if (emailResult.sent) {
    await dynamo.send(new UpdateCommand({
      TableName: ENTITIES_TABLE_NAME,
      Key: { PK: "DEVOPS_INVITES", SK: `INVITE#${inviteId}` },
      UpdateExpression: "SET last_emailed_at = :emailedAt ADD resend_count :inc",
      ExpressionAttributeValues: {
        ":emailedAt": new Date().toISOString(),
        ":inc": 1,
      },
    }));
  }
  await writeDevopsAudit({
    action: "invite_resent",
    actorSub: req.auth.sub,
    actorEmail: req.auth.email,
    inviteId,
    targetEmail: item.email || "",
    details: { emailSent: emailResult.sent, emailReason: emailResult.reason },
  });

  return res.json({
    ok: true,
    inviteId,
    inviteUrl,
    emailSent: emailResult.sent,
    emailReason: emailResult.reason,
  });
});

app.get("/api/devops/invites/validate/:inviteId", async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  const inviteId = req.params.inviteId;
  const invite = await dynamo.send(new GetCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: "DEVOPS_INVITES", SK: `INVITE#${inviteId}` },
  }));
  const item = invite.Item;
  if (!item) return err(res, 404, "Invite not found", "invite_not_found");
  if (item.used_at) return err(res, 410, "Invite already used", "invite_used");
  if (item.revoked_at) return err(res, 410, "Invite revoked", "invite_revoked");
  if (item.expires_at && new Date(item.expires_at).getTime() < Date.now()) return err(res, 410, "Invite expired", "invite_expired");

  return res.json({
    inviteId,
    email: item.email,
    role: "devops",
    inviterName: item.inviter_name || item.created_by,
  });
});

app.post("/api/devops/invites/consume", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME || !COGNITO_USER_POOL_ID) return err(res, 500, "Backend config missing", "config_missing");
  const schema = z.object({
    inviteId: z.string().min(1),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) return err(res, 400, "inviteId required", "validation_failed");
  const inviteId = parsed.data.inviteId;
  const email = (req.auth.email || "").toLowerCase();
  const userId = req.auth.sub;
  const now = new Date().toISOString();

  const invite = await dynamo.send(new GetCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: "DEVOPS_INVITES", SK: `INVITE#${inviteId}` },
  }));
  const item = invite.Item;
  if (!item) return err(res, 404, "Invite not found", "invite_not_found");
  if (item.used_at) return err(res, 410, "Invite already used", "invite_used");
  if (item.revoked_at) return err(res, 410, "Invite revoked", "invite_revoked");
  if (item.expires_at && new Date(item.expires_at).getTime() < Date.now()) return err(res, 410, "Invite expired", "invite_expired");
  if (item.email && email && String(item.email).toLowerCase() !== email) return err(res, 403, "Email mismatch", "email_mismatch");

  try {
    await cognitoIdp.send(new AdminAddUserToGroupCommand({
      UserPoolId: COGNITO_USER_POOL_ID,
      Username: req.auth.sub,
      GroupName: DEVOPS_GROUP_NAME,
    }));
  } catch (e) {
    // Fallback for pools where username is email.
    await cognitoIdp.send(new AdminAddUserToGroupCommand({
      UserPoolId: COGNITO_USER_POOL_ID,
      Username: email,
      GroupName: DEVOPS_GROUP_NAME,
    }));
  }

  await dynamo.send(new UpdateCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: "DEVOPS_INVITES", SK: `INVITE#${inviteId}` },
    UpdateExpression: "SET used_at = :usedAt, used_by = :usedBy",
    ExpressionAttributeValues: { ":usedAt": now, ":usedBy": userId },
  }));
  await writeDevopsAudit({
    action: "invite_consumed",
    actorSub: req.auth.sub,
    actorEmail: req.auth.email,
    inviteId,
    targetEmail: item.email || "",
  });

  return res.json({ ok: true, role: "devops", message: "DevOps role granted. Please sign out and sign back in to refresh claims." });
});

app.get("/api/devops/audit", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  if (!isDevops(req)) return err(res, 403, "Forbidden", "forbidden");
  const limitRaw = Number(req.query.limit || 100);
  const limit = Number.isFinite(limitRaw) ? Math.max(1, Math.min(200, limitRaw)) : 100;
  const result = await dynamo.send(new QueryCommand({
    TableName: ENTITIES_TABLE_NAME,
    KeyConditionExpression: "PK = :pk",
    ExpressionAttributeValues: { ":pk": "DEVOPS_AUDIT" },
    ScanIndexForward: false,
    Limit: limit,
  }));
  return res.json({ entries: result.Items || [] });
});

app.post("/api/orgs/:orgId/relationships/tutor-student", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  const { orgId } = req.params;
  const schema = z.object({
    tutorUserId: z.string().min(1),
    studentUserId: z.string().min(1),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) return err(res, 400, "Invalid relationship payload", "validation_failed");
  const { tutorUserId, studentUserId } = parsed.data;
  const callerSub = req.auth.sub;
  const callerMembership = await getMembership(orgId, callerSub);
  if (!callerMembership && !isDevops(req)) return err(res, 403, "Forbidden", "forbidden");

  const callerRole = isDevops(req) ? "devops" : callerMembership?.role;
  if (callerRole === "tutor" && tutorUserId !== callerSub) {
    return err(res, 403, "Tutors can only assign their own students", "forbidden_role");
  }
  if (!["admin", "tutor", "devops"].includes(callerRole)) {
    return err(res, 403, "Insufficient role", "forbidden_role");
  }

  const tutorMembership = await getMembership(orgId, tutorUserId);
  const studentMembership = await getMembership(orgId, studentUserId);
  if (!tutorMembership || !["tutor", "admin"].includes(tutorMembership.role)) return err(res, 400, "Tutor is not a valid org member", "invalid_tutor");
  if (!studentMembership || studentMembership.role !== "student") return err(res, 400, "Student is not a valid org member", "invalid_student");

  const now = new Date().toISOString();
  await dynamo.send(new PutCommand({
    TableName: ENTITIES_TABLE_NAME,
    Item: {
      PK: `ORG#${orgId}`,
      SK: `REL#TUTOR#${tutorUserId}#STUDENT#${studentUserId}`,
      org_id: orgId,
      relation_type: "tutor_student",
      tutor_user_id: tutorUserId,
      student_user_id: studentUserId,
      created_by: callerSub,
      created_at: now,
      kind: "relationship",
    },
  }));
  return res.status(201).json({ ok: true });
});

app.post("/api/orgs/:orgId/relationships/parent-student", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  const { orgId } = req.params;
  const schema = z.object({
    parentUserId: z.string().min(1),
    studentUserId: z.string().min(1),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) return err(res, 400, "Invalid relationship payload", "validation_failed");
  const { parentUserId, studentUserId } = parsed.data;
  const callerSub = req.auth.sub;
  const callerMembership = await getMembership(orgId, callerSub);
  if (!callerMembership && !isDevops(req)) return err(res, 403, "Forbidden", "forbidden");
  const callerRole = isDevops(req) ? "devops" : callerMembership?.role;
  if (!["admin", "tutor", "devops"].includes(callerRole)) return err(res, 403, "Insufficient role", "forbidden_role");

  const parentMembership = await getMembership(orgId, parentUserId);
  const studentMembership = await getMembership(orgId, studentUserId);
  if (!parentMembership || parentMembership.role !== "parent") return err(res, 400, "Parent is not a valid org member", "invalid_parent");
  if (!studentMembership || studentMembership.role !== "student") return err(res, 400, "Student is not a valid org member", "invalid_student");

  const now = new Date().toISOString();
  await dynamo.send(new PutCommand({
    TableName: ENTITIES_TABLE_NAME,
    Item: {
      PK: `ORG#${orgId}`,
      SK: `REL#PARENT#${parentUserId}#STUDENT#${studentUserId}`,
      org_id: orgId,
      relation_type: "parent_student",
      parent_user_id: parentUserId,
      student_user_id: studentUserId,
      created_by: callerSub,
      created_at: now,
      kind: "relationship",
    },
  }));
  return res.status(201).json({ ok: true });
});

app.get("/api/orgs/:orgId/relationships", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  const { orgId } = req.params;
  const callerSub = req.auth.sub;
  const callerMembership = await getMembership(orgId, callerSub);
  if (!callerMembership && !isDevops(req)) return err(res, 403, "Forbidden", "forbidden");

  const result = await dynamo.send(new QueryCommand({
    TableName: ENTITIES_TABLE_NAME,
    KeyConditionExpression: "PK = :pk AND begins_with(SK, :sk)",
    ExpressionAttributeValues: {
      ":pk": `ORG#${orgId}`,
      ":sk": "REL#",
    },
  }));

  const tutorUserId = req.query.tutorUserId ? String(req.query.tutorUserId) : null;
  const parentUserId = req.query.parentUserId ? String(req.query.parentUserId) : null;
  const studentUserId = req.query.studentUserId ? String(req.query.studentUserId) : null;
  const relationType = req.query.relationType ? String(req.query.relationType) : null;

  const relationships = (result.Items || []).filter((rel) => {
    if (relationType && rel.relation_type !== relationType) return false;
    if (tutorUserId && rel.tutor_user_id !== tutorUserId) return false;
    if (parentUserId && rel.parent_user_id !== parentUserId) return false;
    if (studentUserId && rel.student_user_id !== studentUserId) return false;
    return true;
  });

  return res.json({ relationships });
});

app.get("/api/orgs/:orgId/documents", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  const { orgId } = req.params;
  const callerSub = req.auth.sub;
  const membership = await getMembership(orgId, callerSub);
  if (!membership && !isDevops(req)) return err(res, 403, "Forbidden", "forbidden");

  const result = await dynamo.send(new QueryCommand({
    TableName: ENTITIES_TABLE_NAME,
    KeyConditionExpression: "PK = :pk AND begins_with(SK, :prefix)",
    ExpressionAttributeValues: {
      ":pk": `ORG#${orgId}`,
      ":prefix": "DOC#",
    },
  }));

  const q = String(req.query.q || "").toLowerCase().trim();
  const docs = (result.Items || [])
    .filter((d) => !d.deleted_at)
    .filter((d) => d.upload_status !== "pending")
    .filter((d) => {
      if (!q) return true;
      return String(d.file_name || "").toLowerCase().includes(q)
        || String(d.uploaded_by_name || "").toLowerCase().includes(q);
    })
    .sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());

  return res.json({ documents: docs });
});

app.post("/api/orgs/:orgId/documents/upload-url", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  if (!DOCUMENTS_BUCKET_NAME) return err(res, 500, "Documents bucket is not configured", "documents_bucket_missing");

  const { orgId } = req.params;
  const callerSub = req.auth.sub;
  const membership = await getMembership(orgId, callerSub);
  if (!membership && !isDevops(req)) return err(res, 403, "Forbidden", "forbidden");
  if (!canManageOrgDocuments(req, membership)) return err(res, 403, "Insufficient role", "forbidden_role");

  const schema = z.object({
    fileName: z.string().min(1).max(255),
    contentType: z.string().min(1).max(200),
    sizeBytes: z.number().int().positive().max(25 * 1024 * 1024),
  });
  const parsed = schema.safeParse(req.body || {});
  if (!parsed.success) return err(res, 400, "Invalid upload payload", "validation_failed");

  const now = new Date().toISOString();
  const docId = uuidv4();
  const safeName = safeFileName(parsed.data.fileName);
  const fileKey = `${orgId}/${docId}/${safeName}`;
  const putCommand = new PutObjectCommand({
    Bucket: DOCUMENTS_BUCKET_NAME,
    Key: fileKey,
    ContentType: parsed.data.contentType,
  });
  const uploadUrl = await getSignedUrl(s3, putCommand, { expiresIn: 900 });

  const item = {
    PK: `ORG#${orgId}`,
    SK: `DOC#${docId}`,
    kind: "document",
    org_id: orgId,
    document_id: docId,
    file_name: parsed.data.fileName,
    file_key: fileKey,
    content_type: parsed.data.contentType,
    size_bytes: parsed.data.sizeBytes,
    uploaded_by: callerSub,
    uploaded_by_name: req.auth.email || callerSub,
    created_at: now,
    updated_at: now,
    upload_status: "pending",
  };
  await dynamo.send(new PutCommand({
    TableName: ENTITIES_TABLE_NAME,
    Item: item,
  }));

  return res.status(201).json({
    uploadUrl,
    document: item,
  });
});

app.post("/api/orgs/:orgId/documents/:docId/complete", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  const { orgId, docId } = req.params;
  const callerSub = req.auth.sub;
  const membership = await getMembership(orgId, callerSub);
  if (!membership && !isDevops(req)) return err(res, 403, "Forbidden", "forbidden");
  if (!canManageOrgDocuments(req, membership)) return err(res, 403, "Insufficient role", "forbidden_role");

  const current = await dynamo.send(new GetCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: `ORG#${orgId}`, SK: `DOC#${docId}` },
  }));
  if (!current.Item) return err(res, 404, "Document not found", "document_not_found");

  const now = new Date().toISOString();
  await dynamo.send(new UpdateCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: `ORG#${orgId}`, SK: `DOC#${docId}` },
    UpdateExpression: "SET upload_status = :ready, updated_at = :now",
    ExpressionAttributeValues: {
      ":ready": "ready",
      ":now": now,
    },
  }));
  return res.json({ ok: true, documentId: docId });
});

app.get("/api/orgs/:orgId/documents/:docId/download-url", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  if (!DOCUMENTS_BUCKET_NAME) return err(res, 500, "Documents bucket is not configured", "documents_bucket_missing");
  const { orgId, docId } = req.params;
  const callerSub = req.auth.sub;
  const membership = await getMembership(orgId, callerSub);
  if (!membership && !isDevops(req)) return err(res, 403, "Forbidden", "forbidden");

  const current = await dynamo.send(new GetCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: `ORG#${orgId}`, SK: `DOC#${docId}` },
  }));
  if (!current.Item || current.Item.deleted_at) return err(res, 404, "Document not found", "document_not_found");

  const getCommand = new GetObjectCommand({
    Bucket: DOCUMENTS_BUCKET_NAME,
    Key: current.Item.file_key,
    ResponseContentDisposition: `attachment; filename="${safeFileName(current.Item.file_name)}"`,
  });
  const downloadUrl = await getSignedUrl(s3, getCommand, { expiresIn: 300 });
  return res.json({ downloadUrl });
});

app.delete("/api/orgs/:orgId/documents/:docId", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  if (!DOCUMENTS_BUCKET_NAME) return err(res, 500, "Documents bucket is not configured", "documents_bucket_missing");
  const { orgId, docId } = req.params;
  const callerSub = req.auth.sub;
  const membership = await getMembership(orgId, callerSub);
  if (!membership && !isDevops(req)) return err(res, 403, "Forbidden", "forbidden");
  if (!canManageOrgDocuments(req, membership)) return err(res, 403, "Insufficient role", "forbidden_role");

  const current = await dynamo.send(new GetCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: `ORG#${orgId}`, SK: `DOC#${docId}` },
  }));
  if (!current.Item || current.Item.deleted_at) return err(res, 404, "Document not found", "document_not_found");

  await s3.send(new DeleteObjectCommand({
    Bucket: DOCUMENTS_BUCKET_NAME,
    Key: current.Item.file_key,
  }));

  const now = new Date().toISOString();
  await dynamo.send(new UpdateCommand({
    TableName: ENTITIES_TABLE_NAME,
    Key: { PK: `ORG#${orgId}`, SK: `DOC#${docId}` },
    UpdateExpression: "SET deleted_at = :now, deleted_by = :by, updated_at = :now",
    ExpressionAttributeValues: {
      ":now": now,
      ":by": callerSub,
    },
  }));

  return res.json({ ok: true, documentId: docId });
});

app.get("/api/orgs/:orgId/sessions", authRequired, async (req, res) => {
  if (!ENTITIES_TABLE_NAME) return err(res, 500, "ENTITIES_TABLE_NAME missing", "entities_table_missing");
  const { orgId } = req.params;
  const callerSub = req.auth.sub;
  const callerMembership = await getMembership(orgId, callerSub);
  if (!callerMembership && !isDevops(req)) return err(res, 403, "Forbidden", "forbidden");

  const tutorUserId = req.query.tutorUserId ? String(req.query.tutorUserId) : null;
  const studentUserId = req.query.studentUserId ? String(req.query.studentUserId) : null;
  const mineOnly = String(req.query.mine || "").toLowerCase() === "true";

  const result = await dynamo.send(new QueryCommand({
    TableName: ENTITIES_TABLE_NAME,
    KeyConditionExpression: "PK = :pk",
    ExpressionAttributeValues: {
      ":pk": `ORG#${orgId}`,
    },
  }));

  const sessions = (result.Items || [])
    .filter((item) => item.kind === "session")
    .filter((item) => {
      if (mineOnly && !isDevops(req)) {
        const isMine = item.tutor_user_id === callerSub || item.student_user_id === callerSub || item.created_by === callerSub;
        if (!isMine) return false;
      }
      if (tutorUserId && item.tutor_user_id !== tutorUserId) return false;
      if (studentUserId && item.student_user_id !== studentUserId) return false;
      return true;
    })
    .sort((a, b) => {
      const aTs = new Date(a.starts_at || a.start_at || a.start_time || 0).getTime();
      const bTs = new Date(b.starts_at || b.start_at || b.start_time || 0).getTime();
      return aTs - bTs;
    });

  return res.json({ sessions });
});

app.post("/api/signin", (_req, res) => err(res, 501, "Use Cognito Hosted UI / OIDC sign-in", "deprecated_auth_endpoint"));
app.post("/api/signup", (_req, res) => err(res, 501, "Use Cognito Hosted UI / OIDC signup", "deprecated_auth_endpoint"));
app.post("/api/signout", (_req, res) => res.json({ ok: true }));

app.use((_req, res) => err(res, 404, "Not found", "not_found"));
app.use((e, _req, res, _next) => {
  console.error("Unhandled backend error", e?.message || e);
  return err(res, 500, "Internal error", "internal_error");
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`backend listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
