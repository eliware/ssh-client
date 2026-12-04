function assembleReusableClientApi(state, operations, close) {
  return {
    get state() {
      return state.value;
    },
    ...operations,
    close,
  };
}

export default assembleReusableClientApi;
