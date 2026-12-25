function invokeCommand({ invocation, done, fail, isCompleted, timer, context }) {
  try {
    invocation(done);
  } catch (error) {
    fail(error);
  } finally {
    if (isCompleted()) timer.clear();
    context.setCommandStarting(false);
  }
}

export default invokeCommand;
