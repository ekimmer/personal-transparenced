output "lambda_arn" {
  description = "Express backend API Lambda ARN"
  value       = aws_lambda_function.backend_api.arn
}
