import request from '@/utils/request';

export async function query(): Promise<any> {
  return request('/user/findByUserName');
}

export async function queryCurrent(): Promise<any> {
  return request('/user/current', {
    method: 'GET',
  });
}

// 选择签约关系 装修公司Id 品牌商Id
export async function chooseContract(params: {
  decorationCompanyId: string;
  supplierId: string;
}): Promise<any> {
  return request('/user/contracts/choose', {
    method: 'POST',
    data: params,
  });
}

// 登录日志
export async function queryLoginLogs(params: any): Promise<any> {
  return request('/user/login/logs', {
    method: 'POST',
    params,
  });
}
