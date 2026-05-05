# Security Plan

ArchitectOS should implement:

- JWT auth with refresh token rotation.
- OAuth providers for GitHub and Google.
- RBAC for personal, team, educator, and enterprise workspaces.
- Rate limiting at gateway and route level.
- WebSocket room authorization.
- Encrypted collaboration sessions.
- Audit logs for exports, sharing, and team actions.
- Secret isolation for AI provider keys.
- Input validation for generated infrastructure code.

The current scaffold includes route validation, throttling configuration, and a placeholder auth guard. Replace the placeholder with a real Passport JWT strategy before production.
