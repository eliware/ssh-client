import fallbackKeySources from "./fallback-sources.mjs";

function selectKeySources({ privateKeyPath, homedirFn }) {
  return privateKeyPath ? [privateKeyPath] : fallbackKeySources(homedirFn);
}

export default selectKeySources;
