// import request from '@/utils/request';
import { request } from 'umi';

export async function delever(params: any) {
  return request('/api/delever', {
    method: 'GET',
    params,
  });
}

export async function addDelever(params: any) {
  return request('/api/addDelever', {
    method: 'POST',
    data: params,
  });
}

export async function deleteDelever(params: any) {
  return request('/api/deleteDelever', {
    method: 'POST',
    data: params,
  });
}
export async function editDelever(params: any) {
  return request('/api/editDelever', {
    method: 'POST',
    data: params,
  });
}
