terraform {
  backend "s3" {
    bucket         = "transparenced-terraform-state"
    key            = "global/infra.tfstate"
    region         = "us-east-1"
    dynamodb_table = "terraform-locks"
    encrypt        = true
  }
}