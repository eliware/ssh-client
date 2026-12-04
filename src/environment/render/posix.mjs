import quotePosix from "../quote/posix.mjs";

function renderPosixEnvironment(command, entries) {
  return `${entries.map(([key, value]) => `export ${key}=${quotePosix(value)}`).join("; ")}; ${command}`;
}

export default renderPosixEnvironment;
