Beetiny.init({
    name: "Beetiny Documentation",
    
    data: {
        theme: 'light',
        isLoggedIn: false,
        username: '',
        currentRoute: '/'
    },
    
    routes: [
        { match: '/', component: 'home', title: 'Beetiny - Modern JavaScript Framework' },
        { match: '/get-started', component: 'started', title: 'Get Started - Beetiny' },
        { match: '/documentation', component: 'documentation', title: 'Documentation - Beetiny' }
    ],
    
    loader: {
        rules: [
            { match: /^view-/, pattern: 'views/{name}.tpl' },
            { match: '*', pattern: 'components/{full}.tpl' }
        ]
    }
});
