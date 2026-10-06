// import request from '@/utils/request';
import { request } from 'umi';

export async function slimmingList(params: any) {
  return request('/api/slimming/list', {
    method: 'GET',
    params,
  });
}
export async function slimmingAdd(params: any) {
  return request('/api/slimming/add', {
    method: 'POST',
    data: params,
  });
}
export async function slimmingEdit(params: any) {
  return request('/api/slimming/edit', {
    method: 'POST',
    params,
  });
}
export async function slimmingDetail(params: any) {
  return request('/api/slimming/detail', {
    method: 'POST',
    params,
  });
}
