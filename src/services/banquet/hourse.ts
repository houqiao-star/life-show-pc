// import request from '@/utils/request';
import { request } from 'umi';

export async function getHourse(params: any) {
  return request('/api/hourse/list', {
    method: 'GET',
    params,
  });
}

export async function addHourse(params: any) {
  return request('/api/addHourse', {
    method: 'POST',
    data: params,
  });
}

export async function editHourse(params: any) {
  return request('/api/editHourse', {
    method: 'POST',
    data: params,
  });
}

export async function deleteHourse(params: any) {
  return request('/api/deleteHourse', {
    method: 'POST',
    data: params,
  });
}

export async function getHourseDetail(params: any) {
  return request('/api/getHourseDetail', {
    method: 'POST',
    data: params,
  });
}

export async function getChildrenDish(params: any) {
  return request('/api/getChildrenDish', {
    method: 'GET',
    params,
  });
}

export async function addChildrenDish(params: any) {
  return request('/api/addChildrenDish', {
    method: 'POST',
    data: params,
  });
}

export async function editChildrenDish(params: any) {
  return request('/api/editChildrenDish', {
    method: 'POST',
    data: params,
  });
}

export async function deleteChildrenDish(params: any) {
  return request('/api/deleteChildrenDish', {
    method: 'POST',
    data: params,
  });
}

export async function getChildrenDishDetail(params: any) {
  return request('/api/getChildrenDishDetail', {
    method: 'POST',
    data: params,
  });
}
