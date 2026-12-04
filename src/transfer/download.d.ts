export interface DownloadOptions {
  remotePath: string;
  localPath: string;
  signal?: AbortSignal;
  timeout?: number;
}
