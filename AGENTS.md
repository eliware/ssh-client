# AGENTS.md

## Project

Maintain `@eliware/ssh-client` as a Node.js 26 or later library with native ESM.
See README.md for the repository purpose, owner, scope, and boundaries.

## Scope and boundaries

Keep repository requirements in `specs/directives.yaml`.

## Layout

Use `README.md` and `specs/README.md` to find repository content.

## Development

Before you change files, read the repository specifications.
Give each source and test module one cohesive purpose.

## Validation

Run `npm test` for aggregate validation.
Run `npm run lint` for lint checks.
Run `npm run audit` for dependency checks.
Run `npm run format` to format files.
Run `npm run format:check` to check formatting.
Run `npm run typecheck` to check TypeScript declarations.

Run `npm run pack` to check package contents.

## Security

Follow the [host trust guide](docs/security.md) for host verification and credential guidance.

## Changes

Keep each requirement in its authoritative specification.
Follow Eliware Operations procedures for release authorization.

## Library

Run focused tests first during development.
Run one test file with `npm test -- tests/path/to/example.test.mjs`.
Run multiple test files with `npm test -- tests/path/to/first.test.mjs tests/path/to/second.test.mjs`.
Prevent repeated full-suite runs during development.
Run the full `npm test` suite for final validation before a commit.
Run the full test suite before a milestone or release.
