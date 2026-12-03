import { defineConfig } from 'oxlint';

export default defineConfig({
  categories: {
    correctness: 'warn',
    perf: 'warn',
  },
  options: {
    typeAware: true,
    typeCheck: true,
  },
  plugins: [
    'import',
    'eslint',
    'unicorn',
    'react',
    'react-perf',
    'typescript',
    'nextjs',
    'oxc',
    'import',
    'jsx-a11y',
  ],
  rules: { 'typescript/require-array-sort-compare': 'off' },
});
