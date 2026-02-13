const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const TABLE = process.env.USERS_TABLE_NAME;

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

  if (!TABLE) {
    console.error("USERS_TABLE_NAME not set");
    return { statusCode: 500, headers: cors(), body: JSON.stringify({ error: "Internal error" }) };
  }

  try {
    const { Item } = await docClient.send(new GetCommand({
      TableName: TABLE,
      Key: { userId },
    }));

    if (!Item) {
      return { statusCode: 404, headers: cors(), body: JSON.stringify({ error: "User not found" }) };
    }

    return {
      statusCode: 200,
      headers: cors(),
      body: JSON.stringify(Item),
    };
  } catch (e) {
    console.error(e);
    return { statusCode: 500, headers: cors(), body: JSON.stringify({ error: "Internal error" }) };
  }
};

function cors() {
  return { "content-type": "application/json", "access-control-allow-origin": "*" };
}
