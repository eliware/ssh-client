function dispatchTransferCloseResult(closeResult, finish) {
  if (closeResult && typeof closeResult.then === "function")
    Promise.resolve(closeResult).then(() => finish(), finish);
  else finish(closeResult);
}

export default dispatchTransferCloseResult;
