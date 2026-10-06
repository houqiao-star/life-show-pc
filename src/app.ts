import type { RequestConfig } from 'umi';
import { API_ORIGIN } from '@/utils/api';

// 兼容项目中直接从 umi 导入 request 的旧业务接口。
// 这些接口自身已包含 /api 路径，因此这里只配置服务端域名。
export const request: RequestConfig = {
  prefix: API_ORIGIN,
  credentials: REACT_APP_ENV === 'production' ? 'omit' : 'include',
};
