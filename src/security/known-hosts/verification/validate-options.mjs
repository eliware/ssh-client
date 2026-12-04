export default function validateVerifierOptions({
  host,
  knownHosts,
  knownHostsPath,
  hostCaPath,
  utils,
} = {}) {
  return Boolean(
    host && (knownHosts || knownHostsPath || hostCaPath) && typeof utils?.parseKey === "function",
  );
}
