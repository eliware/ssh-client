import validateShellTimeout from "../validation.mjs";
import validateShellPty from "./pty.mjs";

export default function validateShellOptions(options) {
  validateShellTimeout(options.timeout);
  validateShellPty(options);
}
