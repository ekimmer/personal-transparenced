# Remaining Product Decisions

You already answered the major architecture choices. These are the remaining decisions that can change implementation details and cost.

1. Video provider (deferred): Chime vs Daily vs Twilio when we add item 5.
2. AI stack for transcript analytics: AWS-native (`Transcribe + Bedrock`) vs OpenAI pipeline.
3. Survey analytics target: DynamoDB + Athena/QuickSight acceptable for v1, or do you want Postgres/warehouse from day one?
4. Messaging v1: start with HTTP polling (cheapest) and move to WebSocket later, or go WebSocket now?
5. Scheduling v1 recurrence rules: strict RFC5545-style recurrence needed now, or weekly recurring slots first?
6. Invite policy confirmation:
   - Admin can invite admins/tutors/parents/students?
   - Tutors can invite parents/students only?
7. Parent/student/tutor relationship cardinality:
   - Can a student have multiple tutors?
   - Can a parent map to multiple students across orgs?

I will continue implementation immediately while keeping these as defaults:
- cheapest-first infra/runtime choices,
- one org per user,
- polling-first messaging,
- DynamoDB-centered data model with analytics exports.
# Questions Needed To Finish Product

I have already started hardening security and wiring core backend/frontend pieces. The questions below are the minimum product decisions needed to complete items 1–7 without guessing wrong.

1. API architecture: should this repo stay Lambda/API Gateway-first, or should I stand up an Express API service in-repo and use API Gateway only as an edge layer?
2. Auth path: should we fully standardize on Cognito + OIDC flow and remove the legacy custom `/api/*` auth assumptions in `frontend/src/services/apiClient.js`?
3. Tenant model: can one user belong to multiple orgs now, or do we optimize first release for exactly one org per user?
4. Invite delivery: SES from AWS only, or allowed to use SendGrid/Postmark? (I can ship SES-first if no preference.)
5. Role policy: for v1, which roles can create invites and for which target roles?
6. Messaging v1: polling HTTP endpoints acceptable for first release, or must be real-time (WebSocket) immediately?
7. Scheduling v1: do you want basic session CRUD first, or also recurrence, timezone conversion, and conflict checks in first pass?
8. Video v1 provider: AWS Chime, Daily, or Twilio? (This is a major path decision.)
9. AI/transcript v1: AWS-native (Transcribe + Bedrock) or OpenAI-based pipeline?
10. Survey storage v1: is DynamoDB acceptable for survey templates + responses, or do you need analytics-friendly storage from day one?
11. Compliance constraints: any required standards now (SOC2/HIPAA/FERPA), data retention policies, or audit-log requirements?
12. Deployment preference: should I keep Terraform workspace-based dev/prod, or introduce explicit `dev.tfvars` / `prod.tfvars` + CI pipeline config?

Once you answer these, I can continue immediately through full implementation with minimal rework.
