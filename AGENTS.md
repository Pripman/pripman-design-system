# Agent notes

## Version bump on every change

This package is published to npm, so **every change to the design system must be accompanied by a version bump**. Remember this each time you change something:

- Update `version` in `package.json` **and** the two matching `version` fields at the top of `package-lock.json`.
- Follow semver: patch for fixes, minor for new components/features (while on 0.x), major for breaking changes.

## Releasing

Releases are automatic: bump the version in the PR (as above) and merging to `main` publishes it to npm and pushes the tag `v<version>` via `.github/workflows/release.yml`. Do not create or push tags manually. Keep the file name `release.yml`, because the npm trusted publisher is bound to it.

## Version-bump check

CI's `version-bump` job (`scripts/check-version-bump.mjs`) fails a PR unless `package.json`'s version is strictly greater than on the base branch and the two version fields at the top of `package-lock.json` match it. Only for PRs that must not be released (docs or CI-only changes) the owner can add the `no-release` label, which skips the check; do not rely on it otherwise.
