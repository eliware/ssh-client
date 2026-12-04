import expandHomePath from "../../../paths/expand-home-path.mjs";

function readHostText({ knownHosts, knownHostsPath, fsLib, homedirFn }) {
  if (knownHosts !== undefined) return Promise.resolve(knownHosts);
  if (!knownHostsPath) return Promise.resolve("");
  return fsLib.readFile(expandHomePath(knownHostsPath, homedirFn), "utf8");
}

export default readHostText;
