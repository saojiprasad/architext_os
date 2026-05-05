provider "aws" {
  region = var.aws_region
}

module "network" {
  source = "./modules/network"

  project_name = var.project_name
  environment  = var.environment
}

output "project" {
  value = "${var.project_name}-${var.environment}"
}
