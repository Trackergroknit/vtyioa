// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from 'vitest/config'

// Needs `anvil` on the PATH. The fork tests also read Base through BASE_RPC_URL. Run with `pnpm test:e2e`.
export default defineConfig({ test: { include: ['e2e/**/*.e2e.ts'], testTimeout: 180_000, hookTimeout: 180_000, fileParallelism: false } })
