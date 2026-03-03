data "aws_caller_identity" "current" {}
data "aws_region" "current" {}

# HTTP API Gateway — one API, one stage per environment (e.g. /dev, /prod)
resource "aws_apigatewayv2_api" "http_api" {
  name          = "tutor-${var.environment}-api"
  protocol_type = "HTTP"

  # CORS is required for browser calls (localhost dev → execute-api domain).
  # This makes API Gateway respond to OPTIONS preflight with the correct headers.
  cors_configuration {
    allow_origins     = var.cors_allowed_origins
    allow_credentials = true

    allow_methods = [
      "GET",
      "POST",
      "PATCH",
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

resource "aws_apigatewayv2_authorizer" "cognito_jwt" {
  api_id           = aws_apigatewayv2_api.http_api.id
  name             = "cognito-jwt-authorizer"
  authorizer_type  = "JWT"
  identity_sources = ["$request.header.Authorization"]

  jwt_configuration {
    audience = [var.cognito_client_id]
    issuer   = "https://cognito-idp.${var.aws_region}.amazonaws.com/${var.cognito_user_pool_id}"
  }
}

resource "aws_apigatewayv2_stage" "env_stage" {
  api_id      = aws_apigatewayv2_api.http_api.id
  name        = var.environment
  auto_deploy = true
}
