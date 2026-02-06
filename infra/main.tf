module "core" {
  source = "./modules/core"
}

module "auth" {
  source               = "./modules/auth"
  environment          = var.environment
  callback_urls        = var.cognito_callback_urls
  sign_out_urls        = var.cognito_logout_urls
}

module "data" {
  source      = "./modules/data"
  environment = var.environment
}

module "api" {
  source      = "./modules/api"
  environment = var.environment
}