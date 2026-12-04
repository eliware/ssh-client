function createOperationQueue() {
  let queue = Promise.resolve();
  const enqueue = (operation) => {
    const result = queue.then(operation, operation);
    queue = result.catch(() => {});
    return result;
  };
  enqueue.drain = () => queue;
  return enqueue;
}

export default createOperationQueue;
