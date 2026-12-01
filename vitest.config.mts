import { coverageConfigDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    includeSource: ['src/**/*.ts'],
    exclude: ['node_modules', 'lib/scaffold/template'],
    coverage: {
      enabled: true,
      provider: 'v8',
      clean: true,
      exclude: [...coverageConfigDefaults.exclude, 'lib/scaffold/template'],
    },
  },
});
