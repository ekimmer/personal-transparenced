check "workspace_matches_environment" {
  assert {
    condition     = terraform.workspace == var.environment
    error_message = "Workspace/environment mismatch: selected workspace is '${terraform.workspace}' but var.environment is '${var.environment}'. Use matching workspace and tfvars."
  }
}

module "core" {
  source = "./modules/core"
}

module "auth" {
  source                    = "./modules/auth"
  environment               = var.environment
  callback_urls             = var.cognito_callback_urls
  sign_out_urls             = var.cognito_logout_urls
  default_signup_group_name = var.default_signup_group_name
  users_table_name          = module.data.users_table_name
  users_table_arn           = module.data.users_table_arn
  google_client_id          = var.google_client_id
  google_client_secret      = var.google_client_secret
}

module "data" {
  source      = "./modules/data"
  environment = var.environment
}

module "api" {
  source               = "./modules/api"
  environment          = var.environment
  aws_region           = var.aws_region
  cognito_user_pool_id = module.auth.user_pool_id
  cognito_client_id    = module.auth.client_id
  cors_allowed_origins = var.api_cors_allowed_origins
}

module "users" {
  source              = "./modules/users"
  environment         = var.environment
  api_id              = module.api.api_id
  api_execution_arn   = module.api.api_execution_arn
  api_authorizer_id   = module.api.jwt_authorizer_id
  users_table_name    = module.data.users_table_name
  users_table_arn     = module.data.users_table_arn
  entities_table_name = module.data.entities_table_name
  entities_table_arn  = module.data.entities_table_arn
}

module "backend_api" {
  source                = "./modules/backend_api"
  environment           = var.environment
  api_id                = module.api.api_id
  api_execution_arn     = module.api.api_execution_arn
  aws_region            = var.aws_region
  cognito_user_pool_id  = module.auth.user_pool_id
  cognito_client_id     = module.auth.client_id
  users_table_name      = module.data.users_table_name
  users_table_arn       = module.data.users_table_arn
  entities_table_name   = module.data.entities_table_name
  entities_table_arn    = module.data.entities_table_arn
  documents_bucket_name = module.data.documents_bucket_name
  documents_bucket_arn  = module.data.documents_bucket_arn
  cors_allowed_origins  = var.api_cors_allowed_origins
  app_base_url          = var.app_base_url
  devops_group_name     = var.devops_group_name
  ses_from_email        = var.ses_from_email
}