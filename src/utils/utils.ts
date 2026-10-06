import { parse } from 'querystring';
import { API_ORIGIN } from '@/utils/api';
import type { RcFile } from 'antd/es/upload/interface';

const reg =
  /(((^https?:(?:\/\/)?)(?:[-;:&=\+\$,\w]+@)?[A-Za-z0-9.-]+(?::\d+)?|(?:www.|[-;:&=\+\$,\w]+@)[A-Za-z0-9.-]+)((?:\/[\+~%\/.\w-_]*)?\??(?:[-\+=&;%@.\w_]*)#?(?:[\w]*))?)$/;

export const isUrl = (path: string): boolean => reg.test(path);

export const isAntDesignPro = (): boolean => {
  if (ANT_DESIGN_PRO_ONLY_DO_NOT_USE_IN_YOUR_PRODUCTION === 'site') {
    return true;
  }
  return window.location.hostname === 'preview.pro.ant.design';
};

// 给官方演示站点用，用于关闭真实开发环境不需要使用的特性
export const isAntDesignProOrDev = (): boolean => {
  const { NODE_ENV } = process.env;
  if (NODE_ENV === 'development') {
    return true;
  }
  return isAntDesignPro();
};

export const getPageQuery = () => parse(window.location.href.split('?')[1]);

export const guid = () => {
  function S4() {
    // eslint-disable-next-line no-bitwise
    return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
  }
  return `${S4()}${S4()}-${S4()}-${S4()}-${S4()}-${S4()}${S4()}${S4()}`;
};

export const getBase64 = (file: RcFile): Promise<string | ArrayBuffer | null> => {
  return new Promise((resolve, reject) => {
    const reader: FileReader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

export const isWebpOrSvgEnd = (src: string) => {
  return /(.webp|.svg)$/.test(src);
};

export const uploadImageUrl = `${API_ORIGIN}/api/jingtian-decoration-api/common/file/upload/IMAGE`;
export const uploadFileUrl = `${API_ORIGIN}/api/jingtian-decoration-api/common/file/upload/FILE`;
const resolvedEnv =
  (typeof REACT_APP_ENV !== 'undefined' && REACT_APP_ENV) || process.env.REACT_APP_ENV || 'dev';
export const downloadPrefix =
  resolvedEnv === 'production'
    ? '//zcckj-jingtian.oss-cn-hangzhou.aliyuncs.com'
    : '//zcckj-jingtian-dev.oss-cn-hangzhou.aliyuncs.com';
