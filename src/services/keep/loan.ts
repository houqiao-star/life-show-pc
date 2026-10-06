import { request } from 'umi';

// 贷款信息相关接口
export async function loanList(params: any) {
  return request('/api/loan/list', {
    method: 'GET',
    params,
  });
}

export async function loanAdd(params: any) {
  return request('/api/loan/add', {
    method: 'POST',
    data: params,
  });
}

export async function loanEdit(params: any) {
  return request('/api/loan/edit', {
    method: 'POST',
    data: params,
  });
}

export async function loanDelete(params: any) {
  return request('/api/loan/delete', {
    method: 'POST',
    params,
  });
}

export async function loanDetail(params: any) {
  return request('/api/loan/detail', {
    method: 'GET',
    params,
  });
}

// 还款计划相关接口
export async function loanPlanList(params: any) {
  return request('/api/loan/plan/list', {
    method: 'GET',
    params,
  });
}

export async function loanPlanGenerate(params: any) {
  return request('/api/loan/plan/generate', {
    method: 'POST',
    data: params,
  });
}

export async function loanPlanEdit(params: any) {
  return request('/api/loan/plan/edit', {
    method: 'POST',
    data: params,
  });
}

export async function loanPlanDelete(params: any) {
  return request('/api/loan/plan/delete', {
    method: 'POST',
    params,
  });
}

// 提前还款计划相关接口
export async function prepaymentPlanList(params: any) {
  return request('/api/loan/prepayment/list', {
    method: 'GET',
    params,
  });
}

export async function prepaymentPlanAdd(params: any) {
  return request('/api/loan/prepayment/add', {
    method: 'POST',
    data: params,
  });
}

export async function prepaymentPlanEdit(params: any) {
  return request('/api/loan/prepayment/edit', {
    method: 'POST',
    data: params,
  });
}

export async function prepaymentPlanDelete(params: any) {
  return request('/api/loan/prepayment/delete', {
    method: 'POST',
    params,
  });
}

export async function prepaymentCalculate(params: any) {
  return request('/api/loan/prepayment/calculate', {
    method: 'POST',
    data: params,
  });
}

// 还款记录相关接口
export async function paymentRecordList(params: any) {
  return request('/api/loan/payment/record/list', {
    method: 'GET',
    params,
  });
}

export async function paymentRecordAdd(params: any) {
  return request('/api/loan/payment/record/add', {
    method: 'POST',
    data: params,
  });
}

export async function paymentRecordEdit(params: any) {
  return request('/api/loan/payment/record/edit', {
    method: 'POST',
    data: params,
  });
}

export async function paymentRecordDelete(params: any) {
  return request('/api/loan/payment/record/delete', {
    method: 'POST',
    params,
  });
}

// 贷款统计相关接口
export async function loanStatistics(params: any) {
  return request('/api/loan/statistics', {
    method: 'GET',
    params,
  });
}

export async function prepaymentStatistics(params: any) {
  return request('/api/loan/prepayment/statistics', {
    method: 'GET',
    params,
  });
}

// 利率查询接口
export async function interestRateList(params: any) {
  return request('/api/loan/interest-rate/list', {
    method: 'GET',
    params,
  });
}

// 贷款计算器接口
export async function loanCalculator(params: any) {
  return request('/api/loan/calculator', {
    method: 'POST',
    data: params,
  });
}

// 导出还款计划接口
export async function exportLoanPlan(params: any) {
  return request('/api/loan/plan/export', {
    method: 'POST',
    data: params,
    responseType: 'blob',
  });
}

// 导入还款计划接口
export async function importLoanPlan(params: any) {
  return request('/api/loan/plan/import', {
    method: 'POST',
    data: params,
  });
}
