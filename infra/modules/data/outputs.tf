output "entities_table_name" {
  description = "DynamoDB entities table name (single-table: users, orgs, memberships)"
  value       = aws_dynamodb_table.entities.name
}

output "entities_table_arn" {
  description = "DynamoDB entities table ARN"
  value       = aws_dynamodb_table.entities.arn
}

output "users_table_name" {
  description = "DynamoDB users table name (environment-specific: tutor-{env}-users, e.g. tutor-dev-users, tutor-prod-users)"
  value       = aws_dynamodb_table.users.name
}

output "users_table_arn" {
  description = "DynamoDB users table ARN"
  value       = aws_dynamodb_table.users.arn
}
