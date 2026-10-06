// import request from '@/utils/request';
import { request } from 'umi';

export async function getClockIn(params: any) {
  return request('/api/getClockIn', {
    method: 'GET',
    params,
  });
}
export async function donClockIn(params: any) {
  return request('/api/donClockIn', {
    method: 'POST',
    params,
  });
}
export async function getWantClock(params: any) {
  return request('/api/getWantClock', {
    method: 'POST',
    params,
  });
}
export async function getTopicList(params: any) {
  return request('/api/getTopicList', {
    method: 'GET',
    params,
  });
}
export async function getTopicDetail(params: any) {
  return request('/api/getTopicDetail', {
    method: 'GET',
    params,
  });
}

export async function addWebTopic(params: any) {
  return request('/api/addWebTopic', {
    method: 'POST',
    params,
  });
}

export async function editWebTopic(params: any) {
  return request('/api/editWebTopic', {
    method: 'POST',
    params,
  });
}
