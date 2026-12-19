# TriFusion AI RBAC and Dashboard Access Matrix

This document describes the two separate authorization namespaces and the matching dashboard experiences.

## Authorization boundaries

- Workspace roles are scoped to one active workspace membership. A user's role may differ between workspaces.
- Platform staff roles are global platform-operating roles. They do not grant ambient access to customer workspace content.
- A user may not use a workspace role to enter the platform-admin application.
- Frontend route checks and navigation filtering improve the experience, but are not security boundaries. NestJS JWT authentication, `WorkspaceGuard`, `PlatformRolesGuard`, and `PolicyService` remain authoritative for every API operation.
- Platform staff access to customer content must use the separately audited, time-bounded support-grant flow.

## Workspace roles — `apps/web`

| Role | Dashboard | Intended scope |
|---|---|---|
| `OWNER` | `/dashboard/owner` | Workspace ownership, members, invitations, settings, billing and workspace-level reporting |
| `TEAM_ADMIN` | `/dashboard/team-admin` | Day-to-day team operations and management of MEMBER / VIEWER accounts |
| `MEMBER` | `/dashboard/member` | Assigned tasks, deadlines, personal workload and contribution activity |
| `VIEWER` | `/dashboard/viewer` | Read-only project progress, workspace metrics and shared activity |

The active workspace is revalidated by the API. A dashboard page loads its role-specific data only when the verified active workspace role matches that dashboard. Navigation is derived from each item's declared `roles`.

## Platform staff roles — `apps/platform-admin`

| Role | Dashboard | Permitted route groups |
|---|---|---|
| `SUPERADMIN` | `/superadmin` | All platform routes, including staff, flags and global settings |
| `PLATFORM_ADMIN` | `/admin` | Operations, users, workspaces, grants, health, metrics, analytics and audit |
| `ANALYST` | `/analyst` | Aggregated metrics, analytics and audit reporting |
| `SUPPORT_AGENT` | `/support` | Support queue and assigned support work; customer access only through consent-based support sessions |

### Platform route matrix

| Route | SUPERADMIN | PLATFORM_ADMIN | ANALYST | SUPPORT_AGENT |
|---|:---:|:---:|:---:|:---:|
| `/superadmin` | ✓ | — | — | — |
| `/admin` | ✓ | ✓ | — | — |
| `/analyst` | ✓ | ✓ | ✓ | — |
| `/support` | ✓ | ✓ | — | ✓ |
| `/staff`, `/flags`, `/settings` | ✓ | — | — | — |
| `/grants`, `/health`, `/users`, `/workspaces` | ✓ | ✓ | — | — |
| `/metrics`, `/analytics`, `/audit` | ✓ | ✓ | ✓ | — |

The UI route matrix lives in `apps/platform-admin/src/lib/platform-access.ts`. API authorization must continue to be checked independently at the controller/service layer; a permitted dashboard route does not imply permission to every API action exposed elsewhere in the application.

## Dashboard data integrity

- Owner and Team Admin dashboards load only for their exact active workspace role.
- Member task status and completion metrics are derived from that member's assigned-task response, not workspace-wide task aggregates.
- Viewer metrics are explicitly read-only and remain workspace scoped.
- Platform analytics, support queue and operations dashboards must display API-backed values and explicit unavailable/error states rather than fabricated live metrics.
