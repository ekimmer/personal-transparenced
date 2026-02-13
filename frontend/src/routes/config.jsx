import { lazy } from 'react';
import { createRoleChain, createPermissionChain } from './middleware.jsx';

// Route metadata and configuration
export const ROUTE_CONFIG = {
  public: {
    home: {
      path: '/',
      name: 'Home',
      component: lazy(() => import('../components/HomeRedirect.jsx')),
      meta: {
        title: 'TransparencEd',
        description: 'Transparent education platform',
        requiresAuth: false
      }
    },
    landing: {
      path: '/landing',
      name: 'Landing',
      component: lazy(() => import('../pages/public/PublicLanding.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Welcome to TransparencEd',
        description: 'Transparent education platform',
        requiresAuth: false
      }
    },
    login: {
      path: '/login',
      name: 'Login',
      component: lazy(() => import('../pages/public/utility/Login.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Login - TransparencEd',
        description: 'Sign in to your account',
        requiresAuth: false
      }
    },
    signup: {
      path: '/signup',
      name: 'Signup',
      // component: lazy(() => import('../pages/public/utility/Signup.jsx')),
      component: lazy(() => import('../pages/public/utility/GetStarted.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Sign Up - TransparencEd',
        description: 'Create your account',
        requiresAuth: false
      }
    },
    forgotPassword: {
      path: '/forgot-password',
      name: 'Forgot Password',
      component: lazy(() => import('../pages/public/utility/ResetPassword.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Reset Password - TransparencEd',
        description: 'Reset your password',
        requiresAuth: false
      }
    },
    confirmEmail: {
      path: '/confirm-email',
      name: 'Confirm Email',
      component: lazy(() => import('../pages/public/utility/ConfirmEmail.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Confirm Email - TransparencEd',
        description: 'Confirm your email address',
        requiresAuth: false
      }
    },
    verify: {
      path: '/verify',
      name: 'Verify Email',
      component: lazy(() => import('../pages/public/utility/VerifyEmail.jsx')),
      meta: {
        title: 'Verify Email - TransparencEd',
        description: 'Verify your email from the link we sent',
        requiresAuth: false
      }
    },
    setup2FA: {
      path: '/setup-2fa',
      name: 'Setup Two-Factor Authentication',
      component: lazy(() => import('../pages/public/utility/Setup2FA.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Setup 2FA - TransparencEd',
        description: 'Set up two-factor authentication for your account',
        requiresAuth: true
      }
    },
    inviteAcceptParent: {
      path: '/invite/accept/parent/:token',
      name: 'Accept Parent Invite',
      component: lazy(() => import('../pages/public/utility/InviteAcceptParent.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Set Up Your Parent Account - TransparencEd',
        description: 'Complete your parent profile',
        requiresAuth: false
      }
    },
    inviteAcceptTutor: {
      path: '/invite/accept/tutor/:token',
      name: 'Accept Tutor Invite',
      component: lazy(() => import('../pages/public/utility/InviteAcceptTutor.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Set Up Your Tutor Account - TransparencEd',
        description: 'Complete your tutor profile',
        requiresAuth: false
      }
    },
    inviteAcceptDevops: {
      path: '/invite/accept/devops/:token',
      name: 'Accept DevOps Invite',
      component: lazy(() => import('../pages/public/utility/InviteAcceptDevOps.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Accept DevOps Invite - TransparencEd',
        description: 'Claim DevOps access',
        requiresAuth: false
      }
    },
    permissionDenied: {
      path: '/permission-denied',
      name: 'Permission Denied',
      component: lazy(() => import('../pages/templates/PermissionDenied.jsx')),
      meta: {
        title: 'Access Denied - TransparencEd',
        description: 'You do not have permission to access this page',
        requiresAuth: false
      }
    },
    test: {
      path: '/test',
      name: 'Test',
      component: lazy(() => import('../pages/TestPage.jsx')),
      meta: {
        title: 'Test - TransparencEd',
        description: 'Simple test page',
        requiresAuth: false
      }
    },
    testSignIn: {
      path: '/test/signin',
      name: 'Test Sign In',
      component: lazy(() => import('../pages/test/TestSignIn.jsx')),
      meta: {
        title: 'Test Sign In - TransparencEd',
        description: 'Minimal sign-in for auth testing',
        requiresAuth: false
      }
    },
    testSignUp: {
      path: '/test/signup',
      name: 'Test Sign Up',
      component: lazy(() => import('../pages/test/TestSignUp.jsx')),
      meta: {
        title: 'Test Sign Up - TransparencEd',
        description: 'Minimal sign-up for auth testing',
        requiresAuth: false
      }
    },
    testCompleteProfile: {
      path: '/test/complete-profile',
      name: 'Complete Profile',
      component: lazy(() => import('../pages/test/TestCompleteProfile.jsx')),
      meta: {
        title: 'Complete your profile - TransparencEd',
        description: 'Set up your profile after first sign-in',
        requiresAuth: false
      }
    },
    // Solutions
    forSoloTutors: {
      path: '/solutions/solo-tutors',
      name: 'For Solo Tutors',
      component: lazy(() => import('../pages/public/solutions/ForSoloTutors.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'For Solo Tutors - TransparencEd',
        description: 'Build trust and scale your tutoring practice',
        requiresAuth: false
      }
    },
    forTutoringCompanies: {
      path: '/solutions/tutoring-companies',
      name: 'For Tutoring Companies',
      component: lazy(() => import('../pages/public/solutions/ForTutoringCompanies.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'For Tutoring Companies - TransparencEd',
        description: 'Scale your business with complete visibility',
        requiresAuth: false
      }
    },
    // Product
    productOverview: {
      path: '/product/overview',
      name: 'Product Overview',
      component: lazy(() => import('../pages/public/product/Overview.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Product Overview - TransparencEd',
        description: 'The complete tutoring operating system',
        requiresAuth: false
      }
    },
    productSessions: {
      path: '/product/sessions',
      name: 'Sessions',
      component: lazy(() => import('../pages/public/product/Sessions.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Sessions - TransparencEd',
        description: 'Session recording, summaries, and continuity',
        requiresAuth: false
      }
    },
    productHealth: {
      path: '/product/health',
      name: 'Health',
      component: lazy(() => import('../pages/public/product/Health.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Student Health - TransparencEd',
        description: 'HealthCards, alerts, and risk assessment',
        requiresAuth: false
      }
    },
    productPeople: {
      path: '/product/people',
      name: 'People',
      component: lazy(() => import('../pages/public/product/People.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'People - TransparencEd',
        description: 'Tailored views for everyone',
        requiresAuth: false
      }
    },
    productPricing: {
      path: '/product/pricing',
      name: 'Pricing',
      component: lazy(() => import('../pages/public/product/Pricing.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Pricing - TransparencEd',
        description: 'Simple, transparent pricing',
        requiresAuth: false
      }
    },
    // Resources
    tutoringConsultantKit: {
      path: '/resources/tutoring-consultant-kit',
      name: 'Tutoring Consultant Kit',
      component: lazy(() => import('../pages/public/resources/TutoringConsultantKit.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Tutoring Consultant Kit - TransparencEd',
        description: 'Free guide to building a tutoring business',
        requiresAuth: false
      }
    },
    templatesScripts: {
      path: '/resources/templates-scripts',
      name: 'Templates & Scripts',
      component: lazy(() => import('../pages/public/resources/TemplatesScripts.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Templates & Scripts - TransparencEd',
        description: 'Ready-to-use templates and scripts',
        requiresAuth: false
      }
    },
    caseStudies: {
      path: '/resources/case-studies',
      name: 'Case Studies',
      component: lazy(() => import('../pages/public/resources/CaseStudies.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Case Studies - TransparencEd',
        description: 'Success stories from our customers',
        requiresAuth: false
      }
    },
    blog: {
      path: '/resources/blog',
      name: 'Blog',
      component: lazy(() => import('../pages/public/resources/Blog.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Blog & Guides - TransparencEd',
        description: 'Insights and strategies for tutoring businesses',
        requiresAuth: false
      }
    },
    // Partners
    affiliates: {
      path: '/partners/affiliates',
      name: 'Affiliates',
      component: lazy(() => import('../pages/public/partners/Affiliates.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Affiliate Program - TransparencEd',
        description: 'Earn 25% recurring commission',
        requiresAuth: false
      }
    },
    // Company
    about: {
      path: '/company/about',
      name: 'About',
      component: lazy(() => import('../pages/public/company/About.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'About Us - TransparencEd',
        description: 'Our mission and story',
        requiresAuth: false
      }
    },
    securityPrivacy: {
      path: '/company/security-privacy',
      name: 'Security & Privacy',
      component: lazy(() => import('../pages/public/company/SecurityPrivacy.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Security & Privacy - TransparencEd',
        description: 'FERPA-compliant and secure',
        requiresAuth: false
      }
    },
    contact: {
      path: '/company/contact',
      name: 'Contact',
      component: lazy(() => import('../pages/public/company/Contact.jsx')),
      layout: lazy(() => import('../layouts/PublicLayout.jsx')),
      meta: {
        title: 'Contact Us - TransparencEd',
        description: 'Get in touch with us',
        requiresAuth: false
      }
    }
  },

  // Admin routes
  admin: {
    dashboard: {
      path: '/admin/dashboard',
      name: 'Admin Dashboard',
      component: lazy(() => import('../pages/admin/AdminDashboard.jsx')),
      layout: lazy(() => import('../layouts/AdminLayout.jsx')),
      middleware: createRoleChain(['admin']),
      meta: {
        title: 'Admin Dashboard',
        description: 'Administrative dashboard',
        requiresAuth: true,
        permissions: ['admin:read']
      }
    },
    calendar: {
      path: '/admin/calendar',
      name: 'Calendar',
      component: lazy(() => import('../pages/admin/AdminCalendar.jsx')),
      layout: lazy(() => import('../layouts/AdminLayout.jsx')),
      middleware: createRoleChain(['admin']),
      meta: {
        title: 'Calendar',
        description: 'View and manage calendar events',
        requiresAuth: true,
        permissions: ['admin:calendar:read']
      }
    },
    reports: {
      path: '/admin/reports',
      name: 'Reports & Analytics',
      component: lazy(() => import('../pages/admin/AdminReports.jsx')),
      layout: lazy(() => import('../layouts/AdminLayout.jsx')),
      middleware: createRoleChain(['admin']),
      meta: {
        title: 'Reports & Analytics',
        description: 'View system reports and analytics',
        requiresAuth: true,
        permissions: ['admin:reports:read']
      }
    },
    billing: {
      path: '/admin/billing',
      name: 'Billing',
      component: lazy(() => import('../pages/admin/AdminBilling.jsx')),
      layout: lazy(() => import('../layouts/AdminLayout.jsx')),
      middleware: createRoleChain(['admin']),
      meta: {
        title: 'Billing',
        description: 'Manage billing and payments',
        requiresAuth: true,
        permissions: ['admin:billing:read', 'admin:billing:write']
      }
    },
    people: {
      path: '/admin/people',
      name: 'People',
      component: lazy(() => import('../pages/admin/AdminPeople.jsx')),
      layout: lazy(() => import('../layouts/AdminLayout.jsx')),
      middleware: createRoleChain(['admin']),
      meta: {
        title: 'People',
        description: 'Manage people and contacts',
        requiresAuth: true,
        permissions: ['admin:people:read', 'admin:people:write']
      }
    },
    jobs: {
      path: '/admin/jobs',
      name: 'Jobs',
      component: lazy(() => import('../pages/admin/AdminJobs.jsx')),
      layout: lazy(() => import('../layouts/AdminLayout.jsx')),
      middleware: createRoleChain(['admin']),
      meta: {
        title: 'Jobs',
        description: 'Manage jobs and assignments',
        requiresAuth: true,
        permissions: ['admin:jobs:read', 'admin:jobs:write']
      }
    },
    communication: {
      path: '/admin/communication',
      name: 'Communication',
      component: lazy(() => import('../pages/admin/AdminCommunication.jsx')),
      layout: lazy(() => import('../layouts/AdminLayout.jsx')),
      middleware: createRoleChain(['admin']),
      meta: {
        title: 'Communication',
        description: 'Manage communications',
        requiresAuth: true,
        permissions: ['admin:communication:read', 'admin:communication:write']
      }
    },
    documents: {
      path: '/admin/documents',
      name: 'Documents',
      component: lazy(() => import('../pages/admin/AdminDocuments.jsx')),
      layout: lazy(() => import('../layouts/AdminLayout.jsx')),
      middleware: createRoleChain(['admin']),
      meta: {
        title: 'Documents',
        description: 'Manage documents',
        requiresAuth: true,
        permissions: ['admin:documents:read', 'admin:documents:write']
      }
    },
    settings: {
      path: '/admin/settings',
      name: 'Settings',
      component: lazy(() => import('../pages/admin/AdminSettings.jsx')),
      layout: lazy(() => import('../layouts/AdminLayout.jsx')),
      middleware: createRoleChain(['admin']),
      meta: {
        title: 'Settings',
        description: 'Administrative settings',
        requiresAuth: true,
        permissions: ['admin:settings:read', 'admin:settings:write']
      }
    }
  },

  // DevOps routes
  devops: {
    portal: {
      path: '/devops/portal',
      name: 'DevOps Portal',
      component: lazy(() => import('../pages/admin/DevOpsPortal.jsx')),
      layout: lazy(() => import('../layouts/DevOpsLayout.jsx')),
      middleware: createRoleChain(['devops']),
      meta: {
        title: 'DevOps Portal',
        description: 'Invite and manage DevOps team members',
        requiresAuth: true
      }
    },
    experience: {
      path: '/devops/experience',
      name: 'Experience Preview',
      component: lazy(() => import('../pages/devops/DevOpsExperience.jsx')),
      layout: lazy(() => import('../layouts/DevOpsLayout.jsx')),
      middleware: createRoleChain(['devops']),
      meta: {
        title: 'Experience Preview',
        description: 'Temporarily preview role-specific user flows',
        requiresAuth: true
      }
    },
    visualLab: {
      path: '/devops/visual-lab',
      name: 'Visual Lab',
      component: lazy(() => import('../pages/devops/DevOpsVisualLab.jsx')),
      layout: lazy(() => import('../layouts/DevOpsLayout.jsx')),
      middleware: createRoleChain(['devops']),
      meta: {
        title: 'Visual Lab',
        description: 'DevOps local visual control center',
        requiresAuth: true
      }
    },
  },

  // Parent routes
  parent: {
    dashboard: {
      path: '/parent/dashboard',
      name: 'Parent Dashboard',
      component: lazy(() => import('../pages/parent/ParentDashboard.jsx')),
      layout: lazy(() => import('../layouts/ParentLayout.jsx')),
      middleware: createRoleChain(['parent']),
      meta: {
        title: 'Parent Dashboard',
        description: 'Parent dashboard and overview',
        requiresAuth: true,
        permissions: ['parent:read']
      }
    },
    students: {
      path: '/parent/students',
      name: 'My Students',
      component: lazy(() => import('../pages/parent/Students.jsx')),
      layout: lazy(() => import('../layouts/ParentLayout.jsx')),
      middleware: createRoleChain(['parent']),
      meta: {
        title: 'My Students',
        description: 'Manage your students',
        requiresAuth: true,
        permissions: ['parent:students:read']
      }
    },
    billings: {
      path: '/parent/billings',
      name: 'Billings & Packages',
      component: lazy(() => import('../pages/parent/Billings.jsx')),
      layout: lazy(() => import('../layouts/ParentLayout.jsx')),
      middleware: createRoleChain(['parent']),
      meta: {
        title: 'Billings & Packages',
        description: 'Manage billing and packages',
        requiresAuth: true,
        permissions: ['parent:billing:read']
      }
    },
    resources: {
      path: '/parent/resources',
      name: 'Resources',
      component: lazy(() => import('../pages/parent/Resources.jsx')),
      layout: lazy(() => import('../layouts/ParentLayout.jsx')),
      middleware: createRoleChain(['parent']),
      meta: {
        title: 'Resources',
        description: 'Educational resources',
        requiresAuth: true,
        permissions: ['parent:resources:read']
      }
    },
    settings: {
      path: '/parent/settings',
      name: 'Settings & Account',
      component: lazy(() => import('../pages/parent/ParentSettings.jsx')),
      layout: lazy(() => import('../layouts/ParentLayout.jsx')),
      middleware: createRoleChain(['parent']),
      meta: {
        title: 'Settings & Account',
        description: 'Account settings and preferences',
        requiresAuth: true,
        permissions: ['parent:settings:read', 'parent:settings:write']
      }
    }
  },

  // Student routes
  student: {
    dashboard: {
      path: '/student/dashboard',
      name: 'Student Dashboard',
      component: lazy(() => import('../pages/student/StudentDashboard.jsx')),
      layout: lazy(() => import('../layouts/StudentLayout.jsx')),
      middleware: createRoleChain(['student']),
      meta: {
        title: 'Student Dashboard',
        description: 'Student dashboard and overview',
        requiresAuth: true,
        permissions: ['student:read']
      }
    },
    jobs: {
      path: '/student/jobs',
      name: 'Jobs',
      component: lazy(() => import('../pages/student/StudentJobs.jsx')),
      layout: lazy(() => import('../layouts/StudentLayout.jsx')),
      middleware: createRoleChain(['student']),
      meta: {
        title: 'Jobs',
        description: 'View and manage your jobs',
        requiresAuth: true,
        permissions: ['student:jobs:read']
      }
    },
    calendar: {
      path: '/student/calendar',
      name: 'Calendar',
      component: lazy(() => import('../pages/student/StudentCalendar.jsx')),
      layout: lazy(() => import('../layouts/StudentLayout.jsx')),
      middleware: createRoleChain(['student']),
      meta: {
        title: 'Calendar',
        description: 'View your schedule and sessions',
        requiresAuth: true,
        permissions: ['student:calendar:read']
      }
    },
    reports: {
      path: '/student/reports',
      name: 'Reports & Progress',
      component: lazy(() => import('../pages/student/StudentReports.jsx')),
      layout: lazy(() => import('../layouts/StudentLayout.jsx')),
      middleware: createRoleChain(['student']),
      meta: {
        title: 'Reports & Progress',
        description: 'View your progress reports',
        requiresAuth: true,
        permissions: ['student:reports:read']
      }
    },
    settings: {
      path: '/student/settings',
      name: 'Settings',
      component: lazy(() => import('../pages/student/StudentSettings.jsx')),
      layout: lazy(() => import('../layouts/StudentLayout.jsx')),
      middleware: createRoleChain(['student']),
      meta: {
        title: 'Settings',
        description: 'Account settings and preferences',
        requiresAuth: true,
        permissions: ['student:settings:read', 'student:settings:write']
      }
    }
  },

  // Tutor routes
  tutor: {
    dashboard: {
      path: '/tutor/dashboard',
      name: 'Tutor Dashboard',
      component: lazy(() => import('../pages/tutor/TutorDashboard.jsx')),
      layout: lazy(() => import('../layouts/TutorLayout.jsx')),
      middleware: createRoleChain(['tutor']),
      meta: {
        title: 'Tutor Dashboard',
        description: 'Tutor dashboard and overview',
        requiresAuth: true,
        permissions: ['tutor:read']
      }
    },
    calendar: {
      path: '/tutor/calendar',
      name: 'Calendar',
      component: lazy(() => import('../pages/tutor/TutorCalendar.jsx')),
      layout: lazy(() => import('../layouts/TutorLayout.jsx')),
      middleware: createRoleChain(['tutor']),
      meta: {
        title: 'Calendar',
        description: 'View and manage your calendar',
        requiresAuth: true,
        permissions: ['tutor:calendar:read']
      }
    },
    crm: {
      path: '/tutor/crm',
      name: 'CRM',
      component: lazy(() => import('../pages/tutor/TutorCRM.jsx')),
      layout: lazy(() => import('../layouts/TutorLayout.jsx')),
      middleware: createRoleChain(['tutor']),
      meta: {
        title: 'CRM',
        description: 'View and manage your tutoring CRM',
        requiresAuth: true,
        permissions: ['tutor:jobs:read']
      }
    },
    resources: {
      path: '/tutor/resources',
      name: 'Resources & Handbooks',
      component: lazy(() => import('../pages/tutor/TutorResources.jsx')),
      layout: lazy(() => import('../layouts/TutorLayout.jsx')),
      middleware: createRoleChain(['tutor']),
      meta: {
        title: 'Resources & Handbooks',
        description: 'Tutoring resources and handbooks',
        requiresAuth: true,
        permissions: ['tutor:resources:read']
      }
    },
    reports: {
      path: '/tutor/reports',
      name: 'Reports',
      component: lazy(() => import('../pages/tutor/TutorReports.jsx')),
      layout: lazy(() => import('../layouts/TutorLayout.jsx')),
      middleware: createRoleChain(['tutor']),
      meta: {
        title: 'Reports',
        description: 'View your tutoring reports',
        requiresAuth: true,
        permissions: ['tutor:reports:read']
      }
    },
    settings: {
      path: '/tutor/settings',
      name: 'Settings',
      component: lazy(() => import('../pages/tutor/TutorSettings.jsx')),
      layout: lazy(() => import('../layouts/TutorLayout.jsx')),
      middleware: createRoleChain(['tutor']),
      meta: {
        title: 'Settings',
        description: 'Account settings and preferences',
        requiresAuth: true,
        permissions: ['tutor:settings:read', 'tutor:settings:write']
      }
    }
  }
};

// Helper functions
export const getRouteByPath = (path) => {
  for (const roleRoutes of Object.values(ROUTE_CONFIG)) {
    for (const route of Object.values(roleRoutes)) {
      if (route.path === path) {
        return route;
      }
    }
  }
  return null;
};

export const getRoutesByRole = (role) => {
  return ROUTE_CONFIG[role] || {};
};

export const getAllRoutes = () => {
  const allRoutes = [];
  for (const roleRoutes of Object.values(ROUTE_CONFIG)) {
    allRoutes.push(...Object.values(roleRoutes));
  }
  return allRoutes;
};

export const getRoutePermissions = (path) => {
  const route = getRouteByPath(path);
  return route?.meta?.permissions || [];
};

export const isRouteAccessible = (path, userRole, userPermissions = []) => {
  const route = getRouteByPath(path);
  if (!route) return false;

  if (!route.meta.requiresAuth) return true;

  if (route.middleware) {
    // Check if user has required role
    const allowedRoles = route.middleware.options?.allowedRoles;
    if (allowedRoles && !allowedRoles.includes(userRole)) {
      return false;
    }
  }

  // Check permissions
  const requiredPermissions = route.meta.permissions || [];
  if (requiredPermissions.length > 0) {
    return requiredPermissions.every(permission =>
      userPermissions.includes(permission)
    );
  }

  return true;
}; 