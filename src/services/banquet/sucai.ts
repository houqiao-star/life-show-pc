// import request from '@/utils/request';
import { request } from 'umi';

export async function getSuDish(params: any) {
  return request('/api/getSuDish', {
    method: 'GET',
    params,
  });
}
export async function addSuDish(params: any) {
  return request('/api/addSuDish', {
    method: 'POST',
    params,
  });
}
export async function editSuDish(params: any) {
  return request('/api/editSuDish', {
    method: 'POST',
    params,
  });
}
export async function deleteSuDish(params: any) {
  return request('/api/deleteSuDish', {
    method: 'POST',
    params,
  });
}
export async function DetailSuDish(params: any) {
  return request('/api/DetailSuDish', {
    method: 'POST',
    params,
  });
}
