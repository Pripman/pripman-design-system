// Fails unless package.json's version is strictly greater than the one on the base branch,
// and the two version fields at the top of package-lock.json match package.json.
// Usage: node scripts/check-version-bump.mjs <base-ref>   (e.g. origin/main; or BASE_REF env)
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const baseRef = process.argv[2] || process.env.BASE_REF || 'origin/main';
const SEMVER = /^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/;

function parse(v) {
  const m = SEMVER.exec(v ?? '');
  if (!m) return null;
  return { core: [+m[1], +m[2], +m[3]], pre: m[4] ? m[4].split('.') : [] };
}

function compare(a, b) {
  for (let i = 0; i < 3; i++) if (a.core[i] !== b.core[i]) return a.core[i] < b.core[i] ? -1 : 1;
  if (!a.pre.length || !b.pre.length) return a.pre.length === b.pre.length ? 0 : a.pre.length ? -1 : 1;
  for (let i = 0; i < Math.max(a.pre.length, b.pre.length); i++) {
    const x = a.pre[i], y = b.pre[i];
    if (x === undefined) return -1;
    if (y === undefined) return 1;
    if (x === y) continue;
    const nx = /^\d+$/.test(x), ny = /^\d+$/.test(y);
    if (nx && ny) return +x < +y ? -1 : 1;
    if (nx !== ny) return nx ? -1 : 1;
    return x < y ? -1 : 1;
  }
  return 0;
}

const fail = (msg) => {
  console.error(`::error::${msg.split('\n')[0]}`);
  console.error(msg);
  process.exit(1);
};

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
let baseVersion;
try {
  baseVersion = JSON.parse(execFileSync('git', ['show', `${baseRef}:package.json`], { encoding: 'utf8' })).version;
} catch (e) {
  fail(`Could not read package.json from ${baseRef}: ${e.message}`);
}

const prVersion = pkg.version;
const lockTop = lock.version;
const lockRoot = lock.packages?.['']?.version;
if (lockTop !== prVersion || lockRoot !== prVersion) {
  fail(
    `package-lock.json version does not match package.json.\n` +
      `package.json: ${prVersion}; package-lock.json "version": ${lockTop}, packages[""].version: ${lockRoot}.\n` +
      `Update both version fields at the top of package-lock.json to ${prVersion} (or run "npm version <version> --no-git-tag-version").`,
  );
}

const base = parse(baseVersion);
const pr = parse(prVersion);
if (!pr || !base) fail(`Invalid semver: base ${baseRef} version "${baseVersion}", PR version "${prVersion}".`);

if (compare(pr, base) <= 0) {
  fail(
    `Version not bumped: base (${baseRef}) is ${baseVersion}, this PR is ${prVersion}.\n` +
      `Raise the version above ${baseVersion} in package.json and the two version fields in package-lock.json ` +
      `(see AGENTS.md), or add the "no-release" label if this PR should not be released (docs or CI-only changes).`,
  );
}

console.log(`OK: version bumped from ${baseVersion} to ${prVersion}.`);
