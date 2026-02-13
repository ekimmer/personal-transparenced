environment              = "prod"
aws_region               = "us-east-1"
app_base_url             = "https://transparenced.com"
devops_group_name        = "DevOps"
ses_from_email           = "eli@transparenced.com"

api_cors_allowed_origins = [
  "https://transparenced.com",
  ]

cognito_callback_urls = [
  "https://transparenced.com",
  ]

cognito_logout_urls = [
  "https://transparenced.com",
  ]