function quotePosix(value) {
  return `'${String(value).replaceAll("'", "'\\''")}'`;
}

export default quotePosix;
