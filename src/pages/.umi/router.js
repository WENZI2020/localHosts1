import React from 'react';
import {
  Router as DefaultRouter,
  Route,
  Switch,
  StaticRouter,
} from 'react-router-dom';
import dynamic from 'umi/dynamic';
import renderRoutes from 'umi/lib/renderRoutes';
import history from '@@/history';
import RendererWrapper0 from 'C:/Users/admin/Desktop/localHosts1/src/pages/.umi/LocaleWrapper.jsx';
import { routerRedux } from 'dva';

const Router = routerRedux.ConnectedRouter;

const routes = [
  {
    path: '/index',
    redirect: '/index/home',
    exact: true,
    _title: '标题',
    _title_default: '标题',
  },
  {
    path: '/',
    redirect: '/start',
    exact: true,
    _title: '标题',
    _title_default: '标题',
  },
  {
    path: '/index',
    component: require('../index/index').default,
    routes: [
      {
        path: '/index/home',
        component: require('../../layouts/home/index').default,
        title: 'app.homeTitle',
        exact: true,
        Routes: [require('./TitleWrapper.jsx').default],
        _title: 'app.homeTitle',
        _title_default: '标题',
      },
      {
        path: '/index/apps',
        component: require('../../layouts/apps/index').default,
        title: 'app.appsTitle',
        exact: true,
        Routes: [require('./TitleWrapper.jsx').default],
        _title: 'app.appsTitle',
        _title_default: '标题',
      },
      {
        path: '/index/blog',
        component: require('../../layouts/blog/index').default,
        title: 'app.blogTitle',
        exact: true,
        Routes: [require('./TitleWrapper.jsx').default],
        _title: 'app.blogTitle',
        _title_default: '标题',
      },
      {
        path: '/index/mine',
        component: require('../../layouts/mine/index').default,
        title: 'app.mineTitle',
        exact: true,
        Routes: [require('./TitleWrapper.jsx').default],
        _title: 'app.mineTitle',
        _title_default: '标题',
      },
      {
        component: () =>
          React.createElement(
            require('C:/Users/admin/Desktop/localHosts1/node_modules/umi-build-dev/lib/plugins/404/NotFound.js')
              .default,
            { pagesPath: 'src/pages', hasRoutesInConfig: true },
          ),
        _title: '标题',
        _title_default: '标题',
      },
    ],
    _title: '标题',
    _title_default: '标题',
  },
  {
    path: '/start',
    component: require('../appstart/index').default,
    title: '...',
    exact: true,
    Routes: [require('./TitleWrapper.jsx').default],
    _title: '...',
    _title_default: '标题',
  },
  {
    path: '/*',
    component: require('../page404/index').default,
    title: '404',
    exact: true,
    Routes: [require('./TitleWrapper.jsx').default],
    _title: '404',
    _title_default: '标题',
  },
  {
    component: () =>
      React.createElement(
        require('C:/Users/admin/Desktop/localHosts1/node_modules/umi-build-dev/lib/plugins/404/NotFound.js')
          .default,
        { pagesPath: 'src/pages', hasRoutesInConfig: true },
      ),
    _title: '标题',
    _title_default: '标题',
  },
];
window.g_routes = routes;
const plugins = require('umi/_runtimePlugin');
plugins.applyForEach('patchRoutes', { initialValue: routes });

export { routes };

export default class RouterWrapper extends React.Component {
  unListen() {}

  constructor(props) {
    super(props);

    // route change handler
    function routeChangeHandler(location, action) {
      plugins.applyForEach('onRouteChange', {
        initialValue: {
          routes,
          location,
          action,
        },
      });
    }
    this.unListen = history.listen(routeChangeHandler);
    // dva 中 history.listen 会初始执行一次
    // 这里排除掉 dva 的场景，可以避免 onRouteChange 在启用 dva 后的初始加载时被多执行一次
    const isDva =
      history.listen
        .toString()
        .indexOf('callback(history.location, history.action)') > -1;
    if (!isDva) {
      routeChangeHandler(history.location);
    }
  }

  componentWillUnmount() {
    this.unListen();
  }

  render() {
    const props = this.props || {};
    return (
      <RendererWrapper0>
        <Router history={history}>{renderRoutes(routes, props)}</Router>
      </RendererWrapper0>
    );
  }
}
