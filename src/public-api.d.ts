import type { SshConnectionOptions, SshConnection } from "./connection/lifecycle/client/connect.js";
import type { SshExecOptions, SshExecResult } from "./exec/runner/pipeline/execute.js";
import type { DownloadOptions } from "./transfer/download.js";
import type { UploadOptions } from "./transfer/upload.js";
import type { HostVerifier } from "./security/known-hosts/verification/verifier.js";

export type { LoggerWithConfiguredLevels } from "@eliware/common/log";
export type { HostVerifier } from "./security/known-hosts/verification/verifier.js";
export type { SshConnectionOptions, SshConnection } from "./connection/lifecycle/client/connect.js";
export type {
  SshExecOptions,
  SshExecResult,
  ShellSession,
} from "./exec/runner/pipeline/execute.js";
export type { DownloadOptions } from "./transfer/download.js";
export type { UploadOptions } from "./transfer/upload.js";
export { SshError } from "./errors/ssh-error.js";

export declare function sshExec(options: SshExecOptions): Promise<SshExecResult[]>;
export declare function connect(options?: SshConnectionOptions): Promise<SshConnection>;
export declare function createHostVerifier(options: {
  host: string;
  port?: number;
  knownHosts?: string;
  knownHostsPath?: string;
  hostCaPath?: string;
}): HostVerifier;
export declare function loadKey(options?: {
  privateKey?: string | Buffer;
  privateKeyPath?: string;
  passphrase?: string;
  fsLib?: any;
  homedirFn?: () => string;
}): Promise<string | Buffer>;
export declare function expandPath(value?: string, homedirFn?: () => string): string | undefined;
export declare function upload(options: SshConnectionOptions & UploadOptions): Promise<void>;
export declare function download(options: SshConnectionOptions & DownloadOptions): Promise<void>;
