// import request from '@/utils/request';
import { request } from 'umi';

export async function homeList(params: any) {
  return request('/api/hourse/list', {
    method: 'GET',
    params,
  });
}
export async function homeAdd(params: any) {
  return request('/api/hourse/add', {
    method: 'POST',
    data: params,
  });
}
export async function homeEdit(params: any) {
  return request('/api/hourse/edit', {
    method: 'POST',
    params,
  });
}
export async function homeDelete(params: any) {
  return request('/api/hourse/delete', {
    method: 'POST',
    params,
  });
}
export async function homeDetail(params: any) {
  return request('/api/hourse/detail', {
    method: 'POST',
    params,
  });
}
