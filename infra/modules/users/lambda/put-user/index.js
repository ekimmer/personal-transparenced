const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand, PutCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const TABLE = process.env.USERS_TABLE_NAME;
const ALLOWED_FIELDS = [
  "email",
  "display_name",
  "phone",
  "organization_name",
  "time_zone",
  "available_times",
  "profile_complete",
];

exports.handler = async (event) => {
  const userId = event.pathParameters?.userId;
  const callerSub = event.requestContext?.authorizer?.jwt?.claims?.sub;
  if (!callerSub) {
    return { statusCode: 401, headers: cors(), body: JSON.stringify({ error: "Unauthorized" }) };
  }
  if (!userId) {
    return { statusCode: 400, headers: cors(), body: JSON.stringify({ error: "Missing userId" }) };
  }
  if (callerSub !== userId) {
    return { statusCode: 403, headers: cors(), body: JSON.stringify({ error: "Forbidden" }) };
  }

  let body;
  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return { statusCode: 400, headers: cors(), body: JSON.stringify({ error: "Invalid JSON body" }) };
  }

  if (!TABLE) {
    console.error("USERS_TABLE_NAME not set");
    return { statusCode: 500, headers: cors(), body: JSON.stringify({ error: "Internal error" }) };
  }

  const now = new Date().toISOString();

  let existing = null;
  try {
    const r = await docClient.send(new GetCommand({ TableName: TABLE, Key: { userId } }));
    existing = r.Item;
  } catch (e) {
    console.error(e);
    return { statusCode: 500, headers: cors(), body: JSON.stringify({ error: "Internal error" }) };
  }

  const item = {
    userId,
    created_at: existing?.created_at ?? now,
    updated_at: now,
  };

  for (const field of ALLOWED_FIELDS) {
    if (body[field] !== undefined) {
      item[field] = field === "profile_complete" ? Boolean(body[field]) : body[field];
    } else if (existing?.[field] !== undefined) {
      item[field] = existing[field];
    }
  }

  item.email = item.email ?? "";
  item.display_name = item.display_name ?? "";
  item.phone = item.phone ?? "";
  item.organization_name = item.organization_name ?? "";
  item.time_zone = item.time_zone ?? "";
  item.available_times = Array.isArray(item.available_times) ? item.available_times : [];
  item.profile_complete = Boolean(item.profile_complete);

  try {
    await docClient.send(new PutCommand({
      TableName: TABLE,
      Item: item,
    }));

    return {
      statusCode: 200,
      headers: cors(),
      body: JSON.stringify(item),
    };
  } catch (e) {
    console.error(e);
    return { statusCode: 500, headers: cors(), body: JSON.stringify({ error: "Internal error" }) };
  }
};

function cors() {
  return { "content-type": "application/json", "access-control-allow-origin": "*" };
}
