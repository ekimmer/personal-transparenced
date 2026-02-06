# HTTP API Gateway — one API, one stage per environment (e.g. /dev, /prod)
resource "aws_apigatewayv2_api" "http_api" {
  name          = "tutor-${var.environment}-api"
  protocol_type = "HTTP"
}

resource "aws_apigatewayv2_stage" "env_stage" {
  api_id      = aws_apigatewayv2_api.http_api.id
  name        = var.environment
  auto_deploy = true
}
