import type { UploadFile } from 'antd/es/upload/interface';
import type { DetailInfoType } from '../data';

export type TableListItem = {
  id: string;
  modifyDate: string;
  distributorName: string;
  storeName: string;
  storeBossName: string;
  storePhone: string;
  storeAddress: string;
  decorationStandard: number;
  applyType: number;
  status: number;
  decorationStandardName: string;
};
export type listParams = {
  current?: number;
  size?: number;
  beginOperateDate?: string; // 阶段操作完成开始时间
  endOperateDate?: string; // 阶段操作完成结束时间
  decorationStandard?: -1 | 0 | 1 | 2 | 3 | 4 | 5 | 6; // 装修标准：【0=喷绘布挂牌店，1=彩钢条挂牌店，2=PVC硬门头，3=发光字硬门头，4=形象店，5=小型车空间，6=车空间】
  storeId?: number; // 门店
  distributorName?: string; // 经销商
  status?: -1 | 0 | 1 | 2 | 3 | 4; // 状态：【0=未开始，1=首次待处理，2=驳回待处理，3=通过，4=驳回】
};
/**
 * 附件类型type
 * attachmentName	附件名称
 * attachmentType 附件类型：【0=图片，1=文件，2=文本】
 * attachmentUrl 附件地址
 * bizType	附件业务类型：【10=门店租赁合同(图片)，20=装修设计(图片、文件)，30=门店原始图片，
 *                        40=物料清单(描述、文件)，50=报销材料(文件)，60=发票资料(图片、文件)】
 * text	文本值：仅当attachment_type为文本时，该字段有效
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
export type FileListMapType = {
  leasePics: AttachmentFileType[];
  designPics: AttachmentFileType[];
  storePics: AttachmentFileType[];
  designFiles: AttachmentFileType[];
  reimburseImages: AttachmentFileType[];
  reimburseFiles: AttachmentFileType[];
  express: expressType[];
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
export type handleExpenseParamsType = {
  decorationApplyId: string;
  isPass: boolean;
  memo: string;
  reimburseFiles?: { fileName: string; fileUrl: string }[];
  reimburseImages?: string[];
  signImage: string;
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
export type DataInfoType = DetailInfoType & FileListMapType;
