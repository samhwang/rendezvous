import { defineConfig } from 'oxlint';

export default defineConfig({
  rules: {},
  options: {
    typeAware: true,
    typeCheck: true,
  },
  ignorePatterns: ['src/scaffold/template/*'],
});
