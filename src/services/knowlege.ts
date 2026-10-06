import { request } from 'umi';

// ? get web
export async function getWebfrond(params: any) {
  return request('/api/getWebfrond', {
    method: 'GET',
    params,
  });
}

// ? add web
export async function addWebfrond(params: any) {
  return request('/api/addWebfrond', {
    method: 'POST',
    params,
  });
}

// ? edit web
export async function editWebfrond(params: any) {
  return request('/api/editWebfrond', {
    method: 'POST',
    params,
  });
}

// ? detail web

export async function getWebFrondDetail(params: any) {
  return request('/api/getWebFrondDetail', {
    method: 'POST',
    params,
  });
}
