import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e', fullyParallel: true, workers: process.env.CI ? 2 : 3, timeout: 40_000, reporter: 'list',
  // tamanho útil da tela do Poco X6
  use: { baseURL: 'http://localhost:4199', viewport: { width: 393, height: 851 }, serviceWorkers: 'block', launchOptions: process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {} },
  webServer: { command: 'npx vite preview --port 4199 --strictPort', port: 4199, reuseExistingServer: true },
})
