import type { Effect, Reducer } from 'umi';
import type { DetailInfoType, PhasesItemType } from '@/pages/work/data.d';
import { getMateriaDetail, handleMateria } from '@/services/work';
import type { AttachmentFileType } from '@/pages/work/data.d';
import { guid } from '@/utils/utils';
import type { UploadFileStatus } from 'antd/lib/upload/interface';

type FileKeys = 'leasePics' | 'designPics' | 'storePics' | 'designFiles' | 'billFiles';

export type FileListMapType = Record<FileKeys, AttachmentFileType[]>;

export type ModelType = {
  namespace: string;
  state: {
    info: DetailInfoType;
    currentPhase: Partial<PhasesItemType>;
  } & FileListMapType;
  effects: {
    getData: Effect;
    submit: Effect;
  };
  reducers: {
    resetState: Reducer<{ info: Partial<DetailInfoType> } & FileListMapType>;
    handleInfo: Reducer<
      {
        info: DetailInfoType;
        currentPhase: PhasesItemType;
      } & FileListMapType
    >;
  };
};
const initialState = {
  info: {
    id: '',
    storeNo: '',
    decorationCompanyName: '',
    memo: '', // 审核备注
    storeName: '',
    distributorName: '',
    storeBrandName: '',
    storeBossName: '',
    storePhone: '',
    provinceName: '',
    cityName: '',
    districtName: '',
    storeAddress: '',
    validStockIn: '',
    decorationCompanyId: '',
    distributorId: '',
    protection: '',
    applyType: 1, // 1 新建 0翻新
    decorationStandard: 0,
    ownershipType: 1, // 1 租赁 0 自有
    leaseYear: 0, // 租赁年限
    phase: 0, // 当前步骤
    phases: [],
    budget: '', // 预算审批金额
    attachments: [],
    flagshipValidStockIn: '',
  },
  leasePics: [],
  designPics: [],
  storePics: [],
  designFiles: [],
  billFiles: [],
  designDescription: [],
  billDescription: [],
  currentPhase: {},
};
const Model: ModelType = {
  namespace: 'billDetail',
  state: {
    ...initialState,
  },

  effects: {
    *getData({ payload }, { call, put }) {
      try {
        const res: { data: DetailInfoType } = yield call(getMateriaDetail, payload);
        yield put({
          type: 'handleInfo',
          payload: res,
        });
        return res.data;
      } catch (e) {
        yield put({
          type: 'resetState',
        });
        return Promise.reject(e);
      }
    },
    *submit({ payload }, { call }) {
      try {
        return yield call(handleMateria, payload);
      } catch (error) {
        return Promise.reject(error);
      }
    },
  },
  reducers: {
    resetState(state) {
      return {
        ...state,
        ...initialState,
      };
    },
    handleInfo(state, { payload: { data } }) {
      const { phases, attachments } = data;
      const leasePics: AttachmentFileType[] = [];
      const designPics: AttachmentFileType[] = [];
      const storePics: AttachmentFileType[] = [];
      const designFiles: AttachmentFileType[] = [];
      const billFiles: AttachmentFileType[] = [];
      const designDescription: AttachmentFileType[] = [];
      const billDescription: AttachmentFileType[] = [];
      attachments.forEach((item: AttachmentFileType) => {
        const file = {
          ...item,
          name: item.attachmentName,
          url: item.attachmentUrl,
          status: 'done' as UploadFileStatus,
          uid: guid(),
        };
        switch (file.bizType) {
          case 10:
            leasePics.push(file);
            break;
          case 20:
            if (item.attachmentType === 0) {
              designPics.push(file);
            } else if (item.attachmentType === 1) {
              designFiles.push(file);
            } else if (item.attachmentType === 2) {
              designDescription.push(file);
            }
            break;
          case 30:
            if (item.attachmentType === 0) {
              storePics.push(file);
            }
            break;
          case 40:
            if (item.attachmentType === 1) {
              billFiles.push(file);
            } else if (item.attachmentType === 2) {
              billDescription.push(file);
            }
            break;
          default:
            break;
        }
      });
      const currentPhase: PhasesItemType = phases.find((item: PhasesItemType) => item.phase === 90);

      return {
        ...state,
        leasePics,
        designPics,
        storePics,
        designFiles,
        billFiles,
        currentPhase,
        info: {
          ...data,
          billText: billDescription.map((item) => item.text).join(''),
          designText: designDescription.map((item) => item.text).join(''),
        },
      };
    },
  },
};

export default Model;
