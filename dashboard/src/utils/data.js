const navLinks = [
    {
        title: 'Dashboard',
        icon: 'home',
        sublinks: [
            { name: 'Overview', url: '/dashboard/overview' },
            { name: 'Reports', url: '/dashboard/reports' },
            { name: 'Analytics', url: '/dashboard/analytics' },
        ],
    },
    {
        title: 'Profile',
        icon: 'user',
        sublinks: [
            { name: 'View Profile', url: '/profile/view' },
            { name: 'Edit Profile', url: '/profile/edit' },
            { name: 'Logout', url: '/logout' },
        ],
    },
    {
        title: 'Settings',
        icon: 'settings',
        sublinks: [
            { name: 'Account', url: '/settings/account' },
            { name: 'Preferences', url: '/settings/preferences' },
            { name: 'Security', url: '/settings/security' },
            { name: 'Notifications', url: '/settings/notifications' },
        ],
    },
    {
        title: 'Personal',
        icon: 'user',
        sublinks: [
            { name: 'My Tasks', url: '/personal/tasks' },
            { name: 'Calendar', url: '/personal/calendar' },
            { name: 'Notes', url: '/personal/notes' },
        ],
    },
    {
        title: 'Projects',
        icon: 'code',
        sublinks: [
            { name: 'All Projects', url: '/projects/all' },
            { name: 'Create New', url: '/projects/new' },
            { name: 'Archived', url: '/projects/archived' },
        ],
    },
    {
        title: 'Team',
        icon: 'users',  // Adjust icon name based on library
        sublinks: [
            { name: 'Members', url: '/team/members' },
            { name: 'Roles & Permissions', url: '/team/roles' },
            { name: 'Invitations', url: '/team/invitations' },
        ],
    },
    {
        title: 'Help & Support',
        icon: 'helpCircle',  // Adjust based on your icon library
        sublinks: [
            { name: 'FAQs', url: '/help/faqs' },
            { name: 'Contact Support', url: '/help/contact' },
            { name: 'Documentation', url: '/help/docs' },
        ],
    },

];


export default navLinks;
