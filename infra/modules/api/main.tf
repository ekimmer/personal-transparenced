data "aws_caller_identity" "current" {}
data "aws_region" "current" {}

# HTTP API Gateway — one API, one stage per environment (e.g. /dev, /prod)
resource "aws_apigatewayv2_api" "http_api" {
  name          = "tutor-${var.environment}-api"
  protocol_type = "HTTP"

  # CORS is required for browser calls (localhost dev → execute-api domain).
  # This makes API Gateway respond to OPTIONS preflight with the correct headers.
  cors_configuration {
    allow_origins = [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
    ]

    allow_methods = [
      "GET",
      "PUT",
      "DELETE",
      "OPTIONS",
    ]

    allow_headers = [
      "authorization",
      "content-type",
    ]
  }
}

resource "aws_apigatewayv2_stage" "env_stage" {
  api_id      = aws_apigatewayv2_api.http_api.id
  name        = var.environment
  auto_deploy = true
}
