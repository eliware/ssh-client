# Release Notes

## 27.0.0 — 2026-12-27

### Changed

- Update `@eliware/common` and `@eliware/test` to 27.0.0.

## 26.0.0 — 2026-12-25

### Changed

- Update `@eliware/common` and `@eliware/test` to 26.0.0.

### Fixed

- Make timed out or cancelled file copies reject without waiting for SFTP cleanup to complete.

## 25.0.1 — 2026-12-23

### Changed

- Update `@eliware/common` to 25.0.1 to restore redaction of CLI password and token assignments.

### Fixed

- Ignore duplicate command setup callbacks from custom SSH clients.

## 25.0.0 — 2026-12-23

### Changed

- Support Enterprise Linux as the local platform. Use forward slashes in home-relative paths.
- Use `USER` for the default SSH username. Set `username` explicitly when needed.
- Reject empty explicit SSH usernames with `SSH_INVALID_OPTIONS`.
- Update `@eliware/common` and `@eliware/test` to 25.0.0.

## 24.0.0 — 2026-12-20

### Changed

- Update `@eliware/common` and `@eliware/test` to 24.0.0.

## 23.0.0 — 2026-12-20

### Changed

- Update `@eliware/common` and `@eliware/test` to 23.0.0.
- Update the scoped `minimatch` override.

## 21.0.0 — 2026-12-18

### Changed

- Update `@eliware/common` and `@eliware/test` to 21.0.0.
- Update the scoped `minimatch` override.

### Fixed

- Reject connection setup when the transport throws after a synchronous readiness event.

## 20.1.0 — 2026-12-17

### Changed

- Update `@eliware/common` and `@eliware/test` to 20.1.0.

## 20.0.0 — 2026-12-17

### Changed

- Update `@eliware/common` and `@eliware/test` to 20.0.0.
- Update TypeScript to 7.1.2.

## 19.2.0 — 2026-12-16

### Changed

- Update `@eliware/common` and `@eliware/test` to 19.2.0.
- Scope the `glob` and `minimatch` overrides to `@eliware/test`.

### Fixed

- Restore default home-directory expansion in the public `expandPath()` helper.

## 19.0.0 — 2026-12-12

### Changed

- Update package metadata to describe verified SSH connections for remote commands, interactive shells, and SFTP file transfers.
- Update the shared utilities dependency to `@eliware/common` 19.0.0.

### Fixed

- Remove the abort listener after SSH command option setup succeeds or fails.

## 18.0.0 — 2026-12-11

### Changed

- Update the shared utilities dependency to `@eliware/common` 18.0.0.

## 17.0.0 — 2026-12-04

### Breaking changes

- Require host trust configuration for custom `ClientClass` connections. Set `hostVerifier`, `knownHosts`, `knownHostsPath`, or `hostCaPath`.
- Move logger imports from `@eliware/log` to `@eliware/common/log`.

### Changed

- Make public `createHostVerifier()` use the default SSH utilities.
- Accept `[host]:port` as a certificate identity for non-default ports.
- Let the integration example use library key fallback when integration credentials are unset.

### Fixed

- Validate certificate signature fields, algorithms, and ECDSA curves before trust.
- Complete shutdown when connection, shell, or command setup fails.
- Reject file-copy promises when SFTP cleanup throws.
- Keep truncated command output on a valid UTF-8 boundary.
- Reject unsafe `cmd` fallback environment values.

### Security

- Pass the prepared host verifier to custom clients before authentication.

## 15.0.1 — 2026-10-26

### Fixed

- Keep the actual JSON log level and message when metadata uses fields named `level` or `message`.

## 15.0.0 — 2026-10-21

### Added

- Add an optional structured logger for SSH operations and command results.
- Add an opt-in integration example for commands, file copies, and host certificates.
- Add end-user guides for setup, authentication, host trust, commands, shells, file copies, and errors.

### Changed

- Set the package version and eliware logging and test dependencies to 15.0.0.
- Align package metadata, specifications, validation, CI, npm publication, and Knit deployment with eliware test 15.
- Split connection, command, key, host trust, logging, shell, and file copy code into focused modules with matching tests.
- Use the canonical npm publication workflow and remove the previous publication workflow.
- Update examples, API declarations, and user guides for current behavior.
- Keep internal execution options out of the public TypeScript API and align helper types with runtime results.

### Fixed

- Close connections and streams after commands run, errors occur, time limits expire, or cancellation occurs.
- Retry a failed connection close and accept readiness events during setup.
- Validate plain known-host keys, host certificates, upload modes, and command output.
- Reject host certificate extensions that the client does not apply.
- Wait for asynchronous SFTP cleanup and report cleanup failures.
- Correct validation messages, integration requirements, and examples.

## 12.0.0 — 2026-10-12

### Added

- Add terminal type, column count, and row count options to long-lived shells.

### Changed

- Move runtime code into focused native ESM modules under `src/`.
- Keep the public runtime entry point and TypeScript declarations under `src/`.
- Document installation, host verification, authentication, commands, shells, file copies, and errors.
- Align package metadata, validation, and workflows with v12 conventions.
- Update shared test tooling and check package contents during aggregate validation.

### Fixed

- Remove SSH connection listeners after each operation on a shared connection.
- Correct command test paths for Windows.

## 2.1.0 — 2026-09-02

### Changed

- Use one rule set for shared connection close, timeouts, and TCP endpoints.
- Add structured operations and per-operation cancellation.
- Standardize command, shell, and SFTP validation and cleanup.
- Add certificate support through `@eliware/ssh2`.

## 2.0.0 — 2026-08-24

### Changed

- Update the shared `@eliware/test` development package.
- Enforce full coverage and lint checks through shared tools.

## 1.2.0 — 2026-08-24

### Added

- Add long-lived connections, password authentication, known-host checks, and host certificates.
- Add TypeScript declarations for connection and host-verifier APIs.

### Changed

- Split source and tests into focused matching modules.
- Standardize test, lint, typecheck, package, audit, and release workflows.
