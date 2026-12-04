import createReusableClientAdapter from "../../adapter/reusable.mjs";
import uploadOperation from "../../../transfer/upload.mjs";
import downloadOperation from "../../../transfer/download.mjs";

function createTransferHandlers({ client, admit }) {
  const adapter = createReusableClientAdapter(client);
  return {
    upload: (transferOptions) =>
      admit("upload", () => uploadOperation(adapter, transferOptions), true, {}, undefined),
    download: (transferOptions) =>
      admit("download", () => downloadOperation(adapter, transferOptions), true, {}, undefined),
  };
}

export default createTransferHandlers;
