# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Running the Application
- **Development**: `npm start` - Runs server with nodemon and babel-node, auto-reloads on changes (1.5s delay)
- **Production Build**: `npm run build` - Transpiles src/ to dist/ using Babel
- **Production Run**: `npm run prod` - Runs the transpiled dist/server.js (use after building)
- **Build for Production**: `npm run build:dev` - Installs dev dependencies and builds

### Testing
- **Run Tests**: `npm test` - Executes Cypress end-to-end tests

### Code Quality
- **Linting**: ESLint configured with Airbnb style guide (see .eslintrc.json)
- Note: Console logging is allowed (`no-console: 0`), arrow functions must use block style

## Architecture Overview

### Technology Stack
- **Runtime**: Node.js 20.x with Babel transpilation
- **Framework**: Express.js with passport authentication
- **Database**: MongoDB with Mongoose ODM
- **AI/LangChain**: LangGraph with OpenAI integration and MongoDB checkpointing

### Authentication Architecture
The app uses a multi-strategy authentication system (src/services/passport.js):
- **JWT Strategy**: Token extracted from cookies (preferred) or Authorization header
- **Local Strategy**: Email + password authentication with extensive validation
- **Google OAuth**: Passwordless sign-in with refresh token management
- **SSO**: Code-based single sign-on for passwordless authentication

Authentication flow handles:
- Email verification requirements before granting access
- Password reset flows for new accounts
- Graceful handling of passwordless accounts (Google/SSO) attempting local auth
- Rate limiting on auth endpoints (5 requests per minute)

### Data Models & Relationships

#### User Model (src/models/user_model.js)
- Supports both local (email/password) and Google OAuth authentication
- Virtual relationships to `chats` and `projects`
- Subscription tiers: waitlist, beta0-3, level0-3, enterprise0-2, admin
- Pre-save hooks: password hashing (bcrypt) and unique username generation

#### Chat & Message Models (src/models/chat_model.js)
- **Message branching**: Messages support parent-child relationships and branch management for conversation trees
- Messages use nanoid() for IDs and track version history, edit history, and attachments
- Chats belong to Projects and Users with cascade deletion
- Active branch tracking allows exploring different conversation paths
- Indexes on conversationId, branchId, branchOrder, and parentMessageId for performance

#### Project Model (src/models/project_model.js)
- Projects organize multiple Chats for a User
- Cascade deletion: Deleting a project deletes all associated chats
- Unique constraint: Users cannot have duplicate project titles

### LangGraph Integration
- Graph definition: src/langgraph/graph.js - Simple state machine with LLM node
- Compiled graph: src/langgraph/compiledGraph.js
- Persistence: MongoDB-backed checkpointing via src/services/langgraph_persistence.js
- Chat endpoint: POST /api/langgraph/chats/:chatId/messages (uses LangGraph for AI responses)

### API Route Structure (src/router.js)
All routes prefixed with `/api`:
- **/user**: Profile management (GET/PUT, requires auth)
- **/signin, /signup**: Authentication (rate limited)
- **/sso/request, /sso/verify**: SSO authentication flow
- **/chats**: CRUD operations with preview endpoint, metadata updates
- **/chats/:chatId/messages/:messageId/edit**: Branch from message (creates new conversation path)
- **/langgraph/chats/:chatId/messages**: AI-powered messaging using LangGraph
- **/projects**: CRUD operations with nested chat retrieval
- **/search**: Global search across user's content
- **/token/refresh, /google/refresh**: Token refresh endpoints

### Environment Configuration
Required environment variables:
- `MONGODB_URI`: MongoDB connection string (default: mongodb://localhost/brama_db)
- `PORT`: Server port (default: 9090)
- `AUTH_SECRET`: JWT signing secret
- `CLIENT_URL`: Frontend URL for CORS (default: http://localhost:5173)
- `OPENAI_KEY`: OpenAI API key for LangGraph
- `OPENAI_MODEL`: OpenAI model name (default: gpt-5-nano)

### Deployment
- Heroku/Render.com compatible (Procfile included)
- CORS configured for bramaai.com and www.bramaai.com in production
- Secure cookies with proxy trust enabled
- Build command: `npm install && npm run build`
- Run command: `npm run prod`

### Key Architectural Patterns
- Controllers handle business logic, models define schemas and relationships
- Cascade deletion implemented via Mongoose middleware (pre/post hooks)
- Rate limiting on sensitive endpoints (authentication)
- Cookie-based JWT authentication with refresh token rotation
- Message branching enables non-linear conversation exploration
