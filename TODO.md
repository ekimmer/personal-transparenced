# Tutor Insight Engine - Development TODO List

**Target Launch Date:** November 7, 2025 (Pilot Program)  
**Last Updated:** October 13, 2025

---

## 🎯 Strategic & Business (3 tasks)

### GTM Strategy Pivot

**Status:** Pending  
**Priority:** High  
**Timeline:** Before pilot launch (Nov 7th)

Focus on SMBs with existing clients first, not independent tutors. This eliminates the assumption that independent tutors will automatically acquire students.

**Key Points:**

- Target businesses that already have client base
- Avoid dependency on tutors acquiring their own students
- Learned from Elevate Tutoring experience

---

### Elevate Tutoring Case Study

**Status:** Pending  
**Priority:** High  
**Timeline:** Start before pilot program

Restart Elevate Tutoring to document client acquisition process from ground up.

**Purpose:**

- Create real-world data to inform TSS educational module
- Document the actual process of growing a tutoring business
- Provide case study for future independent tutors

---

### Tutoring Success System (TSS)

**Status:** Pending  
**Priority:** Medium  
**Dependencies:** Elevate Tutoring case study data

Create educational module teaching independent tutors how to attract leads and scale operations.

**Goals:**

- Increase platform retention
- Encourage upgrade to SMB package when capacity is maximized
- Based on documented real-world case study

---

## 🔒 Security & Privacy (2 tasks)

### Two-Factor Authentication

**Status:** Pending  
**Priority:** Critical  
**Timeline:** Before pilot launch

Implement 2FA for all stakeholders (tutors, students, admins) with access to identifiable information.

**Requirements:**

- Should expire on first login
- Critical for preventing breaches
- Tech: Research 2FA libraries compatible with Supabase auth
- All roles need 2FA: tutors, students, parents, admins

---

### Data De-identification System

**Status:** Pending  
**Priority:** Critical  
**Timeline:** Before any AI processing features

Build mapping system for identifiable data before AI processing.

**Requirements:**

- Bidirectional mapping (identifiable ↔ de-identified)
- Example: amber → xxyyzz, james → ab312034
- Critical for FERPA/privacy compliance
- Store mappings securely separate from processed data
- Must work seamlessly with AI sentiment analysis and transcription features

**Note from transcript:** Will confirmed understanding of implementation approach (00:23:13)

---

## 👥 CRM & Management (2 tasks)

### Tutor CRM Checklist

**Status:** Pending  
**Priority:** Medium

Customizable checklist system for tutors when student comes in.

**Features:**

- Tasks in specific order/timeline AFTER job assignment
- Customizable by tutoring company
- Simple checklist interface
- Track completion status

---

### Admin CRM Overview

**Status:** Pending  
**Priority:** Medium  
**Dependencies:** Tutor CRM

Overview dashboard of all tutor CRMs + prospect CRMs with stages.

**Features:**

- Sort tutors by completion (least to most completed)
- Grid view showing: tutor, student, parent
- Progress bar showing completion percentage
- Identify stages for prospects
- Quick view of who needs attention

---

## 🎥 Session Recording & Analysis (5 tasks)

### Session Recording Hosting

**Status:** Pending  
**Priority:** High  
**Timeline:** Core feature for pilot

In-house video hosting (no Zoom/Google Meet integration).

**Technical:**

- Research: AWS S3 + CloudFront or Supabase storage
- Estimated cost: $30-60/month
- Consider onboarding fee for pilots to cover costs
- Must store recordings for later playback
- Need reliable hosting solution

**Cost discussed:** 00:31:10, 00:33:14

---

### Session Transcription

**Status:** Pending  
**Priority:** High  
**Dependencies:** Session recording hosting

Automatic transcription of recorded sessions with speaker identification.

**Technical:**

- Speaker identification (user1/user2, student/tutor)
- Tech options: Whisper API, AssemblyAI, or similar
- Output must identify speakers for sentiment analysis
- Accuracy important for downstream analysis

---

### Sentiment Analysis

**Status:** Pending  
**Priority:** High  
**Dependencies:** Session transcription, Data de-identification

Analyze transcriptions for cadence, tonality, % contribution by each speaker.

**Requirements:**

- Must use de-identified data (privacy compliance)
- Outputs feed into health cards and parent summaries
- Track: cadence, tonality, contribution percentage
- Tech: Research NLP libraries or APIs for sentiment analysis

**Discussed:** 00:25:19

---

### Parent Session Summaries

**Status:** Pending  
**Priority:** High  
**Dependencies:** Sentiment analysis

Generate graphic summaries (not walls of text) sent to parents.

**Features:**

- Visual format: pie charts, graphs, visualizations
- Include sentiment analysis results
- Sent automatically to parents after sessions
- Easy-to-digest, not text-heavy
- Professional and informative

---

### Survey System

**Status:** Pending  
**Priority:** Medium

Create surveys for students, parents, tutors after sessions.

**Features:**

- Free response questions (for sentiment analysis)
- Scaled/rating questions
- Customizable frequency by admin (bi-weekly/weekly)
- Results feed into health cards
- Support parent testimonials/reviews beyond questionnaires

**Discussed:** 00:44:11, 00:47:11

---

## 📊 Health Cards (2 tasks)

### Micro Health Cards

**Status:** Pending  
**Priority:** High  
**Timeline:** Core feature for pilot

Individual session/job health cards with 5-bin combination score.

**Inputs:**

- Session summaries
- Sentiment analysis results
- Student/parent/tutor survey responses (free response + scaled)
- Message response times

**Scoring:**

- RELATIVE to student's timeline (not absolute metrics)
- Learn from individual micro-sessions
- Tailored to each student's learning style

**UI/UX:**

- Gamified design with glowing bars and visual elements
- Grid mode with filters for data analysis
- Modern, sleek design

**Discussed:** 00:45:13, 00:50:18

---

### Master Health Card

**Status:** Pending  
**Priority:** High  
**Dependencies:** Micro health cards

Admin-level dashboard showing overall business health across all sessions.

**Features:**

- Toggle between two modes:
  1. Cool UI/UX design mode with glowing elements, sleek modern design
  2. Grid/dataframe mode with: name, student, tutor, data points, filters
- Allows prioritizing at-risk sessions
- Broad business understanding overview
- Filter and sort capabilities

**Discussed:** 00:49:17

---

## 💰 Billing & Payments (3 tasks)

### Stripe Integration

**Status:** Pending  
**Priority:** High  
**Timeline:** Core feature for pilot

Two-section billing system.

**Section A - Admin Pays Tutors (Payroll):**

- Admin manages tutor payroll through platform
- Track hours and payments

**Section B - Parents Pay Admins:**

- Pass 2.9% + $0.30 Stripe fee to parents (not admin)
- Research: Split payments automatically at transaction time
  - x1y1 to tutor + x1y2 to admin

**Example Flow:**

- Parent pays $102.90 (includes Stripe fee)
- Admin receives $100
- Tutor receives $50 (from $53 after processing fee deduction)

**Discussed:** 00:34:09, 00:35:06, 00:37:31

---

### Package Purchases

**Status:** Pending  
**Priority:** Medium  
**Dependencies:** Stripe integration

Allow parents to buy session packages with discounts.

**Features:**

- 5-pack, 10-pack options
- Customizable discounts set by admin
- Credits hosted in system
- Automatically deducted when parent pays for session
- UI: Package selection interface in parent dashboard

**Discussed:** 00:38:29

---

### Refund System

**Status:** Pending  
**Priority:** Medium  
**Dependencies:** Stripe integration

Handle refunds with proper fee allocation.

**Logic:**

- If tutor at fault: subtract from tutor payroll
- Processing fees incurred by admin or responsible party
- Example: $103 refund → $53 from tutor + $50 from admin
- Track refund reasons for analytics
- Maintain financial transparency

**Discussed:** 00:42:20

---

## 📝 Documents & Communications (2 tasks)

### E-Signature for Documents

**Status:** Pending  
**Priority:** High  
**Timeline:** Before pilot launch

In-platform e-signature capability for important documents.

**Documents to Support:**

- Tutor handbooks
- Independent contractor agreements
- Non-compete clauses
- Safety policies (especially for underage students)

**Technical:**

- Research: DocuSign API, HelloSign, or similar
- Store signed documents securely
- Audit trail for legal compliance

**Discussed:** 00:54:57

---

### In-House Communications

**Status:** Pending  
**Priority:** High  
**Timeline:** Core feature for pilot

Platform for students/tutors/parents to communicate.

**Features:**

- Capture all messages for operational insights
- Text-based output
- Track response times (feeds into health cards)
- Secure and logged for analytics
- Keep all communication on-platform for data capture

**Discussed:** 00:55:53

---

## 🔔 User Experience & Support (4 tasks)

### Notification System

**Status:** Pending  
**Priority:** High  
**Timeline:** Core feature for pilot

Automated notifications with urgency categorization.

**Triggers:**

- Un-rescheduled sessions
- Absence periods
- Negative sentiment detection
- Custom admin-defined events

**UI/UX:**

- Top-right icon that animates/enlarges on interaction
- Color coding:
  - Green → normal
  - Yellow → 3+ notifications
  - Red → urgent
- Click opens notification dashboard with details
- Email integration

**Stretch Goal:**

- Logo animation for urgent notifications (red border/glow)

**Discussed:** 00:57:07, 00:58:12, 00:59:12, 01:00:14

---

### Calendar Functionality

**Status:** Pending  
**Priority:** Medium

Schedule events system for tutors/students.

**Notes:**

- Cut and dry scheduling
- Already partially implemented
- Review existing `Calendar.jsx` files:
  - `src/components/calendar/Calendar.jsx`
  - Check completion status and missing features

**Discussed:** Cut and dry, basic scheduling needed

---

### Help System

**Status:** Pending  
**Priority:** Medium

Contextual help and onboarding features.

**Features:**

- Question mark icons on features (especially health cards)
- Hover to see explanation
- Link to FAQ/blog with tutorial snippets
- First-time login: navigation video/animation overlay for new features
- AI can help generate FAQ content

**Discussed:** 01:01:06, 01:03:18

---

### Settings Pages

**Status:** Pending  
**Priority:** Medium

Complete all role-specific settings pages.

**Features:**

- Review existing settings components:
  - AdminSettings.jsx
  - ParentSettings.jsx
  - StudentSettings.jsx
  - TutorSettings.jsx
- Include "Learn More" sections
- Link to FAQ/blog with tutorial snippets
- Ensure all necessary settings are available

**Discussed:** 01:01:06

---

## 🚀 Launch & Growth (4 tasks)

### UI/UX Design Polish

**Status:** Pending  
**Priority:** Medium  
**Timeline:** After functional features, before pilot

Get design feedback and polish for MVP.

**Workflow:**

1. Build functional features first (Will)
2. Take screenshots
3. Send to Eli for feedback
4. Eli provides design direction (potentially Figma designs)
5. Polish based on feedback

**Tools:**

- Canva for brand identity
- Figma for detailed designs
- Goal: Polished MVP look

**Future:**

- Consider contracted UI/UX developer after pilot
- Trial period before equity offer (learn from Kyle at Black Mountain)

**Discussed:** 01:04:16, 01:05:09, 01:06:03, 01:08:31

---

### Pilot Program Setup

**Status:** Pending  
**Priority:** Critical  
**Timeline:** November 7, 2025

Launch phased pilot program.

**Approach:**

- First cohort: 4 pilots for month 1 (of 3-month plan)
- Weekly feedback sessions
- Product adjustments between cohorts
- Add features progressively
- Document qualitative feedback from each cohort

**Financial:**

- Include onboarding fee to cover hosting costs ($30-60/month)
- Make features financially viable

**Discussed:** 00:29:30, 00:30:08, 00:33:14

---

### Charlie Advisory Role

**Status:** Pending  
**Priority:** Medium  
**Timeline:** ASAP

Set up advisory agreement with Charlie.

**Terms:**

- 0.25% equity vested over 1 year
- Future opportunities for fractional work
- Revenue-sharing model for recommendations/introductions
- Focus: Institutional and enterprise contracts
- Leverage his expertise and network

**Action Items:**

- Draft advisory agreement (legal)
- Document revenue-sharing structure

**Discussed:** 00:03:04

---

### Future Hiring Plan

**Status:** Pending  
**Priority:** Low  
**Timeline:** Post-seed funding

Prepare for 3 key roles.

**Roles to Fill:**

1. **UI/UX Developer**
   - Trial/contracted work before equity
2. **Product Manager / CRO**
   - Oversee product development and customer relationships
3. **Head of Content Marketing**
   - Build educational content, blogs, tutorials

**Approach:**

- Learn from Kyle at Black Mountain's hiring strategy
- Use trial period with contracted work before equity offers
- Ensure good fit before commitment
- Timeline: After seed funding raised

**Discussed:** 01:08:31, 01:11:26

---

## 📋 Notes & References

### Key Dates

- **November 7, 2025:** Pilot program launch target
- **Year 1:** Charlie's equity vesting period

### Cost Estimates

- **Video Hosting:** $30-60/month (Supabase or AWS)
- **Stripe Fees:** 2.9% + $0.30 per transaction (pass to parents)

### Technical Stack Notes

- **Auth:** Supabase (with 2FA)
- **Storage:** AWS S3 + CloudFront or Supabase
- **Payments:** Stripe
- **Transcription:** Whisper API or AssemblyAI (TBD)
- **E-Signature:** DocuSign or HelloSign (TBD)

### Data Privacy Mapping (from notes.txt)

```
Identifiable → De-identified:
amber → xxyyzz
james → ab312034

De-identified → Identifiable:
xxyyzz → amber
ab312034 → james
```

### Dependencies Chain

1. **Foundation:** Data de-identification, 2FA, Stripe integration
2. **Core Features:** Session recording → Transcription → Sentiment analysis
3. **Analytics:** Health cards (depend on surveys + sentiment analysis)
4. **Polish:** UI/UX design (after functional completion)

---

## 🎯 Recommended Priority Order for Development

### Phase 1 - Foundation (Pre-Pilot MVP)

1. Two-factor authentication
2. Data de-identification system
3. Stripe integration (basic billing)
4. Settings pages completion
5. Calendar functionality review/completion

### Phase 2 - Core Features (Pilot Ready)

6. Session recording hosting
7. E-signature for documents
8. In-house communications
9. Notification system (basic)
10. Tutor CRM checklist

### Phase 3 - Advanced Analytics (Post-Pilot v1)

11. Session transcription
12. Sentiment analysis
13. Survey system
14. Parent session summaries
15. Micro health cards

### Phase 4 - Business Intelligence (Post-Pilot v2)

16. Admin CRM overview
17. Master health card
18. Package purchases
19. Refund system

### Phase 5 - Enhancement & Scale

20. Help system
21. UI/UX design polish
22. Advanced notification features (animations, etc.)

---

## 📞 Contact & Collaboration

**Development Lead:** Will Schlachtenhaufen  
**Product Lead:** Eli Kimche  
**Advisor:** Charlie (0.25% equity, institutional/enterprise focus)

**Next Steps:**

- Choose first task to tackle
- Set up weekly check-ins for pilot preparation
- Begin functional development → screenshot → design feedback loop
