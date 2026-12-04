export declare class SshError extends Error {
  code: string;
  cause?: unknown;
  context: { operation: string; phase: string; [key: string]: unknown };
}
