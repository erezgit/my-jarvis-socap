# My Jarvis App

## The Jarvis Dashboard & Ticket Management System

This is the central dashboard for Jarvis - managing tickets, tracking agent work, and visualizing system architecture.

## Features

- **Tickets Dashboard** - View and manage all tickets
- **Ticket Detail Pages** - Full ticket information with implementation steps
- **Architecture Diagrams** - Brain architecture visualization
- **Agent Progress Tracking** - Monitor Vibe Kanban agents

## Pages

- `/` - Dashboard with all tickets and active work
- `/tickets/[id]` - Individual ticket detail pages
- `/architecture` - System architecture visualization

## Development

```bash
# Install dependencies
npm install

# Run development server (port 3200)
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3200](http://localhost:3200) to view the app.

## Repository

- **GitHub**: https://github.com/erezgit/my-jarvis-app
- **Location**: `spaces/my-jarvis/my-jarvis-app`

## Stack

- Next.js 15 with Turbopack
- React 19
- Tailwind CSS 4
- shadcn/ui components
