const Model = {
  namespace: 'common',
  state: {},
  effects: {},
  reducers: {
    update(state, { payload }) {
      return {
        ...state,
        ...payload,
      };
    },
  },
};
export default Model;
