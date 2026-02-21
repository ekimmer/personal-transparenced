locals {
  name_prefix = "tutor-${var.environment}-users"
}

# --- IAM role for user Lambdas (DynamoDB access) ---
resource "aws_iam_role" "user_lambda" {
  name = "${local.name_prefix}-lambda-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action    = "sts:AssumeRole"
      Effect    = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
    }]
  })
}

locals {
  dynamodb_resources = var.entities_table_arn != "" ? [
    var.users_table_arn,
    "${var.users_table_arn}/index/*",
    var.entities_table_arn,
    "${var.entities_table_arn}/index/*"
    ] : [
    var.users_table_arn,
    "${var.users_table_arn}/index/*"
  ]
}

resource "aws_iam_role_policy" "user_lambda_dynamodb" {
  name = "dynamodb-users"
  role = aws_iam_role.user_lambda.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "dynamodb:GetItem",
          "dynamodb:PutItem",
          "dynamodb:UpdateItem",
          "dynamodb:DeleteItem",
          "dynamodb:Query",
          "dynamodb:BatchGetItem",
          "dynamodb:ConditionCheckItem"
        ]
        Resource = local.dynamodb_resources
      },
      {
        Effect   = "Allow"
        Action   = ["logs:CreateLogGroup", "logs:CreateLogStream", "logs:PutLogEvents"]
        Resource = "arn:aws:logs:*:*:*"
      }
    ]
  })
}

# --- Placeholder Lambda: GET /users/{userId} (operate on user data) ---
data "archive_file" "get_user" {
  type        = "zip"
  source_dir  = "${path.module}/lambda/get-user"
  output_path = "${path.module}/lambda/get-user.zip"
}

resource "aws_lambda_function" "get_user" {
  filename         = data.archive_file.get_user.output_path
  function_name    = "${local.name_prefix}-get"
  role             = aws_iam_role.user_lambda.arn
  handler          = "index.handler"
  source_code_hash = data.archive_file.get_user.output_base64sha256
  runtime          = "nodejs20.x"

  environment {
    variables = {
      USERS_TABLE_NAME = var.users_table_name
    }
  }
}

resource "aws_lambda_permission" "api_invoke_get_user" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.get_user.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = var.api_execution_arn
}

# --- API Gateway: route and integration for user endpoints ---
resource "aws_apigatewayv2_integration" "get_user" {
  api_id                 = var.api_id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.get_user.invoke_arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_route" "get_user" {
  api_id             = var.api_id
  route_key          = "GET /users/{userId}"
  target             = "integrations/${aws_apigatewayv2_integration.get_user.id}"
  authorization_type = "JWT"
  authorizer_id      = var.api_authorizer_id
}

# --- PUT /users/{userId} (create or update user profile) ---
data "archive_file" "put_user" {
  type        = "zip"
  source_dir  = "${path.module}/lambda/put-user"
  output_path = "${path.module}/lambda/put-user.zip"
}

resource "aws_lambda_function" "put_user" {
  filename         = data.archive_file.put_user.output_path
  function_name    = "${local.name_prefix}-put"
  role             = aws_iam_role.user_lambda.arn
  handler          = "index.handler"
  source_code_hash = data.archive_file.put_user.output_base64sha256
  runtime          = "nodejs20.x"

  environment {
    variables = {
      USERS_TABLE_NAME = var.users_table_name
    }
  }
}

resource "aws_lambda_permission" "api_invoke_put_user" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.put_user.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = var.api_execution_arn
}

resource "aws_apigatewayv2_integration" "put_user" {
  api_id                 = var.api_id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.put_user.invoke_arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_route" "put_user" {
  api_id             = var.api_id
  route_key          = "PUT /users/{userId}"
  target             = "integrations/${aws_apigatewayv2_integration.put_user.id}"
  authorization_type = "JWT"
  authorizer_id      = var.api_authorizer_id
}

# --- DELETE /users/{userId} ---
data "archive_file" "delete_user" {
  type        = "zip"
  source_dir  = "${path.module}/lambda/delete-user"
  output_path = "${path.module}/lambda/delete-user.zip"
}

resource "aws_lambda_function" "delete_user" {
  filename         = data.archive_file.delete_user.output_path
  function_name    = "${local.name_prefix}-delete"
  role             = aws_iam_role.user_lambda.arn
  handler          = "index.handler"
  source_code_hash = data.archive_file.delete_user.output_base64sha256
  runtime          = "nodejs20.x"

  environment {
    variables = {
      USERS_TABLE_NAME = var.users_table_name
    }
  }
}

resource "aws_lambda_permission" "api_invoke_delete_user" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.delete_user.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = var.api_execution_arn
}

resource "aws_apigatewayv2_integration" "delete_user" {
  api_id                 = var.api_id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.delete_user.invoke_arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_route" "delete_user" {
  api_id             = var.api_id
  route_key          = "DELETE /users/{userId}"
  target             = "integrations/${aws_apigatewayv2_integration.delete_user.id}"
  authorization_type = "JWT"
  authorizer_id      = var.api_authorizer_id
}

# --- GET /orgs/{orgId}/users (query ByOrg GSI on entities table) ---
data "archive_file" "list_org_users" {
  type        = "zip"
  source_dir  = "${path.module}/lambda/list-org-users"
  output_path = "${path.module}/lambda/list-org-users.zip"
}

resource "aws_lambda_function" "list_org_users" {
  filename         = data.archive_file.list_org_users.output_path
  function_name    = "${local.name_prefix}-list-org-users"
  role             = aws_iam_role.user_lambda.arn
  handler          = "index.handler"
  source_code_hash = data.archive_file.list_org_users.output_base64sha256
  runtime          = "nodejs20.x"

  environment {
    variables = {
      ENTITIES_TABLE_NAME = var.entities_table_name
    }
  }
}

resource "aws_lambda_permission" "api_invoke_list_org_users" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.list_org_users.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = var.api_execution_arn
}

resource "aws_apigatewayv2_integration" "list_org_users" {
  api_id                 = var.api_id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.list_org_users.invoke_arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_route" "list_org_users" {
  api_id             = var.api_id
  route_key          = "GET /orgs/{orgId}/users"
  target             = "integrations/${aws_apigatewayv2_integration.list_org_users.id}"
  authorization_type = "JWT"
  authorizer_id      = var.api_authorizer_id
}

# --- Add more Lambdas here: create lambda/<name>/, aws_lambda_function, aws_apigatewayv2_integration, aws_apigatewayv2_route, aws_lambda_permission ---
