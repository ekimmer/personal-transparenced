# Single-table DynamoDB design: Users, Orgs, Memberships
resource "aws_dynamodb_table" "entities" {
  name         = "tutor-${var.environment}-entities"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "PK"
  range_key    = "SK"

  attribute {
    name = "PK"
    type = "S"
  }

  attribute {
    name = "SK"
    type = "S"
  }

  # GSI to query by user (e.g. user's orgs/memberships)
  global_secondary_index {
    name            = "GSI1"
    hash_key        = "GSI1PK"
    range_key       = "GSI1SK"
    projection_type = "ALL"
  }

  # GSI to query by org (e.g. list users in org — user_org: org_id PK, user_id SK)
  global_secondary_index {
    name            = "ByOrg"
    hash_key        = "org_id"
    range_key       = "user_id"
    projection_type = "ALL"
  }

  # GSI for invite lookup by email + expires_at (validate invite by email)
  global_secondary_index {
    name            = "ByEmailExpires"
    hash_key        = "email"
    range_key       = "expires_at"
    projection_type = "ALL"
  }

  attribute {
    name = "GSI1PK"
    type = "S"
  }

  attribute {
    name = "GSI1SK"
    type = "S"
  }

  attribute {
    name = "org_id"
    type = "S"
  }

  attribute {
    name = "user_id"
    type = "S"
  }

  attribute {
    name = "email"
    type = "S"
  }

  attribute {
    name = "expires_at"
    type = "S"
  }

  tags = {
    Environment = var.environment
    Project     = "TransparencED"
  }
}

# User information table (profile, preferences, etc.) — keyed by Cognito sub or app user id
resource "aws_dynamodb_table" "users" {
  name         = "tutor-${var.environment}-users"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "userId"

  attribute {
    name = "userId"
    type = "S"
  }

  attribute {
    name = "email"
    type = "S"
  }

  global_secondary_index {
    name            = "ByEmail"
    hash_key        = "email"
    projection_type = "ALL"
  }

  tags = {
    Environment = var.environment
    Project     = "TransparencED"
  }
}
