exports.routes = [
  { path: '/', redirect: '/start' },
  {
    path: '/index',
    component: '../pages/index/index',
    routes: [
      {
        path: '/index',
        redirect: '/index/home',
      },
      {
        path: '/index/home',
        component: '../layouts/home/index',
        title: 'app.homeTitle',
      },
      {
        path: '/index/apps',
        component: '../layouts/apps/index',
        title: 'app.appsTitle',
      },
      {
        path: '/index/blog',
        component: '../layouts/blog/index',
        title: 'app.blogTitle',
      },
      {
        path: '/index/mine',
        component: '../layouts/mine/index',
        title: 'app.mineTitle',
      },
    ],
  },
  {
    path: '/start',
    component: '../pages/appstart/index',
    title: '...',
  },
  {
    path: '/*',
    component: '../pages/page404/index',
    title: '404',
  },
];
