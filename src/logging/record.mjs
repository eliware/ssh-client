export default function logRecord(logger, level, message, metadata) {
  const write = logger?.[level];
  if (typeof write !== "function") return;
  try {
    write.call(logger, message, metadata);
  } catch {}
}
