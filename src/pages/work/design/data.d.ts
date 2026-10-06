import type { UploadFile } from 'antd/es/upload/interface';
import type { DetailInfoType, PhasesItemType } from '../data';

export type DesignDataItem = {
  key: number;
  disabled?: boolean;
  applyType: number;
  phase: number;
  storeName: string;
  storeId: string;
  storeBrandName: string;
  storeNo: string;
  storePhone: string;
  decorationStandard: number;
  decorationStandardName: string;
  provinceName: string;
  cityName: string;
  districtName: string;
  distributorName: string;
  storeAddress: string;
  distributorId: string;
  id: string;
  status: number;
  decorationApplyPhaseDTO: PhasesItemType;
  prevDecorationApplyPhaseDTO: PrevDecorationApplyPhaseType;
};

export type PrevDecorationApplyPhaseType = {
  id: string;
  operateDate: string;
  operateName: string;
  operateId: string;
};
export declare type AttachmentFileType = UploadFile & AttachmentType;

export type FileListMapType = {
  leasePics: AttachmentFileType[];
  designPics: AttachmentFileType[];
  storePics: AttachmentFileType[];
  designFiles: AttachmentFileType[];
};

export type handleDesignParamsType = {
  decorationApplyId: string;
  designDescription?: string; // 装修设计描述
  designFiles?: { fileName: string; fileUrl: string }[];
  designImages?: string[];
  isPass: boolean; // 签名图片
  memo: string; // 备注
  signImage: string;
  storeOriginalImages?: string[];
};

export type DataInfoType = DetailInfoType & FileListMapType;
