import type { ConnectState } from '@/models/connect';
import type { DetailInfoType, PhasesItemType } from '@/pages/work/data';
import type { FileListMapType } from '@/pages/work/bill/model';

export type TableListItem = {
  storeId: string;
  distributorId: string;
  createDate: string;
  districtName: string;
  storeName: string;
  storeBossName: string;
  storePhone: string;
  storeAddress: string;
  decorationStandard: number;
  decorationStandardName: string;
  distributorName: sting;
  applyType: number;
  status: number;
  decorationApplyPhaseDTO: { id: string; status: number };
  prevDecorationApplyPhaseDTO: { operateDate: string };
  [key: string]: any;
};

export type TableListPagination = {
  total: number;
  pageSize: number;
  current: number;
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

export type handleMaterialParamsType = {
  decorationApplyId: string; // 门店装修申请id
  billDescription?: string; // 物料清单描述
  billFiles?: { fileName: string; fileUrl: string }[];
  isPass: boolean; // 签名图片
  memo: string; // 备注
  signImage: string;
  deliveryCompanyId?: string;
};

export type ConnectStateType = ConnectState & {
  billDetail: {
    info: DetailInfoType;
    currentPhase: PhasesItemType;
  } & FileListMapType;
};

export enum statusEnum {
  '全部',
  '待处理',
  '驳回待处理',
  '已完成',
  '驳回',
}

export enum decorationStandardEnum {
  '喷绘布挂牌店',
  '彩钢条挂牌店',
  'PVC硬门头',
  '发光字硬门头',
  '形象店',
  '小型车空间',
  '车空间',
  '全部' = null,
}
