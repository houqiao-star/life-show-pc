import { request } from 'umi';

export type AssetChartType = 'daily' | 'weekly' | 'monthly' | 'yearly';

export async function assetAdd(data: any) {
  return request('/api/asset/add', {
    method: 'POST',
    data,
  });
}

export async function assetDaily(params: any) {
  return request('/api/asset/daily', {
    method: 'GET',
    params,
  });
}

export async function assetWeekly(params: any) {
  return request('/api/asset/weekly', {
    method: 'GET',
    params,
  });
}

export async function assetMonthly(params: any) {
  return request('/api/asset/monthly', {
    method: 'GET',
    params,
  });
}

export async function assetYearly(params: any) {
  return request('/api/asset/yearly', {
    method: 'GET',
    params,
  });
}

export async function assetChart(type: AssetChartType, params: any) {
  return request(`/api/asset/chart/${type}`, {
    method: 'GET',
    params,
  });
}

export async function assetList(params: any) {
  return request('/api/asset/list', {
    method: 'GET',
    params,
  });
}

export async function assetDelete(data: any) {
  return request('/api/asset/delete', {
    method: 'POST',
    data,
  });
}

export async function assetEdit(data: any) {
  return request('/api/asset/edit', {
    method: 'POST',
    data,
  });
}
