import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { install } from './assessment.js'

export default defineConfig({
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
  plugins: [react(), { name: 'local-assessment', configureServer: install, configurePreviewServer: install }],
})
