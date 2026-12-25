function createCommandTimeoutSettlement(context, markCompleted) {
  return (error) => {
    markCompleted();
    context.finish(error);
  };
}

export default createCommandTimeoutSettlement;
