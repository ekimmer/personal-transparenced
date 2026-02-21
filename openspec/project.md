# Project Context

## Purpose
TransparencED is a multi-role tutoring platform that provides transparency, efficiency, and insights for tutors, students, parents, and administrators. It manages the full lifecycle of tutoring operations: onboarding, scheduling, session tracking, CRM pipelines, communication, billing, document management, and progress analytics.

## Tech Stack
- **Frontend**: React 19, Vite 7, TailwindCSS 4, React Router DOM 7 (JSX, no TypeScript)
- **Backend**: Express 4 on Node.js (`backend/src/server.js`), deployable as AWS Lambda via `@codegenie/serverless-express`
- **Auth**: AWS Cognito (OIDC via `react-oidc-context` + direct User Pool via `amazon-cognito-identity-js`), JWT verification with `aws-jwt-verify`
- **Database**: AWS DynamoDB (two main tables: Users, Entities)
- **Storage**: AWS S3 (documents, presigned URLs)
- **Email**: AWS SES (transactional email, invites)
- **Infrastructure**: Terraform (modules: core, auth, data, api, users, backend_api)
- **Deployment**: AWS Amplify (frontend SPA), Lambda + API Gateway (backend), GitHub Actions (Terraform CI)
- **Icons**: lucide-react (primary), react-icons
- **Validation**: zod (backend)
- **Payments**: Stripe (@stripe/stripe-js)

## Project Conventions

### Code Style
- **Language**: JavaScript only (JSX for React). No TypeScript.
- **Frontend linting**: ESLint flat config (`frontend/eslint.config.js`). `no-unused-vars` ignores names starting with uppercase or underscore (`varsIgnorePattern: '^[A-Z_]'`).
- **CSS**: TailwindCSS 4 via Vite plugin (`@tailwindcss/vite`). No tailwind.config file — uses CSS-based config in `frontend/src/index.css`.
- **Imports**: ES modules in frontend (`"type": "module"`), CommonJS in backend (`require()`).
- **Naming**: kebab-case for files/directories, PascalCase for React components, camelCase for functions/variables.

### Architecture Patterns
- **Monorepo**: npm workspaces (`frontend`, `backend`). All commands run from root via `-w` flags.
- **Provider hierarchy**: `AuthProvider` → `UserProvider` → `App` → `AppRouter`. Auth state flows top-down; `useUser()` is the only consumer-facing hook.
- **Routing**: Declarative route config in `frontend/src/routes/config.jsx`. All routes defined there — not scattered. Each route specifies component (lazy), layout, middleware chain, and metadata.
- **Access control**: Middleware chain pattern (`AuthMiddleware` → `RoleMiddleware` → `PermissionMiddleware`) executed by `RouteGuard` component. Use `createRoleChain(['admin'])` syntax in route config.
- **API client**: `frontend/src/services/apiClient.js` exports `auth` and `db` objects. Auto-attaches Cognito JWT. Returns `{ data, error }` pattern (never throws for network errors).
- **Backend**: Single Express file (`backend/src/server.js`). `authRequired` middleware verifies Cognito ID tokens. Stage-prefix normalization for Lambda/API Gateway compatibility.
- **Role system**: Five roles — `admin`, `tutor`, `parent`, `student`, `devops`. Cognito groups (`devops`, `admin`, `user`, `suspended`) map to app roles. `devops` is a super-role for development/testing.
- **Layouts**: Role-specific layouts wrap pages via React Router `<Outlet />`. Each role has its own sidebar navigation.

### Testing Strategy
Testing is planned but not yet implemented. When adding tests:
- Frontend: Vitest + React Testing Library (aligns with Vite toolchain).
- E2E: Cypress (dependency exists in legacy `api/` directory, can be reused).
- Backend: Vitest or Jest for API endpoint tests.

### Git Workflow
- **Branching**: Feature branches off `master`. Branch naming: `feature/description`, `fix/description`.
- **PRs**: Feature branches merge into `master` via pull request.
- **CI**: GitHub Actions runs Terraform apply on pushes touching `infra/`.
- **Deployment**: Amplify auto-deploys frontend from `master`. Backend deploys via Terraform.

## Domain Context
- **Roles and permissions**: The platform serves four user types (admin, tutor, parent, student) plus a devops role for internal development. Each role has distinct dashboards, navigation, and data access. Route guards enforce role boundaries.
- **Session health**: Tutoring sessions are tracked with health statuses (Stable, Volatile, At-Risk) based on engagement and continuity metrics.
- **CRM pipelines**: Dual pipelines for managing student and tutor acquisition/onboarding.
- **Invite flow**: Admins invite tutors, parents, and devops members via email. Invitees accept via token-based URLs that create accounts and assign roles.
- **Organization model**: Users belong to organizations. The Entities DynamoDB table stores org-scoped resources (sessions, notes, documents, etc.) with a partition key pattern.

## Important Constraints
- **FERPA compliance**: Student education records are protected under FERPA. PII must be handled carefully — no logging of student data, access must be role-restricted, and data retention policies apply.
- **No TypeScript**: The codebase is JavaScript-only. Do not introduce TypeScript files.
- **Single backend file**: `backend/src/server.js` is monolithic by design for Lambda cold-start optimization. New endpoints go in this file (for now).
- **Legacy `api/` directory**: The `api/` folder contains an old Express/MongoDB/Passport API from an earlier iteration. It is not used by the current application — do not modify or reference it for new features.
- **Cognito as auth source of truth**: All auth flows must go through Cognito. Do not implement custom auth/session management outside of the Cognito JWT flow.

## External Dependencies
- **AWS Cognito**: User authentication, groups, OIDC. User Pool ID and Client ID required in both frontend and backend env vars.
- **AWS DynamoDB**: Primary database. Tables: Users (user profiles, settings) and Entities (org-scoped data — sessions, notes, documents, invites, etc.).
- **AWS S3**: Document storage with presigned upload/download URLs.
- **AWS SES**: Transactional email (invites, password resets, notifications). Requires verified sender identity.
- **AWS API Gateway**: HTTP API fronting the backend Lambda. JWT authorizer configured for Cognito tokens.
- **Stripe**: Payment processing for billing/packages (`@stripe/stripe-js` on frontend).
- **AWS Amplify**: Frontend hosting and CI/CD.
