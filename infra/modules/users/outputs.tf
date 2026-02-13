output "get_user_lambda_arn" {
  description = "ARN of the get-user Lambda (GET /users/{userId})"
  value       = aws_lambda_function.get_user.arn
}

output "put_user_lambda_arn" {
  description = "ARN of the put-user Lambda (PUT /users/{userId})"
  value       = aws_lambda_function.put_user.arn
}

output "delete_user_lambda_arn" {
  description = "ARN of the delete-user Lambda (DELETE /users/{userId})"
  value       = aws_lambda_function.delete_user.arn
}

output "list_org_users_lambda_arn" {
  description = "ARN of the list-org-users Lambda (GET /orgs/{orgId}/users, uses ByOrg GSI)"
  value       = aws_lambda_function.list_org_users.arn
}

output "user_lambda_role_arn" {
  description = "IAM role ARN used by user Lambdas (for additional functions)"
  value       = aws_iam_role.user_lambda.arn
}
