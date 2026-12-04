function assembleAuthenticationCredentials({ key, passphrase, password, agent }) {
  return { key, passphrase, password, agent };
}

export default assembleAuthenticationCredentials;
