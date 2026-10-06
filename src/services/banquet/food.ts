// import request from '@/utils/request';
import { request } from 'umi';

export async function getFood(params: any) {
  return request('/api/foods?123123', {
    method: 'GET',
    data: params,
  });
}
export async function addFood(params: any) {
  return request('/api/addFood', {
    method: 'POST',
    data: params,
  });
}

export async function deleteFood(params: any) {
  return request('/api/deleteFood', {
    method: 'POST',
    data: params,
  });
}
export async function editFood(params: any) {
  return request('/api/editFood', {
    method: 'POST',
    data: params,
  });
}
