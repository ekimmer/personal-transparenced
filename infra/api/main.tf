# Placeholder API Gateway
# You can extend this later with Lambda integrations

resource "aws_apigatewayv2_api" "http_api" {
  name          = "transparenced-api"
  protocol_type = "HTTP"
}

resource "aws_apigatewayv2_stage" "default_stage" {
  api_id      = aws_apigatewayv2_api.http_api.id
  name        = "$default"
  auto_deploy = true
}