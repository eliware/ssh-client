import claimSettlement from "./settlement.mjs";

function createFinisher(state, complete) {
  return (error) => {
    if (!claimSettlement(state)) return;
    complete(error);
  };
}

export default createFinisher;
