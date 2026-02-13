const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, QueryCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);
const TABLE = process.env.ENTITIES_TABLE_NAME;
const BY_ORG_INDEX = "ByOrg";

exports.handler = async (event) => {
  const orgId = event.pathParameters?.orgId;
  const callerSub = event.requestContext?.authorizer?.jwt?.claims?.sub;
  if (!callerSub) {
    return { statusCode: 401, headers: cors(), body: JSON.stringify({ error: "Unauthorized" }) };
  }
  if (!orgId) {
    return { statusCode: 400, headers: cors(), body: JSON.stringify({ error: "Missing orgId" }) };
  }

  if (!TABLE) {
    console.error("ENTITIES_TABLE_NAME not set");
    return { statusCode: 500, headers: cors(), body: JSON.stringify({ error: "Internal error" }) };
  }

  try {
    const membership = await docClient.send(new QueryCommand({
      TableName: TABLE,
      IndexName: BY_ORG_INDEX,
      KeyConditionExpression: "org_id = :orgId AND user_id = :userId",
      ExpressionAttributeValues: { ":orgId": orgId, ":userId": callerSub },
      Limit: 1,
    }));
    if (!membership.Items || membership.Items.length === 0) {
      return { statusCode: 403, headers: cors(), body: JSON.stringify({ error: "Forbidden" }) };
    }

    const { Items } = await docClient.send(new QueryCommand({
      TableName: TABLE,
      IndexName: BY_ORG_INDEX,
      KeyConditionExpression: "org_id = :orgId",
      ExpressionAttributeValues: { ":orgId": orgId },
    }));

    return {
      statusCode: 200,
      headers: cors(),
      body: JSON.stringify({ users: Items || [] }),
    };
  } catch (e) {
    console.error(e);
    return { statusCode: 500, headers: cors(), body: JSON.stringify({ error: "Internal error" }) };
  }
};

function cors() {
  return { "content-type": "application/json", "access-control-allow-origin": "*" };
}
