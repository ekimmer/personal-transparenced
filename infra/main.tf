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
  users_table_arn            = module.data.users_table_arn
}

module "data" {
  source      = "./modules/data"
  environment = var.environment
}

module "api" {
  source      = "./modules/api"
  environment = var.environment
}

module "users" {
  source               = "./modules/users"
  environment          = var.environment
  api_id               = module.api.api_id
  api_execution_arn    = module.api.api_execution_arn
  users_table_name     = module.data.users_table_name
  users_table_arn      = module.data.users_table_arn
  entities_table_name  = module.data.entities_table_name
  entities_table_arn   = module.data.entities_table_arn
}