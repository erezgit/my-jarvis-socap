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
      // On Fly.io: HMR uses separate port for WebSocket server
      // Rust proxy connects to this port directly
      host: '127.0.0.1',
      port: 24678,  // Dedicated HMR port (internal only)
      clientPort: 443,  // Client still uses port 443 (external)
      path: '/vite-ws',  // Client path (Rust proxy intercepts this)
    } : undefined,
  },
})
