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
