variable "aws_region" {
  description = "AWS region to deploy resources in"
  type        = string
  default     = "us-east-1"
}

variable "environment" {
  description = "Environment name (e.g. dev, prod). Used for resource naming and API stage."
  type        = string
  default     = "dev"
}

# Allowed callback and sign-out URLs for Cognito Hosted UI (OIDC).
# For dev: include http://localhost:5173. For prod: include your production app URL.
variable "cognito_callback_urls" {
  description = "Allowed callback URLs for Cognito app client (Hosted UI)"
  type        = list(string)
  default     = ["http://localhost:5173"]
}

variable "cognito_logout_urls" {
  description = "Allowed sign-out URLs for Cognito app client"
  type        = list(string)
  default     = ["http://localhost:5173"]
}