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
                label: 'For Solo Tutors'
            },
            'Tutoring Companies': {
                to: '/solutions/tutoring-companies',
                label: 'For Tutoring Companies'
            }
        }
    },
    'Product': {
        to: '#',
        label: 'Product',
        dropdown: {
            'Overview': {
                to: '/product/overview',
                label: 'Overview'
            },
            'Sessions': {
                to: '/product/sessions',
                label: 'Sessions'
            },
            'Health': {
                to: '/product/health',
                label: 'Health'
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
    'Partners': {
        to: '#',
        label: 'Partners',
        dropdown: {
            'Affiliates': {
                to: '/partners/affiliates',
                label: 'Affiliates & Referrals'
            }
        }
    },
    'Company': {
        to: '#',
        label: 'Company',
        dropdown: {
            'About': {
                to: '/comopany/about',
                label: 'About'
            },
            'Security': {
                to: '/comopany/security-privacy',
                label: 'Security & Privacy'
            },
            'Contact': {
                to: '/comopany/contact',
                label: 'Contact'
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

export const parent_sidebar = {
    'Dashboard': {
        to: '/parent/dashboard',
        label: 'Dashboard'
    },
    'Students': {
        to: '/parent/students',
        label: 'My Students'
    },
    'Billings & Packages': {
        to: '/parent/billings',
        label: 'Billings & Packages'
    },
    'Resources': {
        to: '/parent/resources',
        label: 'Resources'
    },
    'Settings & Account': {
        to: '/parent/settings',
        label: 'Settings & Account'
    },
}

export const admin_sidebar = {
    'Dashboard': {
        to: '/admin/dashboard',
        label: 'Dashboard'
    },
    'User Approvals': {
        to: '/admin/approvals',
        label: 'User Approvals'
    },
    'People': {
        to: '/admin/people',
        label: 'People',
        dropdown: {
            'Tutors': {
                to: '/admin/tutors',
                label: '/Tutors'
            },
            'Students': {
                to: '/admin/students',
                label: '/Students'
            }
        }
    },
    'Reports & Analytics': {
        to: '/admin/reports',
        label: 'Reports & Analytics'
    },
    'Growth Playbook': {
        to: '/admin/growthplaybook',
        label: 'Growth Playbook'
    },
    'System': {
        to: '/admin/system',
        label: 'System'
    },
    'Settings': {
        to: '/admin/settings',
        label: 'Settings'
    }
}

export const student_sidebar = {
    'Dashboard': {
        to: '/student/dashboard',
        label: 'Dashboard'
    },
    // 'Jobs': {
    //     to: '/jobs',
    //     label: 'Jobs'
    // },
    'Calendar': {
        to: '/student/calendar',
        label: 'Calendar'
    },
    'Reports & Progress': {
        to: '/student/reports',
        label: 'Reports & Progress'
    },
    'Settings': {
        to: '/student/settings',
        label: 'Settings'
    }
}

export const tutor_sidebar = {
    'Dashboard': {
        to: '/tutor/dashboard',
        label: 'Dashboard'
    },
    'Calendar': {
        to: '/tutor/calendar',
        label: 'Calendar'
    },
    'CRM': {
        to: '/tutor/crm',
        label: 'CRM'
    },
    'Resources & Handbooks': {
        to: '/tutor/resources',
        label: 'Resources & Handbooks'
    },
    'Reports': {
        to: '/tutor/reports',
        label: 'Reports'
    },
    'Settings': {
        to: '/tutor/settings',
        label: 'Settings'
    }
}