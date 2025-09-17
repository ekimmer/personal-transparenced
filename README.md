# TransparencED - Tutor Insight Engine

A comprehensive tutoring platform built with React, Vite, and Supabase that provides transparency, efficiency, and insights for tutors, students, parents, and administrators.

## 🚀 Features

### Core Functionality

- **Multi-role Authentication** - Admin, Tutor, Parent, and Student roles with role-based access control
- **Resource Management** - Upload and manage training materials, handbooks, and guides
- **Contract Management** - Digital contract signing and completion tracking
- **CRM System** - Dual pipelines for managing students and tutors
- **Session Tracking** - Comprehensive session scheduling and progress monitoring
- **Notes System** - Advanced note-taking with filters and export capabilities
- **Communication Platform** - Built-in messaging and email system
- **Email Templates** - Pre-built templates with success rate tracking
- **TransparencED Guide** - Interactive video guides and step-by-step modules

### Advanced Features

- **Admin Access Control** - Granular permission management
- **Progress Analytics** - Detailed reporting and insights
- **Recurring Sessions** - Automated session scheduling
- **Health Tracking** - Monitor session health and student engagement
- **Audit Logging** - Complete activity tracking for compliance

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, TailwindCSS
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Styling**: TailwindCSS with custom components

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Resources.jsx    # Resource management system
│   ├── ContractCompletion.jsx
│   ├── CRM.jsx         # Customer relationship management
│   ├── SessionTracking.jsx
│   ├── NotesSystem.jsx
│   ├── CommunicationPlatform.jsx
│   ├── EmailGuide.jsx
│   ├── TransparencEDGuide.jsx
│   └── AdminAccessControl.jsx
├── contexts/           # React Context providers
│   ├── AuthContext.jsx
│   └── UserContext.jsx
├── pages/             # Page components
│   ├── admin/         # Admin-specific pages
│   ├── tutor/         # Tutor-specific pages
│   ├── parent/        # Parent-specific pages
│   ├── student/       # Student-specific pages
│   └── public/        # Public pages (login, signup)
├── layouts/           # Layout components
├── routes/            # Routing configuration
├── services/          # API and database services
│   └── database.js    # Supabase integration
├── database/          # Database schema and migrations
│   └── schema.sql     # Complete database schema
├── hooks/             # Custom React hooks
├── constants/         # Application constants
└── data/             # Mock data and fixtures
```

## 🗄️ Database Schema

The application uses a comprehensive PostgreSQL schema with the following main entities:

- **profiles** - User accounts and role management
- **resources** - Training materials and handbooks
- **contracts** - Legal agreements and signatures
- **students/tutors** - CRM entities
- **sessions/jobs** - Tutoring session management
- **notes** - Documentation and communication
- **messages** - Platform messaging system
- **email_templates** - Communication templates
- **guide_modules/steps** - Interactive learning content

See `src/database/schema.sql` for the complete schema with relationships, indexes, and RLS policies.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd tutor-insight-engine
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up Supabase**

   - Create a new Supabase project
   - Run the schema from `src/database/schema.sql`
   - Get your project URL and anon key

4. **Configure environment variables**
   Create a `.env.local` file:

   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_PROD_SUPABASE_URL=your_prod_supabase_url
   VITE_PROD_SUPABASE_ANON_KEY=your_prod_supabase_anon_key
   VITE_APP_URL=http://localhost:5173
   ```

5. **Start the development server**

   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## 👥 User Roles & Permissions

### Admin

- Full system access
- User management and role assignment
- Resource upload and management
- System configuration
- Analytics and reporting

### Tutor

- Student management
- Session scheduling and tracking
- Resource access and completion
- Communication with students/parents
- Progress reporting

### Parent

- Student progress monitoring
- Communication with tutors
- Billing and package management
- Resource access

### Student

- Session calendar
- Progress tracking
- Communication with tutors
- Resource access

## 🔧 Key Components

### Resources System

- Admin can upload training materials
- Tutors can view and complete resources
- Completion tracking and progress monitoring
- Video guides with step-by-step instructions

### CRM Pipelines

- **Student Pipeline**: New → Contacted → Scheduled → Active → Inactive
- **Tutor Pipeline**: New → Interviewed → Approved → Active → Inactive
- Progress tracking and status management

### Session Management

- Recurring session scheduling
- Progress tracking and analytics
- Health monitoring (Stable/Volatile/At-Risk)
- Automated reminders and notifications

### Communication Platform

- Built-in messaging system
- Email templates with success tracking
- Notification management
- Platform-based communication (no external email required)

### Notes System

- Advanced filtering and search
- Export capabilities (CSV)
- Tag-based organization
- Role-based access control

## 📊 Analytics & Reporting

The platform provides comprehensive analytics including:

- Session completion rates
- Student progress tracking
- Tutor performance metrics
- Communication success rates
- Resource completion statistics
- Health monitoring dashboards

## 🔒 Security Features

- Row Level Security (RLS) policies
- Role-based access control
- Audit logging for all actions
- Secure contract signing
- Data encryption and protection

## 🚀 Deployment

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Custom Domain

- Configure your Squarespace domain to point to Vercel
- Update environment variables for production URLs

## 🧪 Testing

```bash
# Run linting
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📝 TODO / Future Features

### Post-MVP Features

- **Growth Playbook** - Checklists and scaling guides
- **Gamification** - Badges, points, leaderboards, and rewards
- **Advanced Analytics** - Machine learning insights
- **Mobile App** - React Native mobile application
- **Video Integration** - Built-in video calling
- **Payment Processing** - Integrated billing system

### Database Integration

- [ ] Implement all Supabase queries
- [ ] Add proper error handling
- [ ] Set up real-time subscriptions
- [ ] Implement file upload to Supabase Storage
- [ ] Add database migrations

### Performance Optimizations

- [ ] Implement lazy loading
- [ ] Add caching strategies
- [ ] Optimize bundle size
- [ ] Add service worker for offline support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:

- Create an issue in the GitHub repository
- Contact the development team
- Check the documentation in `/docs`

## 🙏 Acknowledgments

- Built with React and Vite
- Powered by Supabase
- Styled with TailwindCSS
- Icons by Lucide React

---

**Note**: This application is currently in development. Some features may not be fully implemented and are marked with TODO comments for future development.
