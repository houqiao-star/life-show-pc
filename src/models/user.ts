import type { Effect, Reducer } from 'umi';
import type { RoutesTreeItem } from '@/layouts/BasicLayout';
import { queryCurrent, chooseContract } from '@/services/user';

export type CurrentUser = {
  id?: string;
  email?: string;
  phone?: string;
  realname?: string;
  mobile?: string;
  avatar?: string;
  name?: string;
  phoneNo?: string;
  nickName?: string;
  decorationCompanyName?: string;
  supplierName?: string;
  supplierId?: string;
  roles?: { roleId: string; roleName: string }[];
  contractRelationships?: ContractRelationshipType[];
};
export type distribute = {
  id: string;
  name: string;
  current: boolean;
};

export type ContractRelationshipType = {
  decorationCompanyId: string;
  decorationCompanyName: string;
  supplierId: string;
  supplierName: string;
  current?: boolean;
};

export type UserModelState = {
  currentUser?: CurrentUser;
  distributes?: ContractRelationshipType[];
  authorityResources?: RoutesTreeItem[];
};

export type UserModelType = {
  namespace: 'user';
  state: UserModelState;
  effects: {
    chooseCurContract: Effect;
    fetchCurrent: Effect;
  };
  reducers: {
    saveCurrentUser: Reducer<UserModelState>;
    changeNotifyCount: Reducer<UserModelState>;
    saveCurrentUserDistributes: Reducer<UserModelState>;
    saveCurrentUserAuthority: Reducer<UserModelState>;
  };
};

const UserModel: UserModelType = {
  namespace: 'user',

  state: {
    distributes: [],
    currentUser: {},
  },

  effects: {
    *chooseCurContract({ payload }, { call }) {
      yield call(chooseContract, payload);
    },
    *fetchCurrent({ payload }, { call, put }) {
      const response = yield call(queryCurrent, payload);
      yield put({
        type: 'saveCurrentUser',
        payload: response.data,
      });
      // yield put({
      //   type: 'saveCurrentUserAuthority',
      //   payload: response.data.authorityResources || [],
      // });
      // // 保存品牌商数据
      // const cur: string = sessionStorage.getItem('currentDistribute') || '';
      // let distr: ContractRelationshipType = {
      //   decorationCompanyId: '',
      //   decorationCompanyName: '',
      //   current: false,
      //   supplierId: '',
      //   supplierName: '',
      // };
      // try {
      //   distr = JSON.parse(cur);
      // } catch (error) {
      //   distr = currentContractRelationship;
      // }
      // // 获取本地存储的选中品牌商
      // const list: ContractRelationshipType[] = contractRelationships;
      // if (distr && distr.supplierId && list.find((item) => item.supplierId === distr.supplierId)) {
      //   list.map((item) => {
      //     item.current = item.supplierId === distr.supplierId;
      //     return item;
      //   });
      // } else {
      //   // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      //   list[0] ? (list[0].current = true) : '';
      // }
      // yield put({
      //   type: 'saveCurrentUserDistributes',
      //   payload: list,
      // });
    },
  },

  reducers: {
    saveCurrentUser(state, action) {
      return {
        ...state,
        currentUser: action.payload || {},
      };
    },
    saveCurrentUserDistributes(state, action) {
      sessionStorage.setItem(
        'currentDistribute',
        JSON.stringify(action.payload.find((item: ContractRelationshipType) => item.current)),
      );
      return {
        ...state,
        distributes: action.payload || [],
      };
    },
    saveCurrentUserAuthority(state, action) {
      return {
        ...state,
        authorityResources: action.payload || [],
      };
    },
    changeNotifyCount(
      state = {
        currentUser: {},
      },
      action,
    ) {
      return {
        ...state,
        currentUser: {
          ...state.currentUser,
          notifyCount: action.payload.totalCount,
          unreadCount: action.payload.unreadCount,
        },
      };
    },
  },
};

export default UserModel;
