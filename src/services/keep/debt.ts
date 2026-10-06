// import request from '@/utils/request';
import { request } from 'umi';

export async function debtList(params: any) {
  return request('/api/debt/list', {
    method: 'GET',
    params,
  });
}
export async function debtRepayList(params: any) {
  return request('/api/debt/record/list', {
    method: 'GET',
    params,
  });
}
export async function debtAdd(params: any) {
  return request('/api/debt/add', {
    method: 'POST',
    data: params,
  });
}
export async function debtRepayAdd(params: any) {
  return request('/api/debt/record/add', {
    method: 'POST',
    data: params,
  });
}
export async function debtEdit(params: any) {
  return request('/api/debt/edit', {
    method: 'POST',
    data: params,
  });
}
export async function debtDelete(params: any) {
  return request('/api/debt/delete', {
    method: 'POST',
    params,
  });
}
export async function debtDetail(params: any) {
  return request('/api/debt/detail', {
    method: 'POST',
    params,
  });
}
