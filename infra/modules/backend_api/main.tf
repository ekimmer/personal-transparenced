locals {
  name_prefix = "tutor-${var.environment}-backend-api"
}

data "aws_caller_identity" "current" {}
data "aws_partition" "current" {}

data "archive_file" "backend_api" {
  type        = "zip"
  source_dir  = "${path.root}/../backend"
  output_path = "${path.module}/backend_api.zip"
  excludes    = [".env", ".env.local", ".env.*", "node_modules/.cache/*"]
}

resource "aws_iam_role" "backend_api" {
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

resource "aws_iam_role_policy" "backend_api" {
  name = "backend-api-dynamodb"
  role = aws_iam_role.backend_api.id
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
        Resource = [
          var.users_table_arn,
          "${var.users_table_arn}/index/*",
          var.entities_table_arn,
          "${var.entities_table_arn}/index/*"
        ]
      },
      {
        Effect   = "Allow"
        Action   = ["logs:CreateLogGroup", "logs:CreateLogStream", "logs:PutLogEvents"]
        Resource = "arn:aws:logs:*:*:*"
      },
      {
        Effect = "Allow"
        Action = [
          "cognito-idp:AdminAddUserToGroup"
        ]
        Resource = "arn:${data.aws_partition.current.partition}:cognito-idp:${var.aws_region}:${data.aws_caller_identity.current.account_id}:userpool/${var.cognito_user_pool_id}"
      },
      {
        Effect = "Allow"
        Action = [
          "ses:SendEmail"
        ]
        Resource = "*"
      },
      {
        Effect = "Allow"
        Action = [
          "s3:PutObject",
          "s3:GetObject",
          "s3:DeleteObject",
          "s3:AbortMultipartUpload",
          "s3:ListBucket"
        ]
        Resource = [
          var.documents_bucket_arn,
          "${var.documents_bucket_arn}/*"
        ]
      }
    ]
  })
}

resource "aws_lambda_function" "backend_api" {
  filename         = data.archive_file.backend_api.output_path
  function_name    = local.name_prefix
  role             = aws_iam_role.backend_api.arn
  handler          = "src/lambda.handler"
  source_code_hash = data.archive_file.backend_api.output_base64sha256
  runtime          = "nodejs20.x"
  timeout          = 30
  memory_size      = 512

  environment {
    variables = {
      USERS_TABLE_NAME      = var.users_table_name
      ENTITIES_TABLE_NAME   = var.entities_table_name
      COGNITO_USER_POOL_ID  = var.cognito_user_pool_id
      COGNITO_CLIENT_ID     = var.cognito_client_id
      CORS_ALLOWED_ORIGINS  = join(",", var.cors_allowed_origins)
      DEVOPS_GROUP_NAME     = var.devops_group_name
      APP_BASE_URL          = var.app_base_url
      SES_FROM_EMAIL        = var.ses_from_email
      DOCUMENTS_BUCKET_NAME = var.documents_bucket_name
    }
  }
}

resource "aws_lambda_permission" "api_invoke_backend_api" {
  statement_id  = "AllowAPIGatewayInvokeBackendApi"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.backend_api.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = var.api_execution_arn
}

resource "aws_apigatewayv2_integration" "backend_api" {
  api_id                 = var.api_id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.backend_api.invoke_arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_route" "backend_api_root" {
  api_id    = var.api_id
  route_key = "ANY /api"
  target    = "integrations/${aws_apigatewayv2_integration.backend_api.id}"
}

resource "aws_apigatewayv2_route" "backend_api_proxy" {
  api_id    = var.api_id
  route_key = "ANY /api/{proxy+}"
  target    = "integrations/${aws_apigatewayv2_integration.backend_api.id}"
}
