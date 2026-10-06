import type { listParams } from '@/pages/work/bill/data';
import request from '@/utils/request';
import type { ParamsType } from '@ant-design/pro-provider';
import type { handleDesignParamsType } from '@/pages/work/design/data';
import type { handleExpenseParamsType } from '@/pages/work/expense/data.d';

export async function queryUserList(params: ParamsType): Promise<any> {
  return request('/user/list', { data: params, method: 'POST' });
}

export async function queryStoreList(params: ParamsType): Promise<any> {
  return request('/store_contract/page', { data: params, method: 'post' });
}
// 装修设计
export async function queryDesignList(params: ParamsType): Promise<any> {
  return request('/design/page', { data: params, method: 'POST' });
}

// 装修设计详情
export async function queryDesignDetail(id: string): Promise<any> {
  return request(`/design/details/${id}`, { method: 'GET' });
}
// 开具发票
export async function queryInvoiceList(params: ParamsType): Promise<any> {
  return request('/invoice/page', { data: params, method: 'POST' });
}
// 开具发票详情
export async function queryInvoiceDetail(params: { applyId: string }): Promise<any> {
  return request(`/invoice/details/${params.applyId}`, { method: 'GET' });
}
// 开具发票下载流程打印版
export async function downloadInvoice(params: { decorationApplyId: string }): Promise<any> {
  return request('/invoice/pdf/download', {
    params,
    method: 'GET',
    responseType: 'blob',
  });
}
// 开具发票处理开具发票
export async function handleInvoice(parmas: handleDesignParamsType): Promise<any> {
  return request('/invoice/handle', { data: parmas, method: 'POST' });
}
// 装修设计申请处理
export async function handleDesign(params: handleDesignParamsType): Promise<any> {
  return request('/design/handle', { data: params, method: 'POST' });
}

// 物料发货列表
export async function queryDeliverList(params: ParamsType): Promise<any> {
  return request('/deliver/page', { data: params, method: 'POST' });
}

// 物料发货导出
export async function deliverExport(params: ParamsType): Promise<any> {
  return request('/deliver/material_bill/export', { data: params, method: 'POST' });
}

// 物料发货详情
export async function queryDeliverDetail(id: string): Promise<any> {
  return request(`/deliver/details/${id}`, { method: 'GET' });
}

// 物料清单列表
export async function getMaterialList(params: listParams) {
  return request('/material/page', {
    method: 'POST',
    data: params,
  });
}

// 物料清单列表
export async function getMateriaDetail(params: { applyId: string }) {
  return request(`/material/details/${params.applyId}`, {
    method: 'GET',
  });
}

// 物料清单处理
export async function handleMateria(params: handleDesignParamsType): Promise<any> {
  return request('/material/handle', { data: params, method: 'POST' });
}

// 物料发货处理
export async function handleDeliver(params: handleDesignParamsType): Promise<any> {
  return request('/deliver/handle', { data: params, method: 'POST' });
}

// 报销材料列表
export async function queryExpenseList(params: listParams): Promise<any> {
  return request('/reimburse/page', {
    method: 'POST',
    data: params,
  });
}

// 报销详情
export async function queryExpenseDetail(params: { applyId: string }): Promise<any> {
  return request(`/reimburse/details/${params.applyId}`, { method: 'GET' });
}

// 处理报销资料
export async function handleExpense(params: handleExpenseParamsType): Promise<any> {
  return request('/reimburse/handle', { data: params, method: 'POST' });
}

// 处理报销资料
export async function getShipCompanyList(params: Record<string, any>): Promise<any> {
  return request('/material/shipping_companys', { params, method: 'GET' });
}
