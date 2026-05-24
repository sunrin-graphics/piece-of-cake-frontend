import eslintCodeGuideline from '@code-guideline/eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';

export default [
  ...eslintCodeGuideline(['react']),
  reactHooks.configs.flat.recommended,
  reactRefresh.configs.vite,
  { settings: { 'import/resolver': { typescript: { project: './tsconfig.app.json' } } } },
];
