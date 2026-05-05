# Terraform Modules

Create these modules when moving from scaffold to cloud deployment:

- `modules/network` for VPC, subnets, NAT, and security groups.
- `modules/eks` for Kubernetes control plane and node groups.
- `modules/datastores` for RDS, ElastiCache, OpenSearch, and S3.
- `modules/observability` for managed Prometheus/Grafana or OpenTelemetry collectors.
