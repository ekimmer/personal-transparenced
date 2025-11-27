# Modular Express API
Cameron Keith

A generic, reusable Express.js API boilerplate with comprehensive authentication, user management, and infrastructure utilities. Perfect for kickstarting SaaS applications.

## Features

### Core Modules

- **Authentication Module**
  - Email/password authentication with bcrypt hashing
  - Google OAuth 2.0 integration
  - SSO (passwordless) authentication via email codes
  - JWT access and refresh tokens with HttpOnly cookies
  - Password reset and email verification flows
  - Rate limiting on auth endpoints

- **Users Module**
  - User profile CRUD operations
  - Email verification and change flows
  - Configurable subscription/plan system
  - Auto-generated unique usernames

### Infrastructure

- **Server Factory** - Configurable Express app with CORS, logging, cookies, body parsing
- **Database Connection** - MongoDB/Mongoose with async connection handling
- **Rate Limiting** - Configurable middleware for endpoint protection
- **Email Service** - Pluggable email provider interface (SendGrid included)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `env.example` to `.env` and configure:

```bash
cp env.example .env
```

Required variables:
- `AUTH_SECRET` - JWT signing secret
- `MONGODB_URI` - MongoDB connection string
- `SENDGRID_API_KEY` - SendGrid API key (for emails)

### 3. Start Development Server

```bash
npm start
```

### 4. Run in Production

```bash
npm run build
npm run prod
```

## Usage

### Basic Setup

```javascript
import {
  createApp,
  connectDatabase,
  config,
  auth,
  users,
} from './src/index.js';

// Create Express app
const app = createApp({
  cors: { origins: ['http://localhost:3000'] },
  logging: 'dev',
});

// Connect to database
await connectDatabase(config.database.uri);

// Configure auth strategies
auth.configurePassport({ UserModel: users.UserModel });

// Mount routes
app.use('/api', auth.createRoutes({ UserModel: users.UserModel }));
app.use('/api', users.createRoutes());

app.listen(3000);
```

### Using Individual Modules

#### Authentication

```javascript
import { auth } from './src/index.js';

// Generate tokens
const accessToken = auth.generateAccessToken(user, rememberMe);
const refreshToken = auth.generateRefreshToken(user, rememberMe);

// Verify tokens
const decoded = auth.verifyToken(token);

// Protect routes
app.get('/protected', auth.requireAuth, (req, res) => {
  res.json({ user: req.user });
});
```

#### Users

```javascript
import { users } from './src/index.js';

// Use the built-in User model
const user = await users.UserModel.findOne({ email: 'user@example.com' });

// Create custom routes
const userRouter = users.createRoutes({ UserModel: users.UserModel });
app.use('/api', userRouter);
```

#### Email Service

```javascript
import { getEmailProvider } from './src/index.js';

const email = getEmailProvider();

await email.sendPasswordReset({
  to: 'user@example.com',
  userName: 'John',
  resetLink: 'https://app.example.com/reset?token=...',
});
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/signup` | Create account (email/password or Google OAuth) |
| POST | `/api/signin` | Sign in (email/password or Google OAuth) |
| POST | `/api/signout` | Sign out (clear cookies) |
| POST | `/api/sso/request` | Request SSO code via email |
| POST | `/api/sso/verify` | Verify SSO code and sign in |
| POST | `/api/requestPasswordReset` | Request password reset email |
| POST | `/api/resetPassword` | Reset password with token |
| POST | `/api/token/refresh` | Refresh JWT access token |
| POST | `/api/google/refresh` | Refresh Google OAuth token |
| POST | `/api/joinWaitlist` | Join waitlist (passwordless) |

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/user` | Get current user profile (auth required) |
| PUT | `/api/user` | Update current user profile (auth required) |
| POST | `/api/requestVerifyEmail` | Request email verification |
| POST | `/api/verifyEmail` | Verify email with token |
| POST | `/api/requestEmailChange` | Request email change |
| POST | `/api/confirmEmailChange` | Confirm email change with token |

## Project Structure

```
src/
├── modules/
│   ├── auth/                 # Authentication module
│   │   ├── controllers/      # Signin, signup, SSO, password controllers
│   │   ├── services/         # Token generation and validation
│   │   ├── strategies/       # Passport strategies (local, JWT)
│   │   ├── routes.js         # Auth routes
│   │   └── index.js          # Module exports
│   └── users/                # Users module
│       ├── controllers/      # Profile, email controllers
│       ├── models/           # User model
│       ├── routes.js         # User routes
│       └── index.js          # Module exports
├── infrastructure/
│   ├── server/               # Express app factory
│   ├── database/             # MongoDB connection
│   └── middleware/           # Rate limiting, etc.
├── shared/
│   ├── config/               # Centralized configuration
│   └── services/
│       └── email/            # Email provider interface
├── index.js                  # Main exports
└── server.js                 # Example server
```

## Configuration

All configuration is managed through environment variables. See `env.example` for a complete list.

### Key Configuration Options

```javascript
import { config } from './src/index.js';

config.app.name          // APP_NAME
config.app.clientUrl     // CLIENT_URL
config.auth.secret       // AUTH_SECRET
config.database.uri      // MONGODB_URI
config.cors.origins      // CORS_ORIGINS (comma-separated)
config.email.provider    // EMAIL_PROVIDER
```

## Extending

### Custom Email Provider

```javascript
import { EmailProvider, setEmailProvider } from './src/index.js';

class CustomEmailProvider extends EmailProvider {
  async send(options) {
    // Your implementation
  }
  
  async sendTemplate(options) {
    // Your implementation
  }
}

setEmailProvider(new CustomEmailProvider());
```

### Custom User Fields

Extend the User model:

```javascript
import { UserModel } from './src/index.js';

// Add virtual fields or methods
UserModel.schema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});
```

## Testing

Run Cypress E2E tests:

```bash
npm test
```

## Deployment

### Heroku/Render

The included `Procfile` configures deployment:

```
web: npm run prod
```

Build command: `npm install && npm run build`
Run command: `npm run prod`
