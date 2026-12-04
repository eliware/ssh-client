import type { SshConnectionOptions } from "../../../connection/lifecycle/client/connect.js";

export interface SshExecOptions extends SshConnectionOptions {
  commands: string[];
  commandTimeout?: number;
  timeout?: number;
  signal?: AbortSignal;
  maxOutput?: number;
  cwd?: string;
  env?: Record<string, string | number | boolean>;
  envFallback?: "posix" | "powershell" | "cmd";
  pty?: boolean;
}

export interface SshExecResult {
  command: string;
  stdout: string;
  stderr: string;
  result: string;
  truncated: boolean;
  code: number | null;
  signal?: string;
  duration: number;
}

export interface ShellSession extends NodeJS.ReadWriteStream {
  close(): void;
  completion: Promise<{ code: number | null; signal?: string }>;
}
