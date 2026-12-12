import { expect, test } from "@jest/globals";
import createHostCertificate, {
  sshString,
} from "../../../test-fixtures/security/host-certificate.mjs";
import parseCertificate from "../../../src/security/known-hosts/certificate.mjs";

test("rebuilds the certificate public key through the library entrypoint", () => {
  const result = parseCertificate(
    createHostCertificate("ssh-ed25519-cert-v01@openssh.com", ["key"]),
  );
  expect(result.hostKey).toEqual(Buffer.concat([sshString("ssh-ed25519"), sshString("key")]));
});

test("ignores a key outside the certificate format", () => {
  expect(parseCertificate(sshString("other-key-type"))).toBeNull();
});

test("rejects unsupported certificate options", () => {
  const critical = Buffer.concat([sshString("force-command"), sshString(sshString("command"))]);
  const certificate = createHostCertificate("ssh-ed25519-cert-v01@openssh.com", ["key"], {
    critical,
  });
  expect(() => parseCertificate(certificate)).toThrow("unsupported host certificate options");
});

test("rejects malformed and unsupported certificate extensions", () => {
  const malformed = createHostCertificate("ssh-ed25519-cert-v01@openssh.com", ["key"], {
    extensions: Buffer.from([0, 0, 0]),
  });
  expect(() => parseCertificate(malformed)).toThrow("truncated");

  const extensions = Buffer.concat([sshString("permit-pty"), sshString("")]);
  const unsupported = createHostCertificate("ssh-ed25519-cert-v01@openssh.com", ["key"], {
    extensions,
  });
  expect(() => parseCertificate(unsupported)).toThrow("unsupported host certificate extensions");
});
