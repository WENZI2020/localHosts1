import { IConfig } from 'umi-types';

// ref: https://umijs.org/config/
const config: IConfig = {
  routes: require('./routes.ts').routes,
  proxy: {
    '/api': {
      target: '',
      changeOrigin: true,
      pathRewrite: {
        '^/api': '', // 重写接口
      },
    },
  },
  base: '/',
  publicPath: './',
  outputPath: './dist',
  // 浏览器兼容
  targets: { ie: 11 },
  history: 'hash',
  disableDynamicImport: true,
  plugins: [
    // ref: https://umijs.org/plugin/umi-plugin-react.html
    [
      'umi-plugin-react',
      {
        antd: true,
        // 开启dva
        dva: {
          // 开启dva-immer，用于代理currentState和nextState之间的改变，即当前状态修改副本
          immer: { enableES5: true },
          // 开启模块热加载(热更新)
          hmr: true,
        },
        dll: {
          exclude: [],
        }, 
        routes: {
          exclude: [],
        },
        locale: {},
        library: 'react',
        fastClick: true,
        title: {
          defaultTitle: '标题',
          useLocale: true,
        },
        chunks: ['umi'],
      },
    ],
  ],
  chainWebpack(config, { webpack }) {
    // @ts-ignore
    config.optimization.minimizers.clear();
    config.optimization
      .minimizer('terser')
      .use(require('terser-webpack-plugin'), [{ extractComments: false }]);
    config.plugin('extract-css').tap(args => {
      args[0].filename = 'css/[name].[hash:8].css';
      args[0].chunkFilename = 'css/[name].[hash:8].css';
      return args;
    });
    config.output
      .filename('js/[name].[hash:8].js')
      .chunkFilename('js/[name].[hash:8].js');
    return config;
  },
  theme: {
    '@primary-color1': '#2888ff',
    '@primary-color2': '#343434',
    '@subside-color1': '#ee5d55',
    '@subside-color2': '#f5a623',
    '@subside-color3': '#6dc467',
    '@subside-color4': '#999999',
    '@subside-color5': '#b3b3b3',
    '@subside-color6': '#cccccc',
    '@subside-color7': '#f5f5f5',
  },
  define: {
    'process.env.BASEURL': 'https://sgrs-nacps.sdebank.com:8080/sgrs',
    'process.env.CCSKURL': 'https://sgrs-nacps.sdebank.com:8080/security/activex',
    'process.env.OSSADDR':
      'https://prd-ngdb-app.oss-cn-guangzhou.aliyuncs.com/cmepcenter/',
    'process.env.OSSADDR2':
      'https://prd-ngdb-app.oss-cn-guangzhou.aliyuncs.com/GzetcCourse-master/',
  },
} as IConfig;

export default config;
