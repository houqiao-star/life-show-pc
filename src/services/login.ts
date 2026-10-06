import request from '@/utils/request';

export type LoginParamsType = {
  username: string;
  password: string;
  mobile?: string;
  code?: string;
};

export type RegisterParamsType = {
  email?: string;
  phone?: string;
  password: string;
};

export async function accountLogin(params: LoginParamsType) {
  return request('/login', {
    method: 'POST',
    data: params,
  });
}

export async function register(params: RegisterParamsType) {
  return request('/register', {
    method: 'POST',
    data: params,
  });
}

export async function logout() {
  return request('/logout', {
    method: 'POST',
  });
}

// 旧版备用登录页仍引用此方法；当前主登录流程不再提供验证码登录。
export async function getFakeCaptcha(mobile: string) {
  return request(`/auth/sms/send?mobile=${mobile}`, { method: 'POST' });
}

export async function addLoginLog(params: any) {
  return request('/addLoginLog', {
    method: 'POST',
    data: params,
  });
}

export async function getLoginLog(params: any) {
  return request('/getLoginLog', {
    method: 'GET',
    data: params,
  });
}
