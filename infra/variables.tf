variable "aws_region" {
  description = "AWS region to deploy resources in"
  type        = string
  default     = "us-east-1"
}

variable "environment" {
  description = "Environment name (dev, prod). Drives resource names (e.g. tutor-dev-users, tutor-prod-users) and Lambda env USERS_TABLE_NAME. Use terraform.tfvars or -var to set per deployment."
  type        = string
  default     = "dev"
}

# Allowed callback and sign-out URLs for Cognito Hosted UI (OIDC).
# For dev: include both localhost and 127.0.0.1 (browser origin can be either).
variable "cognito_callback_urls" {
  description = "Allowed callback URLs for Cognito app client (Hosted UI)"
  type        = list(string)
  default     = ["http://localhost:5173", "http://127.0.0.1:5173"]
}

variable "cognito_logout_urls" {
  description = "Allowed sign-out URLs for Cognito app client"
  type        = list(string)
  default     = ["http://localhost:5173", "http://127.0.0.1:5173"]
}

variable "default_signup_group_name" {
  description = "Cognito group to add new users to after email confirmation"
  type        = string
  default     = "User"
}
