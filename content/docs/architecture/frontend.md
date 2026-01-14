---
id: "frontend"
title: "Frontend Architecture"
subtitle: "Next.js frontend domain and component organization"
order: 2
---

# Frontend Architecture

**Purpose:** Next.js frontend domain design and component organization
**Scope:** Client-side presentation layer, state management, and user interaction patterns
**Last Updated:** January 5, 2026

---

## Frontend Domain Overview

The frontend domain implements a **responsive, component-driven architecture** built on React 19 and Next.js 15. The system provides a professional development environment interface that adapts seamlessly between desktop and mobile form factors while maintaining consistent functionality.

### Core Responsibilities

1. **Responsive Layout Management:** Adaptive UI that optimizes for different screen sizes
2. **Real-Time State Management:** Efficient handling of streaming AI responses and file operations
3. **Client-Side Caching:** Intelligent data caching to minimize backend requests
4. **User Interaction Orchestration:** Coordinating complex workflows across multiple panels

---

## Component Architecture

### Layout System Design

The frontend employs a **hierarchical layout architecture** with clear separation of concerns:

```
ResponsiveLayout (Root Container)
├── DesktopLayout (≥1024px)
│   ├── FileTree Panel (20% default width)
│   ├── FilePreview Panel (50% default width)
│   └── Chat Panel (30% default width)
└── MobileLayout (<1024px)
    ├── Navigation Tabs
    ├── FileTree Tab
    ├── FilePreview Tab
    └── Chat Tab
```

### Component Responsibility Model

#### ResponsiveLayout Component
**Location:** `/components/desktop/layout/ResponsiveLayout.tsx`
**Responsibility:** Device detection and layout orchestration

The component uses `window.matchMedia('(min-width: 1024px)')` for responsive breakpoint detection, ensuring consistent behavior across different viewport sizes. It maintains a single shared `ChatPage` instance between layouts to preserve conversation state during layout transitions.

#### DesktopLayout Component
**Location:** `/components/desktop/layout/DesktopLayout.tsx`
**Responsibility:** Three-panel desktop interface

Implements a resizable panel system using `react-resizable-panels` with user-configurable width allocations. Panels communicate through props-based callbacks while maintaining independent scroll states and resize behaviors.

#### MobileLayout Component
**Location:** `/components/desktop/layout/MobileLayout.tsx`
**Responsibility:** Tabbed mobile interface

Uses `h-dvh` (dynamic viewport height) to handle mobile browser chrome behavior. Implements `MobileScrollLock` component to prevent scroll conflicts during touch interactions.

---

## State Management Architecture

### Client-Side State Strategy

The frontend implements a **multi-layer state management approach**:

1. **React Component State:** Local UI state, form inputs, and temporary selections
2. **TanStack Query:** Server state with intelligent caching and synchronization
3. **Context Providers:** Cross-component shared state for chat, settings, and authentication

### TanStack Query Integration

**Pattern:** Stale-while-revalidate with intelligent cache invalidation

The system uses TanStack Query for all server communication with a 5-minute stale-time configuration. Cache invalidation occurs automatically when file operations are detected through the `BackendMessageProcessor`.

**Key Query Patterns:**
- **File Tree Data:** Cached with automatic invalidation on file changes
- **Infrastructure Status:** Real-time polling for machine state
- **Chat History:** Paginated loading with optimistic updates

### Context Provider Architecture

#### ChatStateContext
**Purpose:** Manages conversation state and message streaming
- Message history and real-time updates
- Streaming response state management
- Tool approval workflow coordination

#### SettingsContext
**Purpose:** User preferences and configuration
- Panel width preferences
- Theme and display settings
- Feature toggle management

#### TokenUsageContext
**Purpose:** Usage tracking and limits
- Real-time token consumption monitoring
- Cost tracking and alerts
- Usage analytics

---

## Component Interaction Patterns

### File Operation Workflow

The frontend orchestrates file operations through a **coordination pattern**:

1. **User Action:** Click on file tree item or preview action
2. **State Update:** Component state reflects pending operation
3. **API Request:** TanStack Query mutation triggered
4. **Optimistic Update:** UI updates immediately with expected result
5. **Backend Response:** Server response validates or corrects optimistic state
6. **Cache Invalidation:** Related data automatically refreshes

### Real-Time Chat Integration

**Pattern:** NDJSON streaming with static proxy communication

The chat interface receives real-time AI responses through the Static Apps proxy. The `BackendMessageProcessor` parses NDJSON streams from My Jarvis Agent and updates component state through React state setters.

**Message Type Handling:**
- **Chat Messages:** Immediate display with streaming animation and unified text+voice components
- **Tool Operations:** Progress indicators and approval prompts
- **File Changes:** Automatic file tree refresh and preview updates
- **Voice Messages:** Automatic voice generation for all assistant messages with unified VoicePlayer components
- **Unified Text+Voice:** Every assistant message displays both text and voice controls as a single inseparable unit

---

## Responsive Design Strategy

### Breakpoint Management

The system uses a **mobile-first responsive approach** with two primary breakpoints:

- **Mobile:** 0px - 1023px (stacked navigation, full-width panels)
- **Desktop:** 1024px+ (multi-panel layout, resizable sections)

### Layout Adaptation Patterns

#### Desktop Three-Panel Layout
- Resizable panels with user preference persistence
- Independent scroll areas for each panel
- Keyboard navigation and accessibility support

#### Mobile Tabbed Interface
- Single-panel focus with tab-based navigation
- Touch-optimized interaction patterns
- Dynamic viewport height handling for mobile browsers

### Component Reuse Strategy

The architecture maximizes component reuse through **presentation/container separation**:

- **ChatPage:** Shared between desktop and mobile layouts
- **FileTree:** Identical functionality across layouts
- **FilePreview:** Consistent rendering regardless of container

---

## Performance Optimization

### Client-Side Caching Strategy

**Pattern:** Multi-level caching with intelligent invalidation

1. **Browser Cache:** Static assets and CDN-delivered resources
2. **TanStack Query Cache:** Server state with 5-minute staleness
3. **Component State Cache:** Local UI state persistence across renders

### Rendering Optimization

#### Virtualization Strategy
- File tree implements virtual scrolling for large directories
- Chat message list uses windowing for long conversations
- File preview lazy-loads content based on viewport visibility

#### Bundle Optimization
- Code splitting at route and component levels
- Dynamic imports for heavy components (PDF viewer, image editor)
- Tree shaking for unused utilities and dependencies

### Memory Management

**Pattern:** Automatic cleanup and resource optimization

- Event listeners automatically cleaned up on component unmount
- Large file content cleared from state when not actively viewed
- Chat message history pruned after configurable message limits

---

## Security Considerations

### Client-Side Security Model

1. **Authentication State:** JWT tokens stored securely with automatic refresh
2. **Input Sanitization:** All user inputs sanitized before display
3. **Content Security:** File preview rendering in sandboxed contexts
4. **Session Management:** Automatic logout on token expiration

### Data Protection Patterns
- Sensitive data never persisted in browser storage
- File content loaded on-demand and cleared after use
- Chat history stored with user-specific encryption keys

---

## Component Development Guidelines

### Architectural Consistency

Components follow established patterns for maintainability:

1. **Props Interface Design:** TypeScript interfaces for all component props
2. **State Management:** Prefer TanStack Query for server state, React state for UI
3. **Error Handling:** Consistent error boundary usage and fallback UI
4. **Accessibility:** ARIA compliance and keyboard navigation support

### Code Organization

**Structure:** Domain-based component organization

- `/components/desktop/`: Main application components
- `/components/ui/`: Reusable UI primitives (shadcn/ui)
- `/contexts/`: React context providers
- `/hooks/`: Custom hooks for shared logic
