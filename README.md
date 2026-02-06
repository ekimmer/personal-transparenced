# TransparencED - Tutor Insight Engine

A comprehensive tutoring platform built with React, Vite, and AWS that provides transparency, efficiency, and insights for tutors, students, parents, and administrators.

## 🚀 Features

### Core Functionality

- **Multi-role Authentication** - Admin, Tutor, Parent, and Student roles with role-based access control (AWS Cognito + OIDC)
- **Resource Management** - Upload and manage training materials, handbooks, and guides
- **Contract Management** - Digital contract signing and completion tracking
- **CRM System** - Dual pipelines for managing students and tutors
- **Session Tracking** - Comprehensive session scheduling and progress monitoring
- **Notes System** - Advanced note-taking with filters and export capabilities
- **Communication Platform** - Built-in messaging and email system
- **Email Templates** - Pre-built templates with success rate tracking
- **TransparencED Guide** - Interactive video guides and step-by-step modules

### Advanced Features

- **Admin Access Control** - Granular permission management
- **Progress Analytics** - Detailed reporting and insights
- **Recurring Sessions** - Automated session scheduling
- **Health Tracking** - Monitor session health and student engagement
- **Audit Logging** - Complete activity tracking for compliance

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite 7, TailwindCSS 4, React Router DOM 7
- **Auth**: AWS Cognito (OIDC) via `react-oidc-context` / `oidc-client-ts`
- **Backend / infra**: AWS (Cognito, API Gateway, Lambda, S3, DynamoDB/RDS) — see [STACK.md](./STACK.md)
- **Infrastructure**: Terraform (modules: core, auth, data, api)
- **Deployment**: Frontend on Vercel; infra via GitHub Actions
- **Icons**: Lucide React
- **State**: React Context (UserContext, AuthProvider)

## 📁 Project Structure

```
tutor-insight-engine/
├── frontend/                 # React SPA (Vite)
│   ├── public/
│   ├── src/
│   │   ├── components/       # Reusable UI (CRM, Resources, Sidebar, etc.)
│   │   ├── config/           # AuthProvider, OIDC (Cognito) config
│   │   ├── contexts/         # UserContext
│   │   ├── hooks/            # useNavigation, useAppAuth, useURLState, etc.
│   │   ├── layouts/          # Admin, Tutor, Parent, Student, Public
│   │   ├── pages/            # Role-specific and public pages
│   │   ├── routes/           # Router, config, middleware (route guards)
│   │   ├── services/         # apiClient, userService, paymentService, etc.
│   │   ├── constants/        # navigation, themes
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── vercel.json           # SPA rewrites (fallback to index.html)
│   └── package.json
├── infra/                    # Terraform
│   ├── main.tf               # core, auth, data, api modules
│   ├── modules/
│   │   ├── core/
│   │   ├── auth/
│   │   ├── data/
│   │   └── api/
│   ├── providers.tf
│   └── variables.tf
├── .github/workflows/
│   └── infra.yml             # Terraform apply on infra/** changes
├── vercel.json               # Root Vercel config (build, output, rewrites)
├── package.json              # Monorepo root (workspaces: ["frontend"])
├── STACK.md                  # AWS services and architecture
├── AWS_COGNITO_SETUP.md      # Cognito User Pool + OIDC setup
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js 18+**
- **npm**
- **AWS account** (for Cognito and optional Terraform infra)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd tutor-insight-engine
   ```

2. **Install dependencies** (from repo root; installs workspace deps)

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create `frontend/.env.local` (see [AWS_COGNITO_SETUP.md](./AWS_COGNITO_SETUP.md)):

   ```env
   VITE_COGNITO_REGION=us-east-1
   VITE_COGNITO_USER_POOL_ID=your_user_pool_id
   VITE_COGNITO_CLIENT_ID=your_client_id
   VITE_COGNITO_DOMAIN=https://your-domain.auth.us-east-1.amazoncognito.com
   VITE_APP_URL=http://localhost:5173
   ```

   Optional:

   - `VITE_API_URL` — backend API base URL (defaults to origin or localhost:9090 in dev)
   - `VITE_ENABLE_DEVOPS_MODE=true` — enable dev-only features (e.g. fake user switcher)

4. **Start the development server**

   ```bash
   npm run dev
   ```

   This runs the frontend dev server (Vite) from the `frontend` workspace. Open **http://localhost:5173**.

### Other commands (from repo root)

| Command        | Description                    |
|----------------|--------------------------------|
| `npm run dev`  | Start Vite dev server         |
| `npm run build`| Production build (output: `frontend/dist`) |
| `npm run preview` | Preview production build  |
| `npm run lint` | Run ESLint (frontend)         |

## 🔐 Auth (AWS Cognito)

- **OIDC** with Cognito User Pool; frontend uses `react-oidc-context`.
- Callback and sign-out URLs must be set in the Cognito app client (localhost + production URL).
- Full steps: [AWS_COGNITO_SETUP.md](./AWS_COGNITO_SETUP.md).

## 🚀 Deployment

### Frontend (Vercel)

1. **Connect** the repo to Vercel.
2. **Build settings**
   - **Root Directory**: Either leave empty (build from repo root) or set to `frontend`.
   - **Build Command**: `npm run build` (root) or `npm run build` (if root is `frontend`).
   - **Output Directory**: `dist` if root is `frontend`; if root is repo root, use `frontend/dist`.
3. **Environment variables**: Add the same `VITE_*` vars (Cognito, `VITE_APP_URL` = production URL, etc.).
4. **SPA routing**: All routes must serve `index.html`. This repo has:
   - **Root**: `vercel.json` with `rewrites: [{ "source": "/(.*)", "destination": "/index.html" }]`.
   - **frontend**: `frontend/vercel.json` with the same rewrites (used when Vercel Root Directory is `frontend`).
5. Deploys run on push (or via Vercel dashboard).

### Custom domain

- In Vercel, add your domain (e.g. transparenced.com) and set `VITE_APP_URL` to that URL.
- In Cognito, add the production callback and sign-out URLs.

### Infrastructure (Terraform)

- **Location**: `infra/` (modules: core, auth, data, api).
- **CI**: `.github/workflows/infra.yml` runs `terraform apply -auto-approve` on pushes that touch `infra/`.
- **Secrets**: GitHub repo secrets `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`.

See [STACK.md](./STACK.md) for AWS architecture and service mapping.

## 👥 User Roles & Permissions

| Role   | Highlights |
|--------|------------|
| **Admin** | Full access, user management, resources, system config, analytics |
| **Tutor** | Students, sessions, resources, communication, progress |
| **Parent** | Student progress, communication, billing, resources |
| **Student** | Calendar, progress, communication, resources |

Route guards and middleware enforce role-based access; see `frontend/src/routes/`.

## 🔧 Key Areas

- **Resources** — Training materials, completion tracking, guides (`components/Resources.jsx`, etc.).
- **CRM** — Student and tutor pipelines; status and progress.
- **Sessions** — Scheduling, recurrence, health (Stable/Volatile/At-Risk).
- **Communication** — Messaging, email templates, notifications.
- **Notes** — Filtering, search, export (CSV), tags, role-based access.

## 🧪 Lint & build

```bash
npm run lint      # ESLint (frontend)
npm run build     # Production build
npm run preview   # Local preview of production build
```

## 📄 Docs in repo

- [STACK.md](./STACK.md) — AWS services and architecture
- [AWS_COGNITO_SETUP.md](./AWS_COGNITO_SETUP.md) — Cognito User Pool and OIDC setup
- `frontend/src/docs/` — Routing, colors, fake users, URL state, etc.

## 🤝 Contributing

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'Add some amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

## 📄 License

This project is licensed under the MIT License — see the LICENSE file for details.

---

**Note**: Some features may still be in development or wired to mock data. Backend integration follows the AWS design in [STACK.md](./STACK.md).
