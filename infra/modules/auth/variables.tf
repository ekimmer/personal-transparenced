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

variable "default_signup_group_name" {
  description = "Cognito group to add new users to after they confirm (e.g. User)"
  type        = string
  default     = "User"
}

variable "verification_from_email" {
  description = "From address for verification emails (e.g. noreply@yourdomain.com). Only used when ses_verified_identity_arn is set."
  type        = string
  default     = "eli@transparenced.com"
}

variable "users_table_name" {
  description = "DynamoDB users table name — passed from data module; environment-specific (e.g. tutor-dev-users, tutor-prod-users). Post-confirmation Lambda uses this as process.env.USERS_TABLE_NAME."
  type        = string
  default     = ""
}

variable "users_table_arn" {
  description = "DynamoDB users table ARN (for Lambda IAM). Same environment as users_table_name."
  type        = string
  default     = ""
}

variable "google_client_id" {
  description = "Google OAuth client ID for federated sign-in"
  type        = string
  sensitive   = true
}

variable "google_client_secret" {
  description = "Google OAuth client secret for federated sign-in"
  type        = string
  sensitive   = true
}
