import { join } from "node:path";

function fallbackKeySources(homedirFn) {
  return [
    process.env.SSH_PRIVATE_KEY_PATH,
    join(homedirFn(), ".ssh", "id_ed25519"),
    join(homedirFn(), ".ssh", "id_rsa"),
  ].filter(Boolean);
}

export default fallbackKeySources;
