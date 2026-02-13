# Auth setup

- **Sign-in:** Your own UI (JavaScript / Cognito SDK).
- **Verification email:** **Send email with Cognito** (Cognito’s default). No SES. To change the message or from address, use the AWS Console: User pool → **Messaging** → **Email**.
- **Groups:** User pool has groups (User, DevOps, Admin, Suspended). Assign users in the Console or via API (`AdminAddUserToGroup`).

## Verification email not arriving?

- **Check spam/junk** – Gmail and others often block Cognito’s default sender (`no-reply@verificationemail.com`). Try a different inbox (e.g. Outlook) or whitelist that address.
- **Wait a few minutes** – Delivery can be delayed.
- **Console:** User pool → **Messaging** → **Email** – confirm it’s set to “Send email with Cognito” and that verification templates are present.
- **Daily limit:** Cognito’s default sender has a low daily limit (for testing). For production volume, use **Send email with Amazon SES** in the Console and configure SES.
- **Delete and re-sign up:** Deleting a user in the pool frees that email; you can sign up again with the same address after the user is removed.
