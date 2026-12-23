import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

const sharedRules = {
  '@typescript-eslint/no-unused-vars': [
    'error',
    { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
  ],
  '@typescript-eslint/consistent-type-imports': [
    'error',
    { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
  ],
  // A non-null assertion silences the compiler without proving anything at runtime.
  // Narrow with `if (!x) throw …` or a proper guard instead, tests included.
  '@typescript-eslint/no-non-null-assertion': 'error',
};

export default tseslint.config(
  {
    ignores: [
      '**/node_modules/',
      '**/dist/',
      'dist-server/',
      '**/.yarn/',
      '.pnp.cjs',
      '.pnp.loader.mjs',
      // Claude Code worktrees: stale copies of the tree that would double every result.
      '.claude/worktrees/',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // TypeScript: tsc already checks undefined names, so no-undef only adds false hits.
  {
    files: ['**/*.{ts,tsx}'],
    rules: { ...sharedRules, 'no-undef': 'off' },
  },

  // The site and its tests run in the browser.
  {
    files: ['src/**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.browser },
    },
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-alert': 'error',
    },
  },

  // Tooling: scripts and config files run under Node and may print.
  {
    files: ['scripts/**/*.{mjs,js,ts}', '**/*.config.{ts,js,mjs}', 'eslint.config.mjs'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.node },
    },
    rules: { 'no-console': 'off' },
  },

  prettier
);
