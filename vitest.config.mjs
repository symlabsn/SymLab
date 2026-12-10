// Tests unitaires et de validation scientifique (Vitest) : npm run test:unit
// Les parcours dans un vrai navigateur sont dans tests/e2e (Playwright).
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  oxc: { jsx: { runtime: 'automatic' } },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    include: ['tests/unit/**/*.test.{js,jsx,ts}', 'tests/science/**/*.test.{js,jsx,ts}'],
    environment: 'node',
    reporters: process.env.CI ? ['default', 'junit'] : ['default'],
    outputFile: { junit: 'test-results/vitest/junit.xml' },
  },
});
