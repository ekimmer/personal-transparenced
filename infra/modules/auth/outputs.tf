output "user_pool_id" {
  description = "Cognito User Pool ID"
  value       = aws_cognito_user_pool.users.id
}

output "client_id" {
  description = "Cognito App Client ID (web)"
  value       = aws_cognito_user_pool_client.web_client.id
}

output "domain_prefix" {
  description = "Cognito Hosted UI domain prefix (full URL: https://<prefix>.auth.<region>.amazonaws.com)"
  value       = aws_cognito_user_pool_domain.hosted_ui.domain
}
