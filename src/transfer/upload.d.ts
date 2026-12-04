export interface UploadOptions {
  localPath: string;
  remotePath: string;
  mode?: number;
  signal?: AbortSignal;
  timeout?: number;
}
