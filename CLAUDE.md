# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

TransparencED is a multi-role tutoring platform (admin, tutor, parent, student, devops) built as a monorepo with an npm workspaces setup. The frontend is a React SPA; the backend is an Express API backed by AWS services (Cognito, DynamoDB, S3, SES).

## Commands

```bash
# Install all workspace deps (from repo root)
npm install

# Frontend dev server (Vite, http://localhost:5173)
npm run dev

# Backend dev server (Express, http://localhost:9090)
npm run dev:backend

# Both frontend + backend concurrently
npm run dev:all

# Production build (output: frontend/dist)
npm run build

# Lint (ESLint, frontend workspace only)
npm run lint

# Preview production build locally
npm run preview
```

Terraform (infra/):
```bash
cd infra
terraform workspace select dev   # or prod
terraform plan -var-file=dev.tfvars
terraform apply -var-file=dev.tfvars
```

## Architecture

### Monorepo layout

- **Root `package.json`** — workspaces: `["frontend", "backend"]`. All commands run from root via `-w` flags.
- **`frontend/`** — React 19 + Vite 7 + TailwindCSS 4 SPA. No TypeScript.
- **`backend/`** — Express server (`backend/src/server.js`, ~45KB single file). Runs locally on port 9090 and deploys to Lambda via `backend/src/lambda.js` + `@codegenie/serverless-express`.
- **`api/`** — Legacy Express/MongoDB/Passport API from earlier project iteration. Not actively used; the current backend is in `backend/`.
- **`infra/`** — Terraform modules: `core`, `auth`, `data`, `api`, `users`, `backend_api`. CI in `.github/workflows/infra.yml`.

### Frontend architecture

**Provider hierarchy** (main.jsx): `AuthProvider` → `UserProvider` → `App` → `AppRouter`

- **Auth**: Dual-mode — OIDC via `react-oidc-context` when Cognito env vars are set, or direct Cognito User Pool auth via `amazon-cognito-identity-js`. Controlled by `frontend/src/config/AuthProvider.jsx` + `oidc.js`.
- **User state**: `UserContext` is the single source of truth for user, role, group, and auth actions (login/logout/signup). Role is resolved from Cognito groups → DynamoDB memberships (`/api/me/memberships`).
- **Routing**: Declarative config in `routes/config.jsx` using lazy imports. `routes/middleware.jsx` implements middleware chain classes (`AuthMiddleware`, `RoleMiddleware`, `PermissionMiddleware`) executed by `RouteGuard` component.
- **API client**: `services/apiClient.js` provides `auth` (sign-in/up/out, session) and `db` (CRUD) exports. Auto-attaches Cognito JWT from OIDC storage or User Pool session. Base URL defaults to `VITE_API_URL` or `localhost:9090`.
- **Layouts**: Role-specific layouts (`AdminLayout`, `TutorLayout`, `ParentLayout`, `StudentLayout`, `DevOpsLayout`, `PublicLayout`) wrap route content via `<Outlet />`.
- **DevOps mode**: `VITE_ENABLE_DEVOPS_MODE=true` enables a fake-user switcher for local testing across roles without real auth.

### Backend architecture

`backend/src/server.js` is a monolithic Express app handling all API routes. Key patterns:
- JWT verification via `aws-jwt-verify` (`CognitoJwtVerifier`) for the `authRequired` middleware.
- DynamoDB via `@aws-sdk/lib-dynamodb` (two main tables: Users and Entities).
- S3 for document storage with presigned URLs.
- SES for transactional email.
- Stage-prefix normalization middleware strips `/dev/` or `/prod/` prefixes for Lambda/API Gateway compatibility.

### Infrastructure (Terraform)

Modules in `infra/modules/`: `core` (base resources), `auth` (Cognito User Pool + groups), `data` (DynamoDB tables + S3 bucket), `api` (API Gateway + JWT authorizer), `users` (user Lambda routes), `backend_api` (main backend Lambda).

Workspaces: `dev` and `prod`. Use matching `*.tfvars` files.

### Deployment

- **Frontend**: AWS Amplify (`amplify.yml`). Build output: `frontend/dist`. SPA routing handled by copying `index.html` → `404.html`.
- **Backend**: Lambda behind API Gateway (deployed via Terraform `backend_api` module).
- **Infra CI**: `.github/workflows/infra.yml` runs `terraform apply` on pushes touching `infra/`.

## Key Environment Variables

**Frontend** (prefix with `VITE_`):
- `VITE_COGNITO_USER_POOL_ID` / `VITE_COGNITO_CLIENT_ID` / `VITE_COGNITO_DOMAIN` — Cognito auth (supports `_DEV`/`_PROD` suffixes)
- `VITE_API_URL` — backend API base URL (defaults to localhost:9090 in dev)
- `VITE_APP_URL` — app origin for redirects
- `VITE_ENABLE_DEVOPS_MODE=true` — enable fake user/role switcher

**Backend** (`backend/.env`):
- `COGNITO_USER_POOL_ID`, `COGNITO_CLIENT_ID` — JWT verification
- `USERS_TABLE_NAME`, `ENTITIES_TABLE_NAME` — DynamoDB tables
- `DOCUMENTS_BUCKET_NAME` — S3 bucket
- `SES_FROM_EMAIL`, `APP_BASE_URL`, `CORS_ALLOWED_ORIGINS`

## Conventions

- Frontend uses JSX (not TSX). No TypeScript in the codebase.
- ESLint flat config (`frontend/eslint.config.js`): `no-unused-vars` ignores names starting with uppercase or underscore.
- TailwindCSS 4 (via `@tailwindcss/vite` plugin, not a config file).
- Icons: `lucide-react` (primary) and `react-icons`.
- Routes are all defined in `routes/config.jsx` — add new routes there, not scattered across files.
- Role-based access uses middleware chains (e.g., `createRoleChain(['admin'])`) attached to route config.

<!-- OPENSPEC:START -->
# OpenSpec Instructions

These instructions are for AI assistants working in this project.

Always open `@/openspec/AGENTS.md` when the request:
- Mentions planning or proposals (words like proposal, spec, change, plan)
- Introduces new capabilities, breaking changes, architecture shifts, or big performance/security work
- Sounds ambiguous and you need the authoritative spec before coding

Use `@/openspec/AGENTS.md` to learn:
- How to create and apply change proposals
- Spec format and conventions
- Project structure and guidelines

Keep this managed block so 'openspec update' can refresh the instructions.

<!-- OPENSPEC:END -->
