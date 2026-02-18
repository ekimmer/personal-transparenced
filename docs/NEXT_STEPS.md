# Next steps: deploy and test

## 1. Install Lambda dependencies (required before apply)

All Lambdas use AWS SDK v3 (Node 20 does not include v2). Terraform zips each folder as-is, so `node_modules` must exist in every Lambda directory.

```bash
# Auth: post-confirmation (creates empty user in DynamoDB after email confirm)
cd infra/modules/auth/lambda/post_confirmation
npm install
cd ../../../../..

# Backend API (in-repo Express Lambda package used by infra/modules/backend_api)
cd backend
npm install
cd ..

# Users API: get-user, put-user, delete-user, list-org-users
for dir in infra/modules/users/lambda/get-user infra/modules/users/lambda/put-user infra/modules/users/lambda/delete-user infra/modules/users/lambda/list-org-users; do
  (cd "$dir" && npm install)
done
```
(On Windows PowerShell, run `npm install` in each of those four directories manually.)

## 2. Terraform

From the repo root:

```bash
cd infra
terraform init
terraform plan
terraform apply -auto-approve
```

Or use `terraform apply` without `-auto-approve` to review the plan first.

## 2.5 Optional: run in-repo Express backend locally (fast iteration)

If you want local backend development before wiring every endpoint through API Gateway:

```bash
cd backend
npm install
```

Create `backend/.env` from `backend/.env.example` and set:
- `USERS_TABLE_NAME` (e.g. `tutor-dev-users`)
- `ENTITIES_TABLE_NAME` (e.g. `tutor-dev-entities`)
- `COGNITO_USER_POOL_ID`
- `COGNITO_CLIENT_ID`

Then run:

```bash
npm run dev
```

Set frontend `VITE_API_URL=http://localhost:9090` to use local backend endpoints.

## 3. Get outputs for the frontend

```bash
cd infra
terraform output
```

You need:

- **api_url** → set as `VITE_API_URL` in the frontend (e.g. `https://xxx.execute-api.us-east-1.amazonaws.com/dev` — no trailing slash).
- **cognito_user_pool_id** → `VITE_COGNITO_USER_POOL_ID_DEV`
- **cognito_client_id** → `VITE_COGNITO_CLIENT_ID_DEV`

(For prod you’d use the same outputs as `_PROD` or deploy with `-var="environment=prod"` and use those.)

## 4. Frontend .env

In the project root (or `frontend/`), create or update `.env.local`:

```env
VITE_API_URL=https://YOUR_API_ID.execute-api.us-east-1.amazonaws.com/dev
VITE_COGNITO_USER_POOL_ID_DEV=us-east-1_xxxxx
VITE_COGNITO_CLIENT_ID_DEV=xxxxx
```

Use the values from `terraform output`.

## 5. Test the flow

1. Start the frontend: `cd frontend && npm run dev`
2. Open the test sign-up page (e.g. `/test/signup`).
3. Sign up with email + password → you should see “Check your email”.
4. Confirm email (link or code from Cognito email, or use the verify page with the code).
5. Sign in at `/test/signin` → you should be redirected to `/test/complete-profile`.
6. Fill Full name, Email, Organization, Time zone → Save. You should see “You’re all set”.

If the post-confirmation Lambda ran after confirmation, the user record was created with `profile_complete: false`. If not (e.g. Lambda not triggered yet), the Complete Profile page will create it on first load via the API.

## 6. DevOps portal go-live checks

1. In `infra/dev.tfvars` and `infra/prod.tfvars`, set:
   - `app_base_url` (public frontend URL for invite links)
   - `devops_group_name` (usually `DevOps`)
   - `ses_from_email` (verified SES sender for email invites in prod)
2. `terraform apply -var-file="dev.tfvars"` and `terraform apply -var-file="prod.tfvars"` as needed.
3. Sign in as a DevOps user and open `/admin/devops-portal`.
4. Create a DevOps invite and confirm:
   - invite appears in list,
   - status transitions work (active/used/revoked/expired),
   - audit entries appear for create/resend/revoke/consume.
5. Accept invite using invited account, then sign out/in once to refresh Cognito group claims.

## 7. Local UI against dev cloud (recommended for runtime-accurate testing)

To run local frontend while using deployed **dev** API/Cognito resources:

1. In `frontend/.env.local`, set:
   - `VITE_API_URL=https://<dev-api-id>.execute-api.us-east-1.amazonaws.com/dev`
   - `VITE_AWS_DOMAIN=https://tutor-dev-auth.auth.us-east-1.amazonaws.com`
   - `VITE_COGNITO_USER_POOL_ID_DEV=<dev user pool id>`
   - `VITE_COGNITO_CLIENT_ID_DEV=<dev app client id>`
2. Restart frontend dev server (`cd frontend && npm run dev`).
3. Keep `infra/dev.tfvars` with localhost callbacks (`http://localhost:5173`) so Cognito redirect works locally.
4. Re-apply dev infra if you change invite sender or callback URLs:
   - `cd infra`
   - `terraform workspace select dev`
   - `terraform apply -var-file="dev.tfvars"`
5. For invite email simulation, send DevOps invite to your secondary email and accept from the link.

If SES is still in sandbox, recipient emails must be verified in SES before delivery.

## Troubleshooting

- **Lambda fails (DynamoDB or missing module)**  
  Ensure you ran `npm install` in `infra/modules/auth/lambda/post_confirmation` and then re-run `terraform apply` so the new zip includes `node_modules`.

- **Complete profile shows “Something went wrong”**  
  Check `VITE_API_URL` is correct (API Gateway invoke URL, no trailing slash). Open devtools Network tab and see if GET/PUT `/users/{userId}` hit the right host and return 200/404/4xx.

- **Cognito “User pool not found” or invalid client**  
  Confirm `VITE_COGNITO_USER_POOL_ID_DEV` and `VITE_COGNITO_CLIENT_ID_DEV` match `terraform output cognito_user_pool_id` and `cognito_client_id`.
