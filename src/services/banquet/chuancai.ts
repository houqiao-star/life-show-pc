// import request from '@/utils/request';
import { request } from 'umi';

export async function getSichuanDish(params: any) {
  return request('/api/getSichuanDish', {
    method: 'GET',
    params,
  });
}
export async function addSichuanDish(params: any) {
  return request('/api/addSichuanDish', {
    method: 'POST',
    params,
  });
}
export async function editSichuanDish(params: any) {
  return request('/api/editSichuanDish', {
    method: 'POST',
    params,
  });
}
export async function deleteSichuanDish(params: any) {
  return request('/api/deleteSichuanDish', {
    method: 'POST',
    params,
  });
}
export async function DetailSichuanDish(params: any) {
  return request('/api/DetailSichuanDish', {
    method: 'POST',
    params,
  });
}
