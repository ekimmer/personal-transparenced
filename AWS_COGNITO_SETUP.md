# AWS Cognito Setup (OIDC / Hosted UI)

Uses **react-oidc-context** and **oidc-client-ts** with Cognito's OIDC endpoints.

---

## 1. Create User Pool & App Client

1. **AWS Console** → **Cognito** → **User pools** → **Create user pool**
2. **Sign-in options**: Email (or Email and password)
3. **App integration** → Create app client:
   - **App type**: Public client
   - **App client name**: e.g. `tutor-insight-web`
   - **Allowed callback URLs**: `http://localhost:5173`, your production URL (e.g. `https://yourapp.com`)
   - **Allowed sign-out URLs**: Same as above
   - **OpenID Connect scopes**: `openid`, `email`, `profile`
4. **Domain**: Create a Cognito domain (e.g. `your-app-auth`) for the Hosted UI
5. Note: **User pool ID**, **Client ID**, **Region**, **Cognito domain URL**

---

## 2. Environment Variables

Add to `frontend/.env.local` and your production host:

```env
VITE_COGNITO_REGION=us-east-1
VITE_COGNITO_USER_POOL_ID=us-east-1_AQr6fXatQ
VITE_COGNITO_CLIENT_ID=4vh1b9jkh90u8sojh37k6hlann
VITE_COGNITO_DOMAIN=https://your-domain.auth.us-east-1.amazoncognito.com
VITE_APP_URL=http://localhost:5173
```

- **VITE_COGNITO_DOMAIN**: From User pool → App integration → Domain (e.g. `https://xxx.auth.us-east-1.amazoncognito.com`) – used for logout redirect
- **VITE_APP_URL**: Your app origin (localhost for dev, prod URL for production)

---

## 3. Callback URLs in Cognito

In App client → **Hosted UI** settings, ensure:
- **Allowed callback URLs** includes `http://localhost:5173` and your prod URL (no trailing slash)
- **Allowed sign-out URLs** includes the same

---

## 4. Flow

1. User clicks Sign in → redirects to Cognito Hosted UI
2. User signs in (or signs up) on Cognito
3. Cognito redirects back with `?code=...` → oidc-client exchanges for tokens
4. User is authenticated; `auth.user.profile` has `email`, `name`, `sub`, etc.

---

## Quick Checklist

- [ ] User pool + app client created
- [ ] Cognito domain created
- [ ] Callback and sign-out URLs set in app client
- [ ] Env vars set in .env.local and production host
