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
  decorationContractId: number;
  distributorName: string;
  distributorId: string;
  id: string;
  status: number;
  decorationApplyPhaseDTO: PhasesItemType;
  prevDecorationApplyPhaseDTO: PrevDecorationApplyPhaseType;
  decorationStandardName: string;
  provinceName: string;
  cityName: string;
  districtName: string;
  storeAddress: string;
};

export type PrevDecorationApplyPhaseType = {
  id: string;
  operateDate: string;
  operateName: string;
  operateId: string;
};

export type deliveries = {
  deliveryNo: string;
  id: number;
  name: string;
  type: string;
  exprssArr: [{ deliveryNo: string }];
};
/**
 * 附件类型type
 * attachmentName  附件名称
 * attachmentType 附件类型：【0=图片，1=文件，2=文本】
 * attachmentUrl 附件地址
 * bizType  附件业务类型：【10=门店租赁合同(图片)，20=装修设计(图片、文件)，30=门店原始图片，
 *                        40=物料清单(描述、文件)，50=报销材料(文件)，60=发票资料(图片、文件)】
 * text  文本值：仅当attachment_type为文本时，该字段有效
 */
export type AttachmentType = {
  attachmentName: string;
  attachmentType: number;
  attachmentUrl: string;
  bizType: number;
  createDate: string;
  decorationApplyId: string;
  id: string;
  modifyDate: string;
  text: string;
};

export declare type AttachmentFileType = UploadFile & AttachmentType;

export type PhasesItemType = {
  decorationApplyId?: string;
  decorationRoleId?: string;
  decorationRoleType?: string;
  id: string;
  memo: string;
  nextPhase?: number;
  operateContact?: string;
  operateDate?: string;
  operateId?: string;
  operateName?: string;
  operateType?: number; // 操作人类型：【0=云店用户，1=业务通用户, 2=装修公司用户】
  phase: number; // 流程阶段
  signImage: string; // 签名图片
  status: number; // 状态：【0=未开始，1=首次待处理，2=驳回待处理，3=通过，4=驳回】
};

export type FileListMapType = {
  leasePics: AttachmentFileType[];
  designPics: AttachmentFileType[];
  storePics: AttachmentFileType[];
  designFiles: AttachmentFileType[];
  reimburseImages?: AttachmentFileType[];
  reimburseFiles?: AttachmentFileType[];
  billFiles: [];
  express?: expressType[];
  designText?: string;
  billTemp?: string;
  billText?: string;
  // materialDeliveryDTOList: deliveries[];
};

export type expressType = {
  createDate: string;
  decorationApplyId: string;
  deliveryNo: string;
  id: string;
  modifyDate: string;
  name: string;
  type: number;
};

export type DetailInfoType = {
  id: string;
  memo: string; // 审核备注
  storeName: string;
  distributorName: string;
  storeBrandName: string;
  storeBossName: string;
  storePhone: string;
  storeAddress: string;
  validStockIn: string;
  protection: string;
  applyType: number; // 1 新建 0翻新
  decorationContractId: number;
  ownershipType: number; // 1 租赁 0 自有
  leaseYear: number; // 租赁年限
  decorationCompanyName: string;
  storeNo: string;
  budget: num; // 金额
  deliveries: deliveries[];
  phases: PhasesItemType[];
  phase: number;
  attachments: AttachmentFileType[];
  billText: string;
  billFiles: [];
  designText: string;
  billTemp: string;
  nextRefusalMan?: {
    memo: string;
    phone: string;
    realName: string;
    phase: number;
  };
  flagshipValidStockIn: string;
} & FileListMapType;

export type DataInfoType = DetailInfoType & FileListMapType;
