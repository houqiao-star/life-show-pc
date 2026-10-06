// import request from '@/utils/request';
import { request } from 'umi';

export async function getStudiesList(params: any) {
  return request('/api/studies_list', {
    method: 'GET',
    params,
  });
}
export async function studiesAdd(params: any) {
  return request('/api/studies_add', {
    method: 'POST',
    params,
  });
}
export async function studiesEdit(params: any) {
  return request('/api/studies_edit', {
    method: 'POST',
    params,
  });
}
export async function deleteStudies(params: any) {
  return request('/api/studies_delete', {
    method: 'POST',
    params,
  });
}
export async function studiesDetail(params: any) {
  return request('/api/studies_detail', {
    method: 'POST',
    params,
  });
}
