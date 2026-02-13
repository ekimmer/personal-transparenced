# Next steps: deploy and test

## 1. Install Lambda dependencies (required before apply)

All Lambdas use AWS SDK v3 (Node 20 does not include v2). Terraform zips each folder as-is, so `node_modules` must exist in every Lambda directory.

```bash
# Auth: post-confirmation (creates empty user in DynamoDB after email confirm)
cd infra/modules/auth/lambda/post_confirmation
npm install
cd ../../../../..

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

## Troubleshooting

- **Lambda fails (DynamoDB or missing module)**  
  Ensure you ran `npm install` in `infra/modules/auth/lambda/post_confirmation` and then re-run `terraform apply` so the new zip includes `node_modules`.

- **Complete profile shows “Something went wrong”**  
  Check `VITE_API_URL` is correct (API Gateway invoke URL, no trailing slash). Open devtools Network tab and see if GET/PUT `/users/{userId}` hit the right host and return 200/404/4xx.

- **Cognito “User pool not found” or invalid client**  
  Confirm `VITE_COGNITO_USER_POOL_ID_DEV` and `VITE_COGNITO_CLIENT_ID_DEV` match `terraform output cognito_user_pool_id` and `cognito_client_id`.
