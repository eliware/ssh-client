function cleanupClose(fallback, detachEvents) {
  clearTimeout(fallback);
  detachEvents();
}

export default cleanupClose;
