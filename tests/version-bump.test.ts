import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

const script = join(__dirname, '..', 'scripts', 'check-version-bump.mjs');
const dirs: string[] = [];

const write = (dir: string, pkg: string, lockTop = pkg, lockRoot = pkg) => {
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: 'x', version: pkg }));
  writeFileSync(
    join(dir, 'package-lock.json'),
    JSON.stringify({ name: 'x', version: lockTop, packages: { '': { name: 'x', version: lockRoot } } }),
  );
};

function run(base: string, pr: string, lockTop?: string, lockRoot?: string) {
  const dir = mkdtempSync(join(tmpdir(), 'vb-'));
  dirs.push(dir);
  const git = (...a: string[]) =>
    execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd: dir, stdio: 'pipe' });
  git('init', '-q');
  write(dir, base);
  git('add', '.');
  git('commit', '-q', '-m', 'base');
  write(dir, pr, lockTop, lockRoot);
  const r = spawnSync('node', [script, 'HEAD'], { cwd: dir, encoding: 'utf8' });
  return { code: r.status, out: r.stdout + r.stderr };
}

afterEach(() => {
  while (dirs.length) rmSync(dirs.pop()!, { recursive: true, force: true });
});

describe('check-version-bump', () => {
  it('passes when the version is higher and the lockfile matches', () => {
    expect(run('0.9.1', '0.9.2').code).toBe(0);
    expect(run('0.9.9', '0.10.0').code).toBe(0);
  });
  it('fails when the version is equal, naming both versions', () => {
    const r = run('0.9.1', '0.9.1');
    expect(r.code).toBe(1);
    expect(r.out).toContain('0.9.1');
    expect(r.out).toContain('no-release');
  });
  it('fails when the version is lower', () => {
    expect(run('0.10.0', '0.9.9').code).toBe(1);
  });
  it('fails when package-lock.json does not match', () => {
    expect(run('0.9.1', '0.9.2', '0.9.1').code).toBe(1);
    expect(run('0.9.1', '0.9.2', '0.9.2', '0.9.1').code).toBe(1);
  });
});
