import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypeScript from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  {
    files: ['**/*.{jsx,tsx}'],
    rules: { 'react/jsx-no-target-blank': 'error' },
  },
  {
    rules: {
      'react/no-unescaped-entities': 'off',
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/purity': 'off',
      '@next/next/no-page-custom-font': 'off',
    },
  },
  globalIgnores(['.next/**', 'playwright-report/**', 'test-results/**', '.lighthouseci/**', 'lighthouse-reports/**', 'dist/**', 'node_modules/**', 'next-env.d.ts']),
]);
