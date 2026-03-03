locals {
  name_prefix = "tutor-${var.environment}"
}

# Cognito User Pool for authentication (Hosted UI OIDC + direct auth with your own UI)
resource "aws_cognito_user_pool" "users" {
  name = "${local.name_prefix}-user-pool"

  # Use email as the sign-in identifier (no separate username)
  username_attributes      = ["email"]
  auto_verified_attributes = ["email"]

  password_policy {
    minimum_length    = 8
    require_lowercase = true
    require_numbers   = true
    require_symbols   = true
    require_uppercase = true
  }

  admin_create_user_config {
    allow_admin_create_user_only = false
  }

  lambda_config {
    post_confirmation = aws_lambda_function.post_confirmation.arn
  }
}

resource "aws_cognito_user_pool_domain" "hosted_ui" {
  domain       = "${local.name_prefix}-auth"
  user_pool_id = aws_cognito_user_pool.users.id
}

resource "aws_cognito_identity_provider" "google" {
  user_pool_id  = aws_cognito_user_pool.users.id
  provider_name = "Google"
  provider_type = "Google"

  provider_details = {
    client_id        = var.google_client_id
    client_secret    = var.google_client_secret
    authorize_scopes = "openid email profile"
  }

  attribute_mapping = {
    email    = "email"
    name     = "name"
    username = "sub"
  }
}

resource "aws_cognito_user_pool_client" "web_client" {
  name         = "web-app-client"
  user_pool_id = aws_cognito_user_pool.users.id

  generate_secret = false

  explicit_auth_flows = [
    "ALLOW_USER_SRP_AUTH",
    "ALLOW_USER_PASSWORD_AUTH",
    "ALLOW_REFRESH_TOKEN_AUTH"
  ]

  callback_urls = var.callback_urls
  logout_urls   = var.sign_out_urls

  prevent_user_existence_errors = "ENABLED"

  allowed_oauth_flows_user_pool_client = true
  allowed_oauth_flows                  = ["code"]
  allowed_oauth_scopes                 = ["email", "openid", "profile"]
  supported_identity_providers         = ["COGNITO", "Google"]

  depends_on = [aws_cognito_identity_provider.google]
}

resource "aws_cognito_user_group" "user" {
  name         = "User"
  user_pool_id = aws_cognito_user_pool.users.id
  description  = "All commercial users (students, parents, tutors)"
  precedence   = 100
}

resource "aws_cognito_user_group" "devops" {
  name         = "DevOps"
  user_pool_id = aws_cognito_user_pool.users.id
  description  = "Internal staff who can create/manage orgs and users"
  precedence   = 50
}

resource "aws_cognito_user_group" "suspended" {
  name         = "Suspended"
  user_pool_id = aws_cognito_user_pool.users.id
  description  = "Temporarily suspended users, prevents login"
  precedence   = 10
}

resource "aws_cognito_user_group" "admin" {
  name         = "Admin"
  user_pool_id = aws_cognito_user_pool.users.id
  description  = "Employee admins managing the platform (not org-level)"
  precedence   = 40
}

# --- Post-confirmation Lambda: add new users to default group (e.g. User) ---
data "aws_caller_identity" "current" {}
data "aws_region" "current" {}

data "archive_file" "post_confirmation" {
  type        = "zip"
  source_dir  = "${path.module}/lambda/post_confirmation"
  output_path = "${path.module}/lambda/post_confirmation.zip"
}

resource "aws_iam_role" "post_confirmation" {
  name = "${local.name_prefix}-cognito-post-confirmation"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action    = "sts:AssumeRole"
      Effect    = "Allow"
      Principal = { Service = "lambda.amazonaws.com" }
    }]
  })
}

resource "aws_iam_role_policy" "post_confirmation" {
  name = "cognito-add-user-to-group"
  role = aws_iam_role.post_confirmation.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = concat(
      [{
        Effect   = "Allow"
        Action   = "cognito-idp:AdminAddUserToGroup"
        Resource = "arn:aws:cognito-idp:${data.aws_region.current.name}:${data.aws_caller_identity.current.account_id}:userpool/*"
      }],
      var.users_table_arn != "" ? [{
        Effect   = "Allow"
        Action   = ["dynamodb:PutItem"]
        Resource = var.users_table_arn
      }] : []
    )
  })
}

resource "aws_lambda_function" "post_confirmation" {
  filename         = data.archive_file.post_confirmation.output_path
  function_name    = "${local.name_prefix}-cognito-post-confirmation"
  role             = aws_iam_role.post_confirmation.arn
  handler          = "index.handler"
  source_code_hash = data.archive_file.post_confirmation.output_base64sha256
  runtime          = "nodejs20.x"

  environment {
    variables = {
      DEFAULT_GROUP_NAME = var.default_signup_group_name
      USERS_TABLE_NAME   = var.users_table_name
    }
  }
}

resource "aws_lambda_permission" "cognito_invoke_post_confirmation" {
  statement_id  = "AllowCognitoInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.post_confirmation.function_name
  principal     = "cognito-idp.amazonaws.com"
  source_arn    = aws_cognito_user_pool.users.arn
}