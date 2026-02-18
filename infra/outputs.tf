# Outputs for frontend .env and CI. Use: terraform output -json > dev.outputs.json

output "environment" {
  description = "Deployed environment (dev / prod)"
  value       = var.environment
}

output "aws_region" {
  description = "AWS region"
  value       = var.aws_region
}

# Cognito — for VITE_COGNITO_* and Hosted UI
output "cognito_user_pool_id" {
  description = "Cognito User Pool ID"
  value       = module.auth.user_pool_id
}

output "cognito_client_id" {
  description = "Cognito App Client ID (web)"
  value       = module.auth.client_id
}

output "cognito_domain_prefix" {
  description = "Cognito Hosted UI domain prefix"
  value       = module.auth.domain_prefix
}

output "cognito_domain_url" {
  description = "Cognito Hosted UI base URL (for logout and Hosted UI redirect)"
  value       = "https://${module.auth.domain_prefix}.auth.${var.aws_region}.amazonaws.com"
}

# API — for VITE_API_URL
output "api_url" {
  description = "API Gateway invoke URL (base for backend requests)"
  value       = module.api.invoke_url
}

# Users API — GET /users/{userId} etc.
output "users_get_user_lambda_arn" {
  description = "ARN of the get-user Lambda (user data API)"
  value       = module.users.get_user_lambda_arn
}

# DynamoDB users table — for Lambda env, frontend API config
output "users_table_name" {
  description = "DynamoDB users table name (e.g. tutor-dev-users)"
  value       = module.data.users_table_name
}

output "users_table_arn" {
  description = "DynamoDB users table ARN (for IAM)"
  value       = module.data.users_table_arn
}

output "entities_table_name" {
  description = "DynamoDB entities table name (e.g. tutor-dev-entities)"
  value       = module.data.entities_table_name
}

output "backend_api_lambda_arn" {
  description = "Lambda ARN for in-repo Express backend API"
  value       = module.backend_api.lambda_arn
}

output "documents_bucket_name" {
  description = "S3 bucket name for document uploads"
  value       = module.data.documents_bucket_name
}
