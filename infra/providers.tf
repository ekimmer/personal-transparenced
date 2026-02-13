terraform {
  backend "s3" {
    # Use workspaces for dev/prod: terraform workspace new dev; terraform workspace new prod
    # State is stored per workspace (e.g. global/infra.tfstate/env/dev).
    bucket         = "transparenced-terraform-state"
    key            = "global/infra.tfstate"
    region         = "us-east-1"
    dynamodb_table = "terraform-locks"
    encrypt        = true
  }

  required_providers {
    archive = {
      source  = "hashicorp/archive"
      version = "~> 2.4"
    }
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.5"
    }
  }
}

provider "aws" {
  region = var.aws_region
}