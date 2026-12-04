import closeConnection from "../close.mjs";

export default function createCloseController(client, state) {
  let closePromise;
  return () => {
    if (closePromise) return closePromise;
    closePromise = closeConnection(client, (value) => state.set(value)).catch((error) => {
      closePromise = undefined;
      throw error;
    });
    return closePromise;
  };
}
