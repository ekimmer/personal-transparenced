# Post-confirmation Lambda

Adds newly confirmed users to the default Cognito group (e.g. User).

**Before first `terraform apply` (and after changing `package.json`), run:**

```bash
cd infra/modules/auth/lambda/post_confirmation
npm install
```

Then run `terraform apply` from the infra root so the zip includes `node_modules`.
