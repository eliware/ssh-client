function destroyFallback(client) {
  try {
    client.destroy?.();
  } catch {}
}

export default destroyFallback;
