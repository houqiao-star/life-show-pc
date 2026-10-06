import type { UploadFile } from 'antd/es/upload/interface';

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
  distributorName: string;
  distributorId: string;
  id: string;
  status: number;
  decorationApplyPhaseDTO: PhasesItemType;
  prevDecorationApplyPhaseDTO: { operateDate: string };
};

export type PrevDecorationApplyPhaseType = {
  id: string;
  operateDate: string;
  operateName: string;
  operateId: string;
};

export declare type AttachmentFileType = UploadFile & AttachmentType;
export type deliveries = {
  deliveryNo: string;
  name: string;
  id: string;
  invoiceNo: string;
  type: string;
  decorationApplyId: string;
  invoiceAmount: string;
};
export type FileListMapType = {
  leasePics: AttachmentFileType[];
  designPics: AttachmentFileType[];
  invoiceImages: AttachmentFileType[];
  invoiceFiles: AttachmentFileType[];
  materialDeliveryDTOList: deliveries[];
  deliveries: deliveries[];
};
export type DataType = DetailInfoType & FileListMapType;
