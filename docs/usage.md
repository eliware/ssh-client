# Install and run a command

## Requirements

Use Enterprise Linux with Node.js 26 or later.
Use a server that accepts SSH connections.
Read trusted host-key data before you connect. See [host verification](security.md).

## Install

Run this command in your project:

```sh
npm install @eliware/ssh-client
```

## Run one command

Import `sshExec`. Set the host, user, trusted host key, and command.
Replace each example value with data from your SSH server.

```js
import { sshExec } from "@eliware/ssh-client";

const results = await sshExec({
  host: "router.example",
  username: "operator",
  privateKeyPath: "~/.ssh/id_ed25519",
  knownHosts: "router.example ssh-ed25519 REPLACE_WITH_BASE64_HOST_KEY",
  commands: ["show version"],
});

console.log(results[0].stdout);
```

`sshExec` opens a connection, runs commands in order, and closes the connection.
Read [command options](commands.md) for output, timeout, and cancellation details.

## Use a long-lived connection

Call `connect` when you require multiple operations on one connection.
Call `close` when your work ends.

```js
import { connect } from "@eliware/ssh-client";

const ssh = await connect({
  host: "router.example",
  username: "operator",
  privateKeyPath: "~/.ssh/id_ed25519",
  knownHostsPath: "~/.ssh/known_hosts",
});

try {
  const results = await ssh.exec(["show version", "show interfaces"]);
  console.log(results[0].stdout);
} finally {
  await ssh.close();
}
```

The connection also supports shells and SFTP file copies.
Read [connections](connections.md), [shells](shell.md), and [file copies](transfers.md).

## Load a key

Pass `privateKey` to use key text in memory.
Pass `privateKeyPath` to read a key file.
If you omit both key options, the client checks `SSH_PRIVATE_KEY_PATH`, `~/.ssh/id_ed25519`, then `~/.ssh/id_rsa`.
Pass `passphrase` when the key requires one.

Keep key text and passwords outside source control.

## Package contents and versions

Import from `@eliware/ssh-client` with native ESM.
The package exposes its public functions and TypeScript declarations through the main entrypoint.
The package includes runtime modules, guides, examples, and specifications.

The package uses numeric major, minor, and patch versions.
The release workflow publishes public npm packages from matching version tags after validation.
The workflow requires npm provenance support.
