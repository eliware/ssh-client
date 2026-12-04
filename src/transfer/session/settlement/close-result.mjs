function dispatchTransferCloseResult(closeResult, finish) {
  try {
    if (closeResult && typeof closeResult.then === "function")
      Promise.resolve(closeResult).then(() => finish(), finish);
    else finish(closeResult);
  } catch (error) {
    finish(error);
  }
}

export default dispatchTransferCloseResult;
