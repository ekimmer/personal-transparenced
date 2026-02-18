variable "environment" {
  description = "Environment name (dev, prod)"
  type        = string
}

variable "api_id" {
  description = "API Gateway HTTP API ID"
  type        = string
}

variable "api_execution_arn" {
  description = "API Gateway execution ARN for Lambda invoke permission"
  type        = string
}

variable "aws_region" {
  description = "AWS region"
  type        = string
}

variable "cognito_user_pool_id" {
  description = "Cognito User Pool ID for JWT verification in backend service"
  type        = string
}

variable "cognito_client_id" {
  description = "Cognito App Client ID for JWT verification in backend service"
  type        = string
}

variable "users_table_name" {
  description = "DynamoDB users table name"
  type        = string
}

variable "users_table_arn" {
  description = "DynamoDB users table ARN"
  type        = string
}

variable "entities_table_name" {
  description = "DynamoDB entities table name"
  type        = string
}

variable "entities_table_arn" {
  description = "DynamoDB entities table ARN"
  type        = string
}

variable "documents_bucket_name" {
  description = "S3 bucket name for document storage"
  type        = string
}

variable "documents_bucket_arn" {
  description = "S3 bucket ARN for document storage"
  type        = string
}

variable "cors_allowed_origins" {
  description = "Allowed CORS origins for backend API service"
  type        = list(string)
  default     = ["http://localhost:5173", "http://127.0.0.1:5173"]
}

variable "app_base_url" {
  description = "Public frontend base URL used in invite links"
  type        = string
  default     = "http://localhost:5173"
}

variable "devops_group_name" {
  description = "Cognito group name used for DevOps users"
  type        = string
  default     = "DevOps"
}

variable "ses_from_email" {
  description = "Optional SES sender email for invite emails"
  type        = string
  default     = ""
}
