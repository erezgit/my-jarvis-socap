import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Check if running on Fly.io (VK deployment)
const isFlydeploy = process.env.FLY_APP_NAME !== undefined

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/components': path.resolve(__dirname, './src/components'),
      '@/lib': path.resolve(__dirname, './src/lib'),
    },
  },
  server: {
    port: isFlydeploy ? 5173 : 3200,
    host: '0.0.0.0', // Allow external connections
    hmr: isFlydeploy ? {
      // On Fly.io: HMR goes through Rust proxy at /vite-ws
      // Client connects to /vite-ws on port 443
      // Rust proxy forwards to Vite's WebSocket on port 5173
      clientPort: 443,
      path: '/vite-ws',
    } : undefined,
  },
})
