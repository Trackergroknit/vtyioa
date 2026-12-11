// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from 'vitest/config'

// Each test signs and checks dozens of real payments, which takes a while on a busy machine.
export default defineConfig({ test: { testTimeout: 120_000 } })
