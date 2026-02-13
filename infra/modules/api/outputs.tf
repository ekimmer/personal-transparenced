output "invoke_url" {
  description = "API Gateway invoke URL (base for requests, e.g. https://xxx.execute-api.region.amazonaws.com/dev)"
  value       = aws_apigatewayv2_stage.env_stage.invoke_url
}

output "api_id" {
  description = "API Gateway HTTP API ID"
  value       = aws_apigatewayv2_api.http_api.id
}

output "stage_name" {
  description = "Stage name (same as environment)"
  value       = aws_apigatewayv2_stage.env_stage.name
}

output "api_execution_arn" {
  description = "API Gateway execution ARN (for Lambda invoke permission). Built from api_id in consumers."
  value       = "arn:aws:execute-api:${data.aws_region.current.name}:${data.aws_caller_identity.current.account_id}:${aws_apigatewayv2_api.http_api.id}/*"
}

output "jwt_authorizer_id" {
  description = "API Gateway JWT authorizer ID (Cognito)"
  value       = aws_apigatewayv2_authorizer.cognito_jwt.id
}
