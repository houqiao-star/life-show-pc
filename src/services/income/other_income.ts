// import request from '@/utils/request';
import { request } from 'umi';

export async function getOtherIncome(params: any) {
  return request('/api/getOtherIncome', {
    method: 'GET',
    params,
  });
}

export async function addOtherIncome(params: any) {
  return request('/api/addOtherIncome', {
    method: 'POST',
    data: params,
  });
}

export async function DeleteOtherIncome(params: any) {
  return request('/api/DeleteOtherIncome', {
    method: 'POST',
    data: params,
  });
}
export async function EditOtherIncome(params: any) {
  return request('/api/EditOtherIncome', {
    method: 'POST',
    data: params,
  });
}
