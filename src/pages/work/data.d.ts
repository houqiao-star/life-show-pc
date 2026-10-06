import type { UploadFile } from 'antd/es/upload/interface';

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
  phaseName: string;
  signImage: string; // 签名图片
  status: number; // 状态：【0=未开始，1=首次待处理，2=驳回待处理，3=通过，4=驳回】
  candidates?: CandidatesType[];
};
export type CandidatesType = {
  phone?: string;
  realName: string;
};
// export const standardMap = {
//   0: '喷绘布挂牌店',
//   1: '彩钢条挂牌店',
//   2: 'PVC硬门头',
//   3: '发光字硬门头',
//   4: '形象店',
//   5: '小型车空间',
//   6: '车空间',
// };
export const checkStepMap = {
  '10': '提交申请',
  '20': '经销商审核',
  '25': '零售顾问审核',
  '30': '工厂业务审核',
  '40': '装修设计',
  '50': '工厂一审',
  '60': '工厂二审',
  '70': '工厂三审',
  '80': '工厂四审',
  '90': '物料清单',
  '100': '物料发货',
  '110': '报销材料',
  '115': '工厂业务验收',
  '120': '报销一审',
  '130': '报销二审',
  '140': '开具发票',
};
export type deliveries = {
  deliveryNo: string;
  id: number;
  name: string;
  type: string;
};

export const designStatusMap = { 1: '待处理', 2: '驳回待处理', 3: '已完成', 4: '驳回' };

export type DetailInfoType = {
  decorationTypeName: string;
  flagshipValidStockIn: string;
  id: string;
  storeNo?: string;
  decorationCompanyName?: string;
  designDescription?: string; // 装修设计描述
  memo: string; // 审核备注
  storeName: string;
  distributorName: string;
  storeBrandName: string;
  storeBossName: string;
  storePhone: string;
  storeAddress: string;
  validStockIn: string;
  protection: string;
  storeHeadWidth: string; // 门头宽度
  indoorDepth: string; // 室内纵深
  storeHeadInstallPosition: number; // 门头安装位置
  applyType: number; // 1 新建 0翻新
  decorationStandard?: number;
  ownershipType: number; // 1 租赁 0 自有
  leaseYear: number; // 租赁年限
  phase?: number;
  phases: PhasesItemType[];
  attachments: AttachmentFileType[];
  budget?: string;
  refuse?: string;
  deliveries?: deliveries[];
  designText?: string;
  billText?: string;
  billFiles?: [];
  reimburseText?: string;
  cityName?: string;
  districtName?: string;
  provinceName?: string;
  distributorId?: string;
  decorationCompanyId?: string;
  decorationContractName?: string;
  decorationStandardName?: string;
  reimburse?: string;
  nextRefusalMan?: {
    memo: string;
    phone: string;
    realName: string;
    phase: number;
  };
  bailAmount?: string;
  bailPaySn?: string;
  decorationApplyBails?: [];
  bailPayStatus?: string;
  actualBailAmount?: string;
};

export type ParamsValType = {
  decorationStandard?: string;
  status?: string;
  beginOperateDate?: string;
  endOperateDate?: string;
  distributorName?: string;
  [x: string]: any;
} | null;
