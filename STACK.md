# TransparencED Tutor Insight Engine — Tech Stack

Frontend is deployed on **Vercel**. This document maps your backend requirements to services you can call from the frontend.

---

## Backend Requirements → Recommended Services

| Requirement | Recommended Service | Why | Frontend Integration |
|-------------|---------------------|-----|----------------------|
| 1. Authentication | **Supabase Auth** | Already in use. JWT, OAuth, email magic links, multi-role support. | `supabase.auth.signIn()`, `supabase.auth.getSession()` |
| 2. Document storage | **Supabase Storage** | S3-compatible, RLS, public/private buckets, works with existing Supabase setup. | `supabase.storage.from('bucket').upload()` |
| 3. Messaging (realtime + storage) | **Supabase Realtime + PostgreSQL** | Realtime subscriptions over WebSockets; messages stored in tables. | `supabase.channel().on('postgres_changes', ...)` |
| 4. Scheduling | **Supabase PostgreSQL** | Sessions, availability, bookings in tables. Use **Vercel Cron** for reminders. | `supabase.from('sessions').select()` |
| 5. Video call | **Daily.co** or **Twilio Video** | SDKs for React, room creation, recording, low latency. | `daily-js` or `@twilio/video` |
| 6. AI / stats on transcripts | **Vercel AI SDK + OpenAI** or **Supabase Edge Functions** | Serverless AI runs on Vercel or at the edge. Transcripts → analysis via OpenAI API. | Call API route: `fetch('/api/analyze-transcript', ...)` |
| 7. Misc storage (surveys, etc.) | **Supabase PostgreSQL** | Structured tables for survey responses and related data. | `supabase.from('survey_responses').insert()` |

---

## Recommended Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Vercel)                                │
│  React 19 + Vite + TailwindCSS + React Router                           │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        │                       │                       │
        ▼                       ▼                       ▼
┌───────────────┐    ┌───────────────────┐    ┌───────────────────┐
│   Supabase    │    │  Vercel Serverless │    │   Video Provider   │
│               │    │  (API Routes)      │    │  (Daily / Twilio)  │
│ • Auth        │    │                   │    │                   │
│ • PostgreSQL  │    │ • /api/analyze-*  │    │ • Room creation   │
│ • Storage     │    │ • /api/webhooks   │    │ • Recording       │
│ • Realtime    │    │ • Cron jobs       │    │ • Embed/iframe    │
└───────────────┘    └───────────────────┘    └───────────────────┘
```

---

## Service Details

### Supabase (Primary Backend)

- **Auth**: Email/password, Google OAuth, JWT, session management.
- **Database**: PostgreSQL for users, sessions, messages, surveys, scheduling.
- **Storage**: PDFs, images, session materials.
- **Realtime**: Live messaging, presence, notifications.

**Env vars:**
```env
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

**Typical calls:**
```js
// Auth
const { data } = await supabase.auth.signInWithPassword({ email, password })

// DB
const { data } = await supabase.from('messages').select('*').eq('room_id', id)

// Storage
await supabase.storage.from('documents').upload(path, file)

// Realtime
supabase.channel('messages').on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, callback)
```

---

### Vercel Serverless Functions (API Routes)

Use for logic that must run on the server: AI, webhooks, cron.

- **Path**: `api/` (or `src/api/` if using Vite conventions).
- **AI/transcript analysis**:
  - `POST /api/analyze-transcript` — sends transcript to OpenAI, returns stats/insights.
- **Webhooks**:
  - Stripe, Daily.co, Twilio.
- **Cron**:
  - `vercel.json` cron for reminders, cleanup, etc.

**Env vars:**
```env
OPENAI_API_KEY=sk-...
DAILY_API_KEY=...
STRIPE_WEBHOOK_SECRET=...
```

---

### Video Calling (Daily.co or Twilio Video)

| Feature      | Daily.co       | Twilio Video      |
|-------------|----------------|-------------------|
| Pricing     | Free tier       | Pay per minute    |
| React SDK   | `@daily-co/daily-js` | `@twilio/video` |
| Recording   | Built-in        | Built-in          |
| Embed       | Yes (iframe)    | Yes               |

**Typical flow:**
1. Backend (Vercel function or Supabase Edge) creates room via provider API.
2. Returns room URL/token to frontend.
3. Frontend joins with SDK or iframe.

---

## Environment Variables Summary

```env
# Supabase (frontend + serverless)
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=     # server-side only, for admin ops

# AI
OPENAI_API_KEY=

# Video (Daily or Twilio)
DAILY_API_KEY=
DAILY_API_URL=https://api.daily.co/v1
# OR
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_VIDEO_API_KEY=

# Stripe (if using payments)
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
VITE_STRIPE_PUBLISHABLE_KEY=

# App
VITE_APP_URL=https://your-app.vercel.app
```

---

## Deployment Checklist

- [ ] **Supabase** project created; tables and RLS configured
- [ ] **Vercel** env vars set for frontend and API routes
- [ ] **Video provider** account and API keys
- [ ] **OpenAI** API key for transcript analysis
- [ ] CORS and auth headers configured for frontend ↔ backend calls

---

## Existing API in `/api`

The `/api` directory contains an Express API (MongoDB, Passport, Stripe) that appears to be from a different project. For TransparencED:

- Use **Supabase** as the main backend.
- Use **Vercel serverless functions** for AI, webhooks, cron.
- Use the Express API only if you intend to migrate or reuse parts of it; otherwise it can be retired or separated into its own service.

---

## Quick Reference: Where to Call What

| Need to…              | Call this                         |
|-----------------------|-----------------------------------|
| Log in / sign up      | `supabase.auth.*`                 |
| Store/retrieve data   | `supabase.from('table').*`        |
| Upload documents      | `supabase.storage.from('bucket')` |
| Real-time messages    | `supabase.channel().on(...)`      |
| Schedule session      | `supabase.from('sessions').insert()` |
| Start video call      | Create room via Daily/Twilio API, then join from frontend |
| Analyze transcript    | `fetch('/api/analyze-transcript', { method: 'POST', body: ... })` |
| Save survey response  | `supabase.from('survey_responses').insert()` |

---

## AWS Credits Option (Sponsored / Free Tier)

If you have AWS credits (e.g. startup program, grants), you can use these services instead. They’re effectively free while credits cover usage.

| Requirement | AWS Service | Why | Frontend Integration |
|-------------|-------------|-----|----------------------|
| 1. Authentication | **Amazon Cognito** | User pools, JWT, social identity providers (Google, etc.), built-in auth UI. | `amazon-cognito-identity-js` or Amplify Auth |
| 2. Document storage | **Amazon S3** | Object storage for PDFs, images, session materials. | Pre-signed URLs or API route that calls AWS SDK |
| 3. Messaging (realtime + storage) | **API Gateway WebSockets** + **DynamoDB** | WebSockets for realtime; DynamoDB for message history. Alternative: **Amazon Chime SDK Messaging**. | Connect to WebSocket URL; store/retrieve via API route |
| 4. Scheduling | **DynamoDB** or **RDS (PostgreSQL)** | Tables for sessions, availability, bookings. Use **EventBridge** or **Lambda** + cron for reminders. | API route → DynamoDB/RDS |
| 5. Video call | **Amazon Chime SDK** | Meetings, media pipelines, recording, built for education/collab. | `amazon-chime-sdk-js` |
| 6. AI / stats on transcripts | **Amazon Transcribe** + **Amazon Bedrock** (or **SageMaker**) | Transcribe for speech-to-text; Bedrock for LLM analysis; or SageMaker for custom models. | API route → AWS SDK calls |
| 7. Misc storage (surveys, etc.) | **DynamoDB** or **RDS** | NoSQL (DynamoDB) or relational (RDS). | API route → DynamoDB/RDS |

### AWS Architecture (with credits)

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Vercel)                                │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        │                       │                       │
        ▼                       ▼                       ▼
┌───────────────┐    ┌───────────────────┐    ┌───────────────────┐
│  API Gateway  │    │   AWS Lambda      │    │  Amazon Chime SDK  │
│  REST + WS    │    │                   │    │                   │
│               │    │ • Auth (Cognito)  │    │ • Video meetings   │
│ → Lambda      │    │ • S3 presigned    │    │ • Recording       │
│ → DynamoDB    │    │ • Transcribe      │    │ • Media pipeline  │
└───────────────┘    │ • Bedrock AI      │    └───────────────────┘
        │            └───────────────────┘
        ▼
┌─────────────────────────────────────────────────────────────────────────┐
│  Cognito | S3 | DynamoDB | RDS | EventBridge | Transcribe | Bedrock     │
└─────────────────────────────────────────────────────────────────────────┘
```

### AWS Environment Variables

```env
# Cognito
VITE_AWS_REGION=us-east-1
VITE_COGNITO_USER_POOL_ID=
VITE_COGNITO_CLIENT_ID=
AWS_COGNITO_USER_POOL_ID=       # server-side
AWS_COGNITO_CLIENT_SECRET=      # server-side

# S3
AWS_S3_BUCKET=
AWS_ACCESS_KEY_ID=              # or IAM role
AWS_SECRET_ACCESS_KEY=

# DynamoDB / RDS
AWS_DYNAMODB_TABLE_MESSAGES=
# or
DATABASE_URL=                   # for RDS PostgreSQL

# Chime
AWS_CHIME_APP_INSTANCE_ARN=
AWS_CHIME_MEDIA_PIPELINE_ARN=   # for recording

# AI
# (uses same AWS credentials; Bedrock/Transcribe enabled in region)
```

### Trade-offs: Supabase vs AWS

| Aspect | Supabase stack | AWS stack |
|--------|----------------|-----------|
| Setup | Faster; hosted Postgres + auth + storage | More wiring (Lambda, API Gateway, Cognito) |
| Cost | Free tier, then usage-based | Free with credits; otherwise usage-based |
| Realtime | Built-in | Need API Gateway WebSockets + Lambda |
| Video | Third-party (Daily/Twilio) | Native Chime SDK |
| AI | OpenAI (external) | Bedrock / Transcribe (same AWS account) |
| Best for | Fast iteration, single vendor | Sponsored credits, deeper AWS integration |

Use the **Supabase stack** by default; switch to **AWS** when you have credits and want to consolidate on a single cloud provider.
