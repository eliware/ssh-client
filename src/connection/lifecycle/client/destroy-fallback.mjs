export default function safelyDestroy(client) {
  try {
    client.destroy?.();
  } catch {}
}
