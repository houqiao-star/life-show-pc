import { request } from 'umi';

export async function freedomList(params: any) {
  return request('/api/freedom/list', {
    method: 'GET',
    params,
  });
}

export async function freedomAdd(params: any) {
  return request('/api/freedom/add', {
    method: 'POST',
    data: params,
  });
}

export async function freedomEdit(params: any) {
  return request('/api/freedom/edit', {
    method: 'POST',
    data: params,
  });
}

export async function freedomDelete(params: any) {
  return request('/api/freedom/delete', {
    method: 'POST',
    params,
  });
}

export async function freedomDetail(params: any) {
  return request('/api/freedom/detail', {
    method: 'POST',
    params,
  });
}
