import { request } from 'umi';

async function getBanquet(params: any) {
  return request('/api/getBanquet', {
    method: 'GET',
    params,
  });
}

async function addBanquet(params: any) {
  return request('/api/addBanquet', {
    method: 'POST',
    params,
  });
}

async function editBanquet(params: any) {
  return request('/api/editBanquet', {
    method: 'POST',
    params,
  });
}

const deleteBanquet = async (params: any) => {
  return request('/api/deleteBanquet', {
    method: 'POST',
    params,
  });
};
const detailBanquet = async (params: any) => {
  return request('/api/detailBanquet', {
    method: 'POST',
    params,
  });
};
export { getBanquet, addBanquet, editBanquet, detailBanquet, deleteBanquet };
