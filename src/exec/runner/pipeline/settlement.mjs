function claimSettlement(state) {
  if (state.settled) return false;
  state.settled = true;
  return true;
}

export default claimSettlement;
