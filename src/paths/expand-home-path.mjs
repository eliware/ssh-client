import { homedir } from "node:os";

function expandHomePath(value, homedirFn = homedir) {
  return value?.replace(/^~(?=\\|\/|$)/, homedirFn());
}

export default expandHomePath;
