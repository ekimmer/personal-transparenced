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
        to: '/dashboard',
        label: 'Dashboard'
    },
    'Students': {
        to: '/students',
        label: 'My Students'
    },
    'Billings & Packages': {
        to: '/billings',
        label: 'Billings & Packages'
    },
    'Resources': {
        to: '/resources',
        label: 'Resources'
    },
    'Settings & Account': {
        to: '/settings',
        label: 'Settings & Account'
    },
}

export const admin_sidebar = {
    'Dashboard': {
        to: '/dashboard',
        label: 'Dashboard'
    },
    'People': {
        to: '/people',
        label: 'People',
        dropdown: {
            'Tutors': {
                to: '/tutors',
                label: '/Tutors'
            },
            'Students': {
                to: '/students',
                label: '/Students'
            }
        }
    },
    'Reports & Analytics': {
        to: '/reports',
        label: 'Reports & Analytics'
    },
    'Growth Playbook': {
        to: '/growthplaybook',
        label: 'Growth Playbook'
    },
    'System': {
        to: '/system',
        label: 'System'
    },
    'Settings': {
        to: '/settings',
        label: 'Settings'
    }
}

export const student_sidebar = {
    'Dashboard': {
        to: '/dashboard',
        label: 'Dashboard'
    },
    'Jobs': {
        to: '/jobs',
        label: 'Jobs'
    },
    'Calendar': {
        to: '/calendar',
        label: 'Calendar'
    },
    'Reports & Progress': {
        to: '/reports',
        label: 'Reports & Progress'
    },
    'Settings': {
        to: '/settings',
        label: 'Settings'
    }
}

export const tutor_sidebar = {
    'Dashboard': {
        to: '/dashboard',
        label: 'Dashboard'
    },
    'Jobs': {
        to: '/jobs',
        label: 'Jobs'
    },
    'Resources & Handbooks': {
        to: '/resources',
        label: 'Resources & Handbooks'
    },
    'Reports': {
        to: '/reports',
        label: 'Reports'
    },
    'Settings': {
        to: '/settings',
        label: 'Settings'
    }
}