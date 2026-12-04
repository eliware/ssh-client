import validateConnectionOptions from "../../options/validate.mjs";
import defaultConnectionTimeout from "../../options/default-timeout.mjs";
import normalizeConnectionSettings from "./normalize-settings.mjs";

function prepareConnectionSetup(options) {
  const connectTimeout = defaultConnectionTimeout(options.connectTimeout);
  const settings = normalizeConnectionSettings(options);
  validateConnectionOptions({ ...options, ...settings, connectTimeout }, connectTimeout);
  return { ...settings, connectTimeout };
}

export default prepareConnectionSetup;
