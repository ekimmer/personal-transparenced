variable "environment" {
  description = "Environment name (dev, prod)"
  type        = string
}

variable "callback_urls" {
  description = "Allowed callback URLs for Cognito Hosted UI (OIDC)"
  type        = list(string)
}

variable "sign_out_urls" {
  description = "Allowed sign-out URLs for Cognito Hosted UI"
  type        = list(string)
}
