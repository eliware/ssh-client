import createPipelineError from "../errors.mjs";

export default function settleCommandError(
  type,
  context,
  error,
  commandTimer,
  isCompleted,
  markCompleted,
) {
  if (isCompleted()) return;
  markCompleted();
  if (type === "stderr") {
    clearTimeout(commandTimer);
    context.clearActiveTimer(commandTimer);
  }
  context.finish(createPipelineError(type, error));
}
