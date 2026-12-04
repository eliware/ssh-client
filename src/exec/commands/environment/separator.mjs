function selectCommandSeparator(envFallback) {
  return envFallback === "powershell" ? "; " : " && ";
}

export default selectCommandSeparator;
