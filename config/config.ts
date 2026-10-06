// https://umijs.org/config/
import { defineConfig } from 'umi';
import defaultSettings from './defaultSettings';
import proxy from './proxy';
import routes from './routes';
const { REACT_APP_ENV } = process.env;
// import AntdDayjsWebpackPlugin from 'antd-dayjs-webpack-plugin';
// 线上 '//misc.hzzcckj.cn/skin/decorate/1.0.5/' 测试 '/'
const productionPublicPath = '/';

export default defineConfig({
  base: REACT_APP_ENV === 'test' ? '/' : '/',
  publicPath: REACT_APP_ENV === 'dev' || REACT_APP_ENV === 'test' ? '/' : productionPublicPath,
  hash: true,
  antd: {},
  // publicPath: process.env.NODE_ENV === 'production' ? '/1.0.0/' : '/',
  dva: {
    hmr: true,
  },
  history: {
    // 使用 hash 路由，静态部署刷新任意页面时都只请求 index.html，避免服务器返回 404。
    type: 'hash',
  },
  define: {
    REACT_APP_ENV: REACT_APP_ENV || false,
    // umi 3 不会自动把 REACT_APP_* 注入浏览器端（只注入 UMI_APP_* 前缀），
    // 必须在这里显式 define，配合项目根目录 .env 使用；
    // 修改 .env 后需要重启 dev server 才会生效
    'process.env.REACT_APP_ZHIPU_API_KEY': process.env.REACT_APP_ZHIPU_API_KEY || '',
  },
  // mock:false,
  locale: {
    // default zh-CN
    default: 'zh-CN',
    antd: true,
    // default true, when it is true, will use `navigator.language` overwrite default
    baseNavigator: true,
  },
  dynamicImport: {
    loading: '@/components/PageLoading/index',
  },
  targets: {
    ie: 11,
  },
  // plugins: [
  //   // AntdDayjsWebpackPlugin()
  // ],
  // umi routes: https://umijs.org/docs/routing
  routes: [
    {
      path: '/',
      component: '../layouts/BlankLayout',
      routes: [
        {
          path: '/user',
          component: '../layouts/UserLayout',
          routes: [
            {
              path: '/user/login',
              name: 'login',
              component: './user/login',
            },
            {
              path: '/user',
              redirect: '/user/login',
            },
            {
              name: 'register-result',
              icon: 'smile',
              path: '/user/register-result',
              component: './user/register-result',
            },
            {
              name: 'register',
              icon: 'smile',
              path: '/user/register',
              component: './user/register',
            },
            {
              component: '404',
            },
          ],
        },
        {
          path: '/',
          component: '../layouts/BasicLayout',
          Routes: ['src/pages/Authorized'],
          authority: ['admin', 'user'],
          routes: routes,
        },
      ],
    },
  ],
  // Theme for antd: https://ant.design/docs/react/customize-theme-cn
  theme: {
    'primary-color': defaultSettings.primaryColor,
  },
  title: false,
  ignoreMomentLocale: true,
  proxy: proxy[REACT_APP_ENV || 'dev'],
  manifest: {
    basePath: '/',
  },
  // 快速刷新功能 https://umijs.org/config#fastrefresh
  fastRefresh: {},
  esbuild: {},
});
