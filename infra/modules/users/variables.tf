variable "environment" {
  description = "Environment name (dev, prod)"
  type        = string
}

variable "api_id" {
  description = "API Gateway HTTP API ID (for routes and integration)"
  type        = string
}

variable "api_execution_arn" {
  description = "API Gateway execution ARN for Lambda invoke permission"
  type        = string
}

variable "api_authorizer_id" {
  description = "API Gateway JWT authorizer ID"
  type        = string
}

variable "users_table_name" {
  description = "DynamoDB users table name"
  type        = string
}

variable "users_table_arn" {
  description = "DynamoDB users table ARN (for IAM)"
  type        = string
}

variable "entities_table_name" {
  description = "DynamoDB entities table name (orgs, user_org, invites)"
  type        = string
  default     = ""
}

variable "entities_table_arn" {
  description = "DynamoDB entities table ARN (for IAM)"
  type        = string
  default     = ""
}
