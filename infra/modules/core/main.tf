# Placeholder core resources
# Typically IAM roles, VPC, or bootstrap infra

resource "random_id" "core_placeholder" {
  byte_length = 2
}
