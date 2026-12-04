import {
  connect,
  download,
  sshExec,
  upload,
  type DownloadOptions,
  type SshConnectionOptions,
  type SshExecOptions,
  type UploadOptions,
} from "../../src/public-api.js";

const connection: SshConnectionOptions = { host: "router" };
const execution: SshExecOptions = { ...connection, commands: ["hostname"] };
const uploadOptions: UploadOptions = { localPath: "local", remotePath: "remote" };
const downloadOptions: DownloadOptions = { localPath: "local", remotePath: "remote" };

void connect(connection);
void connect();
void sshExec(execution);
void upload({ ...connection, ...uploadOptions });
void download({ ...connection, ...downloadOptions });

// @ts-expect-error The connection requires a host.
void connect({});
