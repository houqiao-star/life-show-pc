import { request } from 'umi';

export async function getCurrent(params: any) {
  return request('/api/getCurrent', {
    method: 'GET',
    data: params,
  });
}

export async function getLevel(params: any) {
  return request('/api/getLevel', {
    method: 'GET',
    data: params,
  });
}
export async function addCurrent(params: any) {
  return request('/api/addCurrent', {
    method: 'POST',
    data: params,
  });
}

export async function getFund(params: any) {
  return request('/api/getFund', {
    method: 'GET',
    data: params,
  });
}

export async function addFund(params: any) {
  return request('/api/addFund', {
    method: 'POST',
    data: params,
  });
}

export async function editFund(params: any) {
  return request('/api/editFund', {
    method: 'POST',
    data: params,
  });
}
export async function deleteFund(params: any) {
  return request('/api/deleteFund', {
    method: 'POST',
    data: params,
  });
}
export async function stockList(params: any) {
  return request('/api/stock/list', {
    method: 'GET',
    params,
  });
}
export async function stockDetail(params: any) {
  return request('/api/stock/detail', {
    method: 'POST',
    data: params,
  });
}
export async function addStock(params: any) {
  return request('/api/stock/add', {
    method: 'POST',
    data: params,
  });
}
export async function editStock(params: any) {
  return request('/api/stock/edit', {
    method: 'POST',
    data: params,
  });
}
export async function deleteStock(params: any) {
  return request('/api/stock/delete', {
    method: 'POST',
    data: params,
  });
}
