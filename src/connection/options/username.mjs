function selectConnectionUsername(username) {
  return username || process.env.USER || process.env.USERNAME;
}

export default selectConnectionUsername;
