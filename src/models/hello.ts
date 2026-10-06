export default {
  namespace: 'hello',
  state: {
    name: 'houbiao',
    thisYear: new Date().getFullYear(),
    phoneNo: '15558134905',
    nickName: 'just do it',
    role: 'Deliverer',
  },
  reducers: {
    changeName(state: any, { payload }: any) {
      return {
        ...state,
        name: payload.name,
      };
    },
  },
};
