import loadKey from "../../keys/load-key.mjs";

async function selectAuthenticationKey({
  privateKey,
  privateKeyPath,
  password,
  agent,
  fsLib,
  homedirFn,
}) {
  const required =
    privateKey !== undefined ||
    privateKeyPath !== undefined ||
    ((password === undefined || password === null) && !agent);
  return required ? loadKey({ privateKey, privateKeyPath, fsLib, homedirFn }) : undefined;
}

export default selectAuthenticationKey;
