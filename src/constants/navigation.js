export const publicRoutes = {
    'Home': {
        to: '/',
        label: 'Home'
    },
    // about: {
    //     to: '/about',
    //     label: 'About'
    // },
    'Login': {
        to: '/login',
        label: 'Login'
    },
    'Signup': {
        to: '/signup',
        label: 'Signup'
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