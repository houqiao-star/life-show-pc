// import request from '@/utils/request';
import { request } from 'umi';

export async function getWorkOne(params: any) {
  return request('/api/one', {
    method: 'GET',
    params,
  });
}

export async function addShort(params: any) {
  return request('/api/addShort', {
    method: 'POST',
    data: params,
  });
}

export async function deleteShort(params: any) {
  return request('/api/deleteShort', {
    method: 'POST',
    data: params,
  });
}
export async function editShort(params: any) {
  return request('/api/editShort', {
    method: 'POST',
    data: params,
  });
}
