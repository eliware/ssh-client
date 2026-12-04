import type { LoggerWithConfiguredLevels } from "@eliware/common/log";
import type { HostVerifier } from "../../../security/known-hosts/verification/verifier.js";
import type { SshExecResult, ShellSession } from "../../../exec/runner/pipeline/execute.js";
import type { DownloadOptions } from "../../../transfer/download.js";
import type { UploadOptions } from "../../../transfer/upload.js";

export interface SshConnectionOptions {
  host: string;
  logger?: LoggerWithConfiguredLevels;
  port?: number;
  username?: string;
  privateKey?: string | Buffer;
  privateKeyPath?: string;
  passphrase?: string;
  password?: string;
  agent?: string;
  hostVerifier?: HostVerifier;
  knownHosts?: string;
  knownHostsPath?: string;
  hostCaPath?: string;
  connectTimeout?: number;
  ClientClass?: any;
  fsLib?: any;
  homedirFn?: () => string;
}

export interface SshConnection {
  readonly state: "open" | "closing" | "closed";
  exec(
    commands: string[],
    options?: {
      signal?: AbortSignal;
      timeout?: number;
      commandTimeout?: number;
      cwd?: string;
      env?: Record<string, string | number | boolean>;
      envFallback?: "posix" | "powershell" | "cmd";
      pty?: boolean;
    },
  ): Promise<SshExecResult[]>;
  shell(options?: {
    onData?: (data: Buffer) => void;
    onInput?: (stream: ShellSession) => void;
    signal?: AbortSignal;
    timeout?: number;
    term?: string;
    cols?: number;
    rows?: number;
  }): Promise<ShellSession>;
  upload(options: UploadOptions): Promise<void>;
  download(options: DownloadOptions): Promise<void>;
  close(): Promise<void>;
}
