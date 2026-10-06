import request from '@/utils/request';
import type { ParamsType } from '@ant-design/pro-provider';

export async function queryUserList(params: ParamsType): Promise<any> {
  return request('/user/list', { data: params, method: 'POST' });
}
// 查询装修阶段状态
export async function queryPhaseStatus(): Promise<any> {
  return request('/common/decoration/phase_status');
}
// 查询装修标准
export async function queryStandards(): Promise<any> {
  return request('/common/decoration/contracts');
}

// 图片上传
export async function uploadImg(params: ParamsType): Promise<any> {
  return request('/common/file/upload/IMAGE', { data: params, method: 'POST' });
}

// 物流信息
export async function queryExpress(id: string): Promise<any> {
  return request(`/common/express/${id}`, { method: 'GET' });
}

// 获取账号最新签名地址
export async function getUserSingImage() {
  return request(`/user/sign_image`, { method: 'GET' });
}

// 下载附件
export async function downloadFile(params: ParamsType): Promise<any> {
  return request(`/common/attachment/download`, { params, method: 'GET', responseType: 'blob' });
}

// 获取装修类型
export const getDecorateTypeList = () => request(`/decoration_type/list`);
