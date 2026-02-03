import { defineConfig, Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'

// Check if running on Fly.io (VK deployment)
const isFlydeploy = process.env.FLY_APP_NAME !== undefined

// Skills directory - relative to jarvis root
const skillsDir = path.resolve(__dirname, '../../.claude/skills')

// Plugin to serve skills API
function skillsApiPlugin(): Plugin {
  return {
    name: 'skills-api',
    configureServer(server) {
      server.middlewares.use('/api/skills', (req, res) => {
        try {
          if (!fs.existsSync(skillsDir)) {
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify([]))
            return
          }

          const folders = fs.readdirSync(skillsDir, { withFileTypes: true })
            .filter(dirent => dirent.isDirectory())
            .map(dirent => dirent.name)

          const skills = []

          for (const folder of folders) {
            const skillFile = path.join(skillsDir, folder, 'SKILL.md')

            if (fs.existsSync(skillFile)) {
              const fileContent = fs.readFileSync(skillFile, 'utf-8')

              // Parse frontmatter
              let name = folder.replace(/-/g, ' ')
              let description = ''
              let markdown = fileContent

              if (fileContent.startsWith('---')) {
                const parts = fileContent.split('---')
                if (parts.length >= 3) {
                  const frontmatter = parts[1]
                  markdown = parts.slice(2).join('---').trim()

                  const nameMatch = frontmatter.match(/^name:\s*(.+)$/m)
                  if (nameMatch) name = nameMatch[1].trim()

                  const descMatch = frontmatter.match(/^description:\s*(.+)$/m)
                  if (descMatch) description = descMatch[1].trim()
                }
              }

              // If no description, get first non-header line
              if (!description) {
                const lines = markdown.trim().split('\n')
                for (const line of lines) {
                  if (line.trim() && !line.startsWith('#')) {
                    description = line.trim().substring(0, 200)
                    break
                  }
                }
              }

              skills.push({
                slug: folder,
                name,
                description,
                content: markdown
              })
            }
          }

          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(skills.sort((a, b) => a.name.localeCompare(b.name))))
        } catch (error) {
          console.error('Error reading skills:', error)
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify([]))
        }
      })
    }
  }
}

export default defineConfig({
  plugins: [react(), skillsApiPlugin()],
  // On Fly.io, serve from /preview/ path so assets load correctly through proxy
  base: isFlydeploy ? '/preview/' : '/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/components': path.resolve(__dirname, './src/components'),
      '@/lib': path.resolve(__dirname, './src/lib'),
    },
  },
  server: {
    port: isFlydeploy ? 5173 : 3400,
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
