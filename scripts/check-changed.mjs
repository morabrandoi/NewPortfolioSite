// yarn check:changed: an agent's quick check, before pushing to main. It diffs the
// working tree (committed, staged, unstaged and untracked files) against the merge-base
// with origin/main (or --base <ref>),
// prints a plan saying why each step is in it, runs it, and ends in
// `check:changed: PASS` or `FAIL (<steps>)`. Everything at once is `yarn check:all`, for a
// broad change.
//
// Usage: yarn check:changed [--plan] [--base <ref>]
//   --plan        print the plan and run nothing
//   --base <ref>  diff against the merge-base with <ref> instead
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const args = process.argv.slice(2);
const planOnly = args.includes('--plan');
const baseIndex = args.indexOf('--base');
const baseRef = baseIndex === -1 ? null : args[baseIndex + 1];

const git = (...a) => {
  const r = spawnSync('git', a, { encoding: 'utf8' });
  return r.status === 0 ? r.stdout.trim() : null;
};
const lines = (text) => (text ? text.split('\n').filter(Boolean) : []);

// The base: the merge-base with the ref asked for, else with origin/main. Without either, only
// uncommitted files are checked.
function findBase() {
  const ref = baseRef ?? 'origin/main';
  if (git('rev-parse', '--verify', '--quiet', ref)) {
    const mb = git('merge-base', 'HEAD', ref);
    if (mb) return { ref, sha: mb };
  }
  return git('rev-parse', '--verify', '--quiet', 'HEAD') ? { ref: 'HEAD', sha: 'HEAD' } : null;
}

const base = findBase();
const changed = [
  ...new Set([
    ...(base ? lines(git('diff', '--name-only', base.sha)) : lines(git('ls-files'))),
    ...lines(git('ls-files', '--others', '--exclude-standard')),
  ]),
].sort();
const present = changed.filter((f) => existsSync(f));

// A change to any of these can move every result, so it runs every check whole.
const ROOT_CONFIG = [
  'package.json',
  'yarn.lock',
  '.yarnrc.yml',
  'tsconfig.json',
  'tsconfig.app.json',
  'eslint.config.mjs',
  '.prettierrc.json',
  '.prettierignore',
  'vitest.config.ts',
  'vitest.browser.config.ts',
  'vite.config.ts',
];
const rootChanged = changed.filter((f) => ROOT_CONFIG.includes(f) || f.startsWith('.yarn/'));

const PRETTIER = /\.(m?[jt]sx?|json|ya?ml|css|html)$/;
const LINTED = /\.(m?[jt]sx?)$/;
const TYPED = /\.tsx?$/;

const steps = [];
const add = (name, why, cmd) => steps.push({ name, why, cmd });

if (rootChanged.length) {
  const why = `root config changed (${rootChanged.join(', ')})`;
  add('typecheck', why, ['yarn', 'typecheck']);
  add('lint', why, ['yarn', 'lint']);
  add('test', why, ['yarn', 'test']);
  add('test (browser)', why, ['yarn', 'test:browser']);
  add('format:check', why, ['yarn', 'format:check']);
  add('build', why, ['yarn', 'build']);
} else {
  const pretty = present.filter((f) => PRETTIER.test(f));
  if (pretty.length)
    add('prettier', `${pretty.length} formatted file(s)`, [
      'yarn',
      'prettier',
      '--check',
      '--ignore-unknown',
      ...pretty,
    ]);
  const linted = present.filter((f) => LINTED.test(f));
  if (linted.length)
    add('eslint', `${linted.length} JS/TS file(s)`, [
      'yarn',
      'eslint',
      '--no-warn-ignored',
      ...linted,
    ]);
  const typed = changed.filter((f) => TYPED.test(f));
  if (typed.length) add('typecheck', `${typed.length} TypeScript file(s)`, ['yarn', 'typecheck']);
  // vitest's own graph: the test files that import a changed source file, however
  // indirectly. What it can miss (a test that reads a file without importing it) check:all catches.
  const sources = present.filter((f) => f.startsWith('src/') && TYPED.test(f));
  if (sources.length)
    add('test', `tests reached from ${sources.length} source file(s)`, [
      'yarn',
      'vitest',
      'related',
      '--run',
      '--passWithNoTests',
      ...sources,
    ]);
  // Its CSS reaches tests that no import graph shows, so any change to the site runs the tests
  // in real Chromium (layout and screenshots) and a build, which also prerenders the page.
  const site = changed.filter(
    (f) => /^(src|public)\//.test(f) || ['index.html', 'scripts/prerender.mjs'].includes(f)
  );
  if (site.length) {
    add('test (browser)', `${site.length} file(s) of the site`, ['yarn', 'test:browser']);
    add('build', `${site.length} file(s) of the site`, ['yarn', 'build']);
  }
}

console.log(
  `check:changed: ${changed.length} changed file(s) against ${base ? `${base.ref} (${base.sha.slice(0, 9)})` : 'nothing (no commits yet)'}`
);
for (const f of changed) console.log(`  ${f}`);
console.log(steps.length ? '\nPlan:' : '\nPlan: nothing to check');
for (const s of steps) console.log(`  ${s.name}: ${s.why}`);
if (planOnly) process.exit(0);

const env = { ...process.env, VITEST_MAX_WORKERS: process.env.VITEST_MAX_WORKERS ?? '3' };
const results = [];
for (const s of steps) {
  console.log(`\n── ${s.name}: ${s.cmd.join(' ')}`);
  const r = spawnSync(s.cmd[0], s.cmd.slice(1), { stdio: 'inherit', env });
  results.push({ name: s.name, ok: r.status === 0 });
}

console.log('\n' + results.map((r) => `  ${r.ok ? 'pass' : 'FAIL'}  ${r.name}`).join('\n'));
const failed = results.filter((r) => !r.ok).map((r) => r.name);
console.log(failed.length ? `check:changed: FAIL (${failed.join(', ')})` : 'check:changed: PASS');
process.exit(failed.length ? 1 : 0);
