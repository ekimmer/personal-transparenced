/**
 * Cognito Post-Confirmation: (1) add user to default group (e.g. User);
 * (2) if USERS_TABLE_NAME is set, create an empty user in DynamoDB (profile_complete=false).
 * USERS_TABLE_NAME is set by Terraform from the data module — dev: tutor-dev-users, prod: tutor-prod-users.
 */
const { CognitoIdentityProviderClient, AdminAddUserToGroupCommand } = require('@aws-sdk/client-cognito-identity-provider');
const { DynamoDBClient, PutItemCommand } = require('@aws-sdk/client-dynamodb');
const { marshall } = require('@aws-sdk/util-dynamodb');

const cognito = new CognitoIdentityProviderClient({});
const dynamo = new DynamoDBClient({});

exports.handler = async (event) => {
  const groupName = process.env.DEFAULT_GROUP_NAME || 'User';
  const { userPoolId, userName } = event;
  const attrs = event.request?.userAttributes || {};
  const sub = attrs.sub;
  const email = attrs.email || userName || '';

  await cognito.send(new AdminAddUserToGroupCommand({
    UserPoolId: userPoolId,
    Username: userName,
    GroupName: groupName,
  }));

  const tableName = process.env.USERS_TABLE_NAME;
  if (tableName && sub) {
    const now = new Date().toISOString();
    await dynamo.send(new PutItemCommand({
      TableName: tableName,
      Item: marshall({
        userId: sub,
        email: email.trim().toLowerCase(),
        display_name: '',
        phone: '',
        organization_name: '',
        time_zone: '',
        profile_complete: false,
        created_at: now,
        updated_at: now,
      }, { removeUndefinedValues: true }),
    }));
  }

  return event;
};
