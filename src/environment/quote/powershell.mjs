function quotePowerShell(value) {
  return `'${String(value).replaceAll("'", "''")}'`;
}

export default quotePowerShell;
