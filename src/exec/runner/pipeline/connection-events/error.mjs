import connectionError from "../../../connection/errors.mjs";

function createTransportErrorHandler({ finish, isEnded, isSettled }) {
  return (error) => {
    if (!isEnded() && !isSettled()) finish(connectionError(error));
  };
}

export default createTransportErrorHandler;
