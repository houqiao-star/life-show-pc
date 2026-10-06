import type { Reducer, Effect } from 'umi';

import { accountLogin, logout as logoutRequest, addLoginLog } from '@/services/login';
import { setAuthority } from '@/utils/authority';
import { getPageQuery } from '@/utils/utils';
import { message } from 'antd';

export type StateType = {
  status?: 'ok' | 'error';
  type?: string;
  currentAuthority?: 'user' | 'guest' | 'admin';
};

export type LoginModelType = {
  namespace: string;
  state: StateType;
  effects: {
    login: Effect;
    logout: Effect;
  };
  reducers: {
    changeLoginStatus: Reducer<StateType>;
  };
};

const Model: LoginModelType = {
  namespace: 'login',

  state: {
    status: undefined,
  },

  effects: {
    *login({ payload }, { call, put }) {
      let response = null;
      try {
        response = yield call(accountLogin, payload);
        yield put({
          type: 'changeLoginStatus',
          payload: { ...response, type: payload.type },
        });
      } catch (error) {
        yield put({
          type: 'changeLoginStatus',
          payload: { status: 'error', type: payload.type },
        });
      }
      // Login successfully
      if (response && response.code === 200 && response.success) {
        localStorage.setItem('token', response.data.accessToken);
        localStorage.setItem('refreshToken', response.data.refreshToken);
        addLoginLog({});
        const urlParams = new URL(window.location.href);
        const params = getPageQuery();
        message.success('🎉 🎉 🎉  登录成功！');
        let { redirect } = params as { redirect: string };
        if (redirect) {
          const redirectUrlParams = new URL(redirect);
          if (redirectUrlParams.origin === urlParams.origin) {
            redirect = redirect.substr(urlParams.origin.length);
            if (window.routerBase !== '/') {
              redirect = redirect.replace(window.routerBase, '/');
            }
            if (redirect.match(/^\/.*#/)) {
              redirect = redirect.substr(redirect.indexOf('#') + 1);
            }
          } else {
            window.location.href = '/';
            return;
          }
        }
        window.location.href = redirect || '/';
        // history.replace(redirect || '/');
      }
    },

    *logout(_, { call }) {
      try {
        yield call(logoutRequest);
      } catch (error) {
        // 即使服务端会话已失效，也必须清理本地登录态。
      }
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      // Note: There may be security issues, please note
      if (window.location.pathname !== '/user/login') {
        // 重置当前项目缓存
        window.location.href = `/user/login?redirect=${window.location.href}`;
      }
    },
  },

  reducers: {
    changeLoginStatus(state, { payload }) {
      setAuthority(payload.success ? 'user' : 'guest');
      return {
        ...state,
        status: payload.success ? 'ok' : payload.status || 'error',
        type: payload.type,
      };
    },
  },
};

export default Model;
