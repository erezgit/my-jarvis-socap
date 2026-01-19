import { defineConfig, Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'

// Check if running on Fly.io (VK deployment)
const isFlydeploy = process.env.FLY_APP_NAME !== undefined

// Voice files directory
const VOICE_OUTPUT_DIR = '/Users/erezfern/Workspace/jarvis/.claude/skills/voice/output'

// Custom plugin to serve voice files API
function voiceFilesPlugin(): Plugin {
  return {
    name: 'voice-files-api',
    configureServer(server) {
      // API endpoint to list voice files
      server.middlewares.use('/api/voice-files', (req, res, next) => {
        // Handle download requests
        if (req.url?.startsWith('/download')) {
          const url = new URL(req.url, 'http://localhost')
          const filename = url.searchParams.get('file')
          if (filename) {
            const filePath = path.join(VOICE_OUTPUT_DIR, filename)
            if (fs.existsSync(filePath)) {
              res.setHeader('Content-Type', 'audio/mpeg')
              res.setHeader('Content-Disposition', `attachment; filename="${filename}"`)
              fs.createReadStream(filePath).pipe(res)
              return
            }
          }
          res.statusCode = 404
          res.end('File not found')
          return
        }

        // List voice files
        try {
          const files = fs.readdirSync(VOICE_OUTPUT_DIR)
            .filter(f => f.endsWith('.mp3') && f.startsWith('jarvis_'))
            .map(filename => {
              const filePath = path.join(VOICE_OUTPUT_DIR, filename)
              const stats = fs.statSync(filePath)
              return {
                filename,
                path: `/voice-output/${filename}`,
                timestamp: stats.mtime.toISOString(),
                createdAt: stats.mtimeMs
              }
            })
            .sort((a, b) => b.createdAt - a.createdAt)
            .slice(0, 10)

          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ files }))
        } catch (error) {
          res.statusCode = 500
          res.end(JSON.stringify({ error: 'Failed to read voice files' }))
        }
      })

      // Serve actual audio files
      server.middlewares.use('/voice-output', (req, res, next) => {
        const filename = req.url?.slice(1) // Remove leading /
        if (filename) {
          const filePath = path.join(VOICE_OUTPUT_DIR, filename)
          if (fs.existsSync(filePath)) {
            res.setHeader('Content-Type', 'audio/mpeg')
            fs.createReadStream(filePath).pipe(res)
            return
          }
        }
        next()
      })
    }
  }
}

export default defineConfig({
  // On Fly.io: serve assets under /preview/ path prefix
  // This allows the Rust server to proxy /preview/* to Vite
  base: isFlydeploy ? '/preview/' : '/',
  plugins: [react(), voiceFilesPlugin()],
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
      // On Fly.io: HMR goes through /vite-ws path via Rust proxy
      path: '/vite-ws',
      clientPort: 443,
    } : undefined,
  },
})
