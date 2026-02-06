# Dev environment setup

Use **real AWS** for local development: one stack per environment (dev / prod). Your app uses the same code with different config (env vars from Terraform outputs).

## 1. Multiple AWS environments (Terraform)

Infra is parameterized by `environment` (e.g. `dev`, `prod`):

- **Cognito**: `tutor-dev-user-pool` / `tutor-prod-user-pool` (and Hosted UI domain)
- **API Gateway**: stage `dev` or `prod` → `https://xxx.execute-api.region.amazonaws.com/dev` (or `/prod`)
- **DynamoDB**: `tutor-dev-entities` / `tutor-prod-entities`

State is split by **Terraform workspace** so dev and prod don’t overwrite each other.

### First-time: create workspaces and deploy dev

```bash
cd infra

terraform init

# Create and select dev workspace (state: global/infra.tfstate/env/dev)
terraform workspace new dev
terraform workspace select dev

# Deploy dev stack (default env = dev, callback URLs include localhost)
terraform plan
terraform apply
```

### Deploy prod (separate state)

```bash
cd infra

terraform workspace new prod    # only first time
terraform workspace select prod

# Prod callback URLs: add your production app URL
terraform apply -var="environment=prod" \
  -var='cognito_callback_urls=[\"http://localhost:5173\",\"https://yourapp.com\"]' \
  -var='cognito_logout_urls=[\"http://localhost:5173\",\"https://yourapp.com\"]'
```

Adjust `yourapp.com` to your real production URL. For dev-only localhost, the default variables are enough.

## 2. Export outputs from infra

From repo root:

```bash
cd infra
terraform output -json > ../dev.outputs.json
cd ..
```

Or from `infra`:

```bash
terraform output -json > ../dev.outputs.json
```

Use the **dev** workspace when you want outputs for local dev (so `dev.outputs.json` points at dev Cognito and dev API).

## 3. Local .env for frontend

Generate `frontend/.env.local` from Terraform outputs:

```bash
node scripts/env-from-terraform.js
```

If you didn’t create `dev.outputs.json` yet:

```bash
cd infra && terraform output -json > ../dev.outputs.json && cd ..
node scripts/env-from-terraform.js
```

This writes something like:

```env
VITE_COGNITO_REGION=us-east-1
VITE_COGNITO_USER_POOL_ID=us-east-1_xxx
VITE_COGNITO_CLIENT_ID=xxx
VITE_COGNITO_DOMAIN=https://tutor-dev-auth.auth.us-east-1.amazonaws.com
VITE_APP_URL=http://localhost:5173
VITE_API_URL=https://xxx.execute-api.us-east-1.amazonaws.com/dev
```

**Important:** `frontend/.env.local` is gitignored. Don’t commit it.

## 4. Run the app (real AWS auth, no mocks)

```bash
npm run dev
# Open http://localhost:5173
```

- Sign-in/sign-up use **Cognito Hosted UI** (dev user pool).
- API calls use **dev API Gateway** stage (`VITE_API_URL`).
- No Docker, no mocks — same flows as production, against dev resources.

## 5. Prod deployment (same code, prod config)

Deploy the frontend to your host (S3 + CloudFront, Netlify, etc.) and set **production** env vars there, from the **prod** Terraform stack:

```bash
cd infra
terraform workspace select prod
terraform output -json   # use these values in your host’s env (e.g. Amplify, Netlify, or CI)
```

Example prod env vars (from prod outputs):

- `VITE_COGNITO_USER_POOL_ID` = prod user pool ID  
- `VITE_COGNITO_CLIENT_ID` = prod client ID  
- `VITE_COGNITO_DOMAIN` = prod Cognito domain URL  
- `VITE_APP_URL` = `https://yourapp.com`  
- `VITE_API_URL` = `https://xxx.execute-api.../prod`

Same codebase; only config (env) changes between dev and prod.

## Quick reference

| Step | Command |
|------|--------|
| Deploy dev | `cd infra && terraform workspace select dev && terraform apply` |
| Export dev outputs | `cd infra && terraform output -json > ../dev.outputs.json` |
| Generate .env.local | `node scripts/env-from-terraform.js` |
| Run frontend | `npm run dev` |
