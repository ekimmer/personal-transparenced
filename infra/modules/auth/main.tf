# Cognito User Pool for authentication only
resource "aws_cognito_user_pool" "users" {
  name = "transparenced-user-pool"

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
}

resource "aws_cognito_user_pool_client" "web_client" {
  name           = "web-app-client"
  user_pool_id   = aws_cognito_user_pool.users.id
  generate_secret = false
  explicit_auth_flows = [
    "ALLOW_USER_PASSWORD_AUTH",
    "ALLOW_REFRESH_TOKEN_AUTH"
  ]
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