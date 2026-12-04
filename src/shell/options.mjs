import validateShellOptions from "./validate/options.mjs";

function prepareShellOptions(options) {
  validateShellOptions(options);
  const { term, cols, rows } = options;
  return term === undefined && cols === undefined && rows === undefined
    ? undefined
    : { term, cols, rows };
}

export default prepareShellOptions;
