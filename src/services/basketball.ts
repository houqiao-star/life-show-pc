// import request from '@/utils/request';
import { request } from 'umi';

export async function free_throw(params: any) {
  return request('/api/free_throw', {
    method: 'GET',
    data: params,
  });
}

export async function hook(params: any) {
  return request('/api/hook', {
    method: 'GET',
    data: params,
  });
}
export async function three_points(params: any) {
  return request('/api/three_points', {
    method: 'GET',
    data: params,
  });
}
