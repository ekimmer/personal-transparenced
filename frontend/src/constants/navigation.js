export const publicRoutes = {
    'Home': {
        to: '/',
        label: 'Home'
    },
    'Solutions': {
        to: '#',
        label: 'Solutions',
        dropdown: {
            'Solo Tutors': {
                to: '/solutions/solo-tutors',
                label: 'Indie Tutors'
            },
            'Tutoring Companies': {
                to: '/solutions/tutoring-companies',
                label: 'Tutoring Companies'
            }
        }
    },
    'Product': {
        to: '#',
        label: 'Product',
        dropdown: {
            'Overview': {
                to: '/product/overview',
                label: 'Features'
            },
            'People': {
                to: '/product/people',
                label: 'People'
            },
            'Pricing': {
                to: '/product/pricing',
                label: 'Pricing'
            }
        }
    },
    'Resources': {
        to: '#',
        label: 'Resources',
        dropdown: {
            'Consultant Kit': {
                to: '/resources/tutoring-consultant-kit',
                label: 'Tutoring Consultant Kit'
            },
            'Templates': {
                to: '/resources/templates-scripts',
                label: 'Templates & Scripts'
            },
            'Case Studies': {
                to: '/resources/case-studies',
                label: 'Case Studies'
            },
            'Blog': {
                to: '/resources/blog',
                label: 'Blog & Guides'
            }
        }
    },
    'Company': {
        to: '#',
        label: 'Company',
        dropdown: {
            'About': {
                to: '/company/about',
                label: 'Our Story'
            },
            'Contact': {
                to: '/company/contact',
                label: 'Contact Us'
            }
        }
    },
    'Login': {
        to: '/login',
        label: 'Login'
    },
    'Signup': {
        to: '/signup',
        label: 'Get Started'
    },
}

export const footer = {

}

/**
 * Parent Sidebar Navigation
 * 
 * Navigation items support:
 * - to: Route path (string) - for navigation links
 * - label: Display text (string)
 * - icon: Icon filename from assets/layouticons (string, e.g., 'Dashboard.svg')
 * - onClick: Function handler (function) - for custom actions instead of navigation
 * 
 * Example with icon:
 * 'Dashboard': {
 *     to: '/parent/dashboard',
 *     label: 'Dashboard',
 *     icon: 'Dashboard.svg'  // File must exist in src/assets/layouticons/
 * }
 * 
 * Example with onClick (no route):
 * 'Custom Action': {
 *     label: 'Custom Action',
 *     icon: 'Action.svg',
 *     onClick: (e) => { console.log('Custom action triggered') }
 * }
 */
/**
 * Parent Sidebar Navigation
 * 
 * Navigation items support:
 * - to: Route path (string) - for navigation links
 * - label: Display text (string)
 * - icon: Icon filename from assets/layouticons (string, e.g., 'Dashboard.svg')
 * - onClick: Function handler (function) - for custom actions instead of navigation
 * 
 * Example with icon:
 * 'Dashboard': {
 *     to: '/parent/dashboard',
 *     label: 'Dashboard',
 *     icon: 'Dashboard.svg'  // File must exist in src/assets/layouticons/
 * }
 * 
 * Example with onClick (no route):
 * 'Custom Action': {
 *     label: 'Custom Action',
 *     icon: 'Action.svg',
 *     onClick: (e) => { console.log('Custom action triggered') }
 * }
 */
export const parent_sidebar = {
    'Dashboard': {
        to: '/parent/dashboard',
        label: 'Dashboard',
        icon: 'Home.svg'
    },
    'Students': {
        to: '/parent/students',
        label: 'My Students',
        icon: 'People.svg'
    },
    'Billings & Packages': {
        to: '/parent/billings',
        label: 'Billings & Packages',
        icon: 'Billings.svg'
    },
    'Resources': {
        to: '/parent/resources',
        label: 'Resources',
        icon: 'Documents.svg'
    },
    'Settings & Account': {
        to: '/parent/settings',
        label: 'Settings & Account',
        icon: 'Settings.svg'
    },
}

export const admin_sidebar = {
    'Dashboard': {
        to: '/admin/dashboard',
        label: 'Dashboard',
        icon: 'Home.svg'
    },
    'Calendar': {
        to: '/admin/calendar',
        label: 'Calendar',
        icon: 'Tasks.svg'
    },
    'Reports & Analytics': {
        to: '/admin/reports',
        label: 'Reports & Analytics',
        icon: 'Reports.svg'
    },
    'Billing': {
        to: '/admin/billing',
        label: 'Billing',
        icon: 'Billings.svg'
    },
    'People': {
        to: '/admin/people',
        label: 'People',
        icon: 'People.svg',
    },
    'Jobs': {
        to: '/admin/jobs',
        label: 'Jobs',
        icon: 'Jobs.svg'
    },
    'Communication': {
        to: '/admin/communication',
        label: 'Communication',
        icon: 'Communication.svg'
    },
    'Documents': {
        to: '/admin/documents',
        label: 'Documents',
        icon: 'Documents.svg'
    },
    'Settings': {
        to: '/admin/settings',
        label: 'Settings',
        icon: 'Settings.svg'
    }
}

export const devops_sidebar = {
    'DevOps Home': {
        to: '/devops/portal',
        label: 'DevOps Home',
        icon: 'Home.svg'
    },
    'Invites & Audit': {
        to: '/devops/portal',
        label: 'Invites & Audit',
        icon: 'People.svg'
    },
    'Experience Preview': {
        to: '/devops/experience',
        label: 'Experience Preview',
        icon: 'Tasks.svg'
    },
    'Visual Lab': {
        to: '/devops/visual-lab',
        label: 'Visual Lab',
        icon: 'Settings.svg'
    }
}

export const student_sidebar = {
    'Dashboard': {
        to: '/student/dashboard',
        label: 'Dashboard',
        icon: 'Home.svg'
    },
    'Jobs': {
        to: '/student/jobs',
        label: 'Jobs',
        icon: 'Jobs.svg'
    },
    'Calendar': {
        to: '/student/calendar',
        label: 'Calendar',
        icon: 'Tasks.svg'
    },
    'Reports & Progress': {
        to: '/student/reports',
        label: 'Reports & Progress',
        icon: 'Reports.svg'
    },
    'Settings': {
        to: '/student/settings',
        label: 'Settings',
        icon: 'Settings.svg'
    }
}

export const tutor_sidebar = {
    'Dashboard': {
        to: '/tutor/dashboard',
        label: 'Dashboard',
        icon: 'Home.svg'
    },
    'Calendar': {
        to: '/tutor/calendar',
        label: 'Calendar',
        icon: 'Tasks.svg'
    },
    'CRM': {
        to: '/tutor/crm',
        label: 'CRM',
        icon: 'People.svg'
    },
    'Resources & Handbooks': {
        to: '/tutor/resources',
        label: 'Resources & Handbooks',
        icon: 'Documents.svg'
    },
    'Reports': {
        to: '/tutor/reports',
        label: 'Reports',
        icon: 'Reports.svg'
    },
    'Settings': {
        to: '/tutor/settings',
        label: 'Settings',
        icon: 'Settings.svg'
    }
}