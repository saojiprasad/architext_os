# Export System

ArchitectOS should support:

- PNG/SVG architecture diagrams from the React Flow viewport.
- PDF architecture reviews.
- Markdown system design documents.
- Terraform modules.
- Kubernetes manifests.
- Docker Compose stacks.
- AWS/GCP/Azure deployment suggestions.

The API gateway already includes a starter endpoint at:

```text
POST /simulation/export/kubernetes
```

Next steps:

- Add Terraform generator.
- Add Helm chart generator.
- Add Monaco-based editable export preview.
- Add validation for generated IaC.
