export type HostVerifier = (
  key: Buffer,
  verify?: (ok: boolean) => void,
) => boolean | void | Promise<boolean>;
