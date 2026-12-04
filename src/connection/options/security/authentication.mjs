import { promises as fs } from "node:fs";
import { homedir } from "node:os";
import selectAuthenticationKey from "../key-selection.mjs";
import assembleAuthenticationCredentials from "../credentials.mjs";

async function prepareAuthentication({
  privateKey,
  privateKeyPath,
  passphrase,
  password,
  agent,
  fsLib = fs,
  homedirFn = homedir,
}) {
  const key = await selectAuthenticationKey({
    privateKey,
    privateKeyPath,
    password,
    agent,
    fsLib,
    homedirFn,
  });
  return assembleAuthenticationCredentials({ key, passphrase, password, agent });
}

export default prepareAuthentication;
