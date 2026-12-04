async function rejectUntrustedOnFailure(evaluate) {
  try {
    return await evaluate();
  } catch {
    return false;
  }
}

export default rejectUntrustedOnFailure;
