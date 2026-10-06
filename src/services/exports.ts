import request from '@/utils/request';

// 导出列表
export async function getExportList(parmas: Record<string, any>): Promise<any> {
  return request('/download/page', { data: parmas, method: 'POST' });
}

export async function deleteExportByIds(params: { ids: string[] }): Promise<any> {
  return request('/download/delete_by_ids', {
    method: 'POST',
    params,
  });
}
