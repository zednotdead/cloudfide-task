import { defineConfig } from "vitest/config"
import { playwright } from '@vitest/browser-playwright'

export default defineConfig({
  test: {
    globals: true,
    setupFiles: "./src/__test__/setup.ts",
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [
        { browser: 'chromium' },
        { browser: 'firefox' },
      ],
    },
  },
})
