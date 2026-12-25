import createPipelineError from "../../errors.mjs";

function createCommandFailureSettlement({ context, timer, isCompleted, markCompleted }) {
  return (error) => {
    if (isCompleted() || context.isSettled()) return;
    markCompleted();
    timer.clear();
    context.setCommandStarting(false);
    context.finish(createPipelineError("channel", error));
  };
}

export default createCommandFailureSettlement;
