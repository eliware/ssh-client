function fitBytes(value, limit) {
  if (!Number.isFinite(limit) || limit < 0) return "";
  const bytes = Buffer.from(value);
  const size = Math.min(Math.floor(limit), bytes.length);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size), {
      stream: true,
    });
  } catch {
    for (let prefix = size - 1; prefix >= 0; prefix -= 1) {
      try {
        return new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, prefix));
      } catch {}
    }
  }
  return "";
}

export default fitBytes;
