import ssh2 from "@eliware/ssh2";

const { Client } = ssh2;

function resolveClientClass(clientClass) {
  return clientClass ?? Client;
}

export default resolveClientClass;
