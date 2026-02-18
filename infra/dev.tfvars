environment              = "dev"
aws_region               = "us-east-1"
app_base_url             = "http://localhost:5173"
devops_group_name        = "DevOps"
ses_from_email           = "eli@transparenced.com"

api_cors_allowed_origins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173"
]

cognito_callback_urls = [
  "http://localhost:5173",
  "http://127.0.0.1:5173"
]

cognito_logout_urls = [
  "http://localhost:5173",
  "http://127.0.0.1:5173"
]