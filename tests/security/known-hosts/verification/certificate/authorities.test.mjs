import { expect, jest, test } from "@jest/globals";
const checkCertificate = jest.fn();
const readAuthorities = jest.fn();
jest.unstable_mockModule(
  "../../../../../src/security/known-hosts/verification/certificate/verification.mjs",
  () => ({ default: checkCertificate }),
);
jest.unstable_mockModule(
  "../../../../../src/security/known-hosts/verification/records/load-authorities.mjs",
  () => ({ default: readAuthorities }),
);
const { default: verifyCertificateAuthorities } =
  await import("../../../../../src/security/known-hosts/verification/certificate/authorities.mjs");

test("checks known and file-based certificate authorities", async () => {
  const certificate = {};
  const authority = {};
  const utils = {};
  readAuthorities.mockResolvedValue([authority]);
  checkCertificate.mockReturnValue(true);
  await expect(
    verifyCertificateAuthorities(certificate, [], {
      hostCaPath: "/ca",
      fsLib: {},
      homedirFn: () => "/home",
      hosts: ["[router]:2222"],
      hostIdentities: ["router", "[router]:2222"],
      utils,
    }),
  ).resolves.toBe(true);
  expect(readAuthorities).toHaveBeenCalledWith("/ca", {}, expect.any(Function), utils);
  checkCertificate.mockReturnValue(false);
  await expect(
    verifyCertificateAuthorities(certificate, [authority], {
      hosts: ["router"],
      hostIdentities: ["router"],
      utils,
    }),
  ).resolves.toBe(false);
  expect(checkCertificate).toHaveBeenLastCalledWith(certificate, authority, utils, ["router"]);
});
