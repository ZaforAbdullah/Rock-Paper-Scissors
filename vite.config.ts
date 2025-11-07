/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Unified Vite and Vitest configuration for both development and testing
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  assetsInclude: ['**/*.svg'],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    isolate: true,
    passWithNoTests: false,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary', 'html'],
      exclude: [
        'node_modules/',
        'src/test/',
        '**/*.d.ts',
        '**/*.config.*',
        'dist/',
        'cypress/',
        'coverage/',
        '**/*.test.*',
        '**/*.spec.*',
      ],
      reportsDirectory: './coverage',
      clean: true,
      skipFull: true, // Skip full coverage collection to prevent inspector issues
      allowExternal: false, // Prevent external file coverage issues
    },
    pool: 'threads',
    poolOptions: {
      threads: {
        singleThread: true,
      },
    },
    dangerouslyIgnoreUnhandledErrors: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
