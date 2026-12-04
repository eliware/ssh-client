function createShellStreamErrorHandler({ isSettled, settle, reject }) {
  return (error) => {
    if (isSettled()) return;
    settle();
    reject(error);
  };
}

export default createShellStreamErrorHandler;
