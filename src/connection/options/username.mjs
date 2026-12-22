function selectConnectionUsername(username) {
  return username || process.env.USER;
}

export default selectConnectionUsername;
