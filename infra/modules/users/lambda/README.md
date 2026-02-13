# User API Lambdas

Add Lambda handlers here for user- and org-related API routes. Each subfolder is zipped and deployed by Terraform when you add a matching `aws_lambda_function` + `aws_apigatewayv2_integration` + `aws_apigatewayv2_route` in `../main.tf`.

## Existing

- **get-user** — `GET /users/{userId}` — fetch user profile from DynamoDB users table.
- **put-user** — `PUT /users/{userId}` — create or update user profile (preserves `created_at` on update).
- **delete-user** — `DELETE /users/{userId}` — delete user profile.
- **list-org-users** — `GET /orgs/{orgId}/users` — query entities table **ByOrg** GSI (org_id PK, user_id SK); returns user_org items for that org.

## Adding a new handler

1. Create a folder under `lambda/`, e.g. `lambda/my-handler/`, with `index.js` and optional `package.json`.
2. In `../main.tf` add:
   - `data "archive_file" "my_handler"` (source_dir = path to the folder)
   - `resource "aws_lambda_function" "my_handler"` (same role; env `USERS_TABLE_NAME` and/or `ENTITIES_TABLE_NAME` as needed)
   - `resource "aws_lambda_permission" "api_invoke_my_handler"` (source_arn = var.api_execution_arn)
   - `resource "aws_apigatewayv2_integration" "my_handler"`
   - `resource "aws_apigatewayv2_route" "my_handler"` (e.g. `POST /orgs`)

All functions use the same IAM role. User-profile handlers get `USERS_TABLE_NAME`; entity handlers (org, user_org, invite) get `ENTITIES_TABLE_NAME`.

**Before `terraform apply`:** Run `npm install` in each handler directory (get-user, put-user, delete-user, list-org-users). These Lambdas use AWS SDK v3; Node 20 does not include SDK v2.
