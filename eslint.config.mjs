import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import cypress from 'eslint-plugin-cypress';

export default tseslint.config(
  {
    ignores: [
      'node_modules/**',
      'cypress/screenshots/**',
      'cypress/videos/**',
      'cypress/downloads/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  cypress.configs.recommended,
  {
    files: ['cypress/**/*.ts'],
    rules: {
      // No fixed sleeps, no focused tests: both make suites flaky or silently partial.
      'cypress/no-unnecessary-waiting': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector: "CallExpression[callee.property.name='only']",
          message: '.only must never be committed.',
        },
      ],
      '@typescript-eslint/no-namespace': 'off',
      // chai property assertions (`.to.be.empty`) are expressions by design.
      '@typescript-eslint/no-unused-expressions': 'off',
    },
  },
);
