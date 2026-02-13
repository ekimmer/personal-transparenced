const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand, PutCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const TABLE = process.env.USERS_TABLE_NAME;

exports.handler = async (event) => {
  const userId = event.pathParameters?.userId;
  if (!userId) {
    return { statusCode: 400, headers: cors(), body: JSON.stringify({ error: "Missing userId" }) };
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
    email: body.email ?? existing?.email ?? "",
    display_name: body.display_name ?? existing?.display_name ?? "",
    phone: body.phone ?? existing?.phone ?? "",
    organization_name: body.organization_name ?? existing?.organization_name ?? "",
    time_zone: body.time_zone ?? existing?.time_zone ?? "",
    available_times: body.available_times ?? existing?.available_times ?? [],
    profile_complete: body.profile_complete !== undefined ? Boolean(body.profile_complete) : (existing?.profile_complete ?? false),
    ...body,
  };
  item.userId = userId;
  item.created_at = existing?.created_at ?? now;
  item.updated_at = now;
  if (body.profile_complete !== undefined) item.profile_complete = Boolean(body.profile_complete);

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
