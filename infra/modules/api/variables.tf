variable "environment" {
  description = "Environment name (dev, prod)"
  type        = string
}

variable "aws_region" {
  description = "AWS region (used by JWT authorizer issuer URL)"
  type        = string
}

variable "cognito_user_pool_id" {
  description = "Cognito User Pool ID for API Gateway JWT authorizer"
  type        = string
}

variable "cognito_client_id" {
  description = "Cognito App Client ID (audience) for JWT authorizer"
  type        = string
}

variable "cors_allowed_origins" {
  description = "Allowed CORS origins for HTTP API"
  type        = list(string)
  default     = ["http://localhost:5173", "http://127.0.0.1:5173"]
}
