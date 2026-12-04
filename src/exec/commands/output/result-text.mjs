import fitBytes from "./decode.mjs";

function normalizeResultText(merged, maxOutput) {
  return fitBytes(Buffer.from(merged), maxOutput);
}

export default normalizeResultText;
