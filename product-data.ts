import { Ticket } from '@/components/product-management/KanbanBoard';
import { Milestone } from '@/components/product-management/RoadmapTimeline';

export const productTickets: Ticket[] = [
  // Backlog Items
  {
    id: '001',
    title: 'Implement drag-and-drop file upload',
    description: 'Allow users to drag files from their desktop directly into the file tree to upload them to their workspace.',
    category: 'UI/UX',
    priority: 'P1',
    status: 'backlog',
    timeEstimate: '3 days',
    createdAt: '2025-01-15'
  },
  {
    id: '002',
    title: 'Add bulk file operations',
    description: 'Enable users to select multiple files and perform operations like delete, move, or rename in a single action.',
    category: 'Core',
    priority: 'P1',
    status: 'backlog',
    timeEstimate: '2 days',
    createdAt: '2025-01-16'
  },
  {
    id: '003',
    title: 'Advanced search within files',
    description: 'Implement full-text search capabilities to find content within files, not just file names.',
    category: 'Backend',
    priority: 'P2',
    status: 'backlog',
    timeEstimate: '5 days',
    createdAt: '2025-01-17'
  },
  {
    id: '004',
    title: 'Create file templates system',
    description: 'Allow users to save and reuse file templates for common document types like reports, code files, etc.',
    category: 'Core',
    priority: 'P2',
    status: 'backlog',
    timeEstimate: '3 days',
    createdAt: '2025-01-18'
  },
  {
    id: '005',
    title: 'GitHub integration',
    description: 'Connect to GitHub repositories to sync files and enable version control directly from My Jarvis.',
    category: 'Integration',
    priority: 'P1',
    status: 'backlog',
    timeEstimate: '1 week',
    createdAt: '2025-01-20'
  },
  {
    id: '006',
    title: 'Real-time collaboration features',
    description: 'Enable multiple users to work on the same files simultaneously with live cursor tracking and changes.',
    category: 'Core',
    priority: 'P2',
    status: 'backlog',
    timeEstimate: '2 weeks',
    createdAt: '2025-01-22'
  },
  {
    id: '007',
    title: 'Public API documentation',
    description: 'Create comprehensive API documentation for developers to integrate My Jarvis into their applications.',
    category: 'Documentation',
    priority: 'P2',
    status: 'backlog',
    timeEstimate: '1 week',
    createdAt: '2025-01-24'
  },
  
  // In Progress Items
  {
    id: '008',
    title: 'Mobile responsive improvements',
    description: 'Optimize the UI for mobile devices with better touch controls and responsive layouts.',
    category: 'UI/UX',
    priority: 'P0',
    status: 'in-progress',
    timeEstimate: '4 days',
    assignee: 'Frontend Team',
    createdAt: '2025-01-10',
    updatedAt: '2025-01-28'
  },
  {
    id: '009',
    title: 'Performance optimization for large files',
    description: 'Improve loading and rendering performance when dealing with files larger than 1MB.',
    category: 'Backend',
    priority: 'P1',
    status: 'in-progress',
    timeEstimate: '3 days',
    assignee: 'Backend Team',
    createdAt: '2025-01-12',
    updatedAt: '2025-01-27'
  },
  {
    id: '010',
    title: 'Enhanced error handling',
    description: 'Implement better error messages and recovery mechanisms for failed operations.',
    category: 'Core',
    priority: 'P1',
    status: 'in-progress',
    timeEstimate: '2 days',
    assignee: 'Full Stack',
    createdAt: '2025-01-14',
    updatedAt: '2025-01-26'
  },
  
  // Done Items
  {
    id: '011',
    title: 'Voice input and output integration',
    description: 'Implement speech-to-text and text-to-speech capabilities for hands-free interaction.',
    category: 'Core',
    priority: 'P0',
    status: 'done',
    timeEstimate: '1 week',
    assignee: 'AI Team',
    createdAt: '2024-12-01',
    updatedAt: '2024-12-15'
  },
  {
    id: '012',
    title: 'User authentication system',
    description: 'Implement secure authentication with Supabase including login, signup, and session management.',
    category: 'Backend',
    priority: 'P0',
    status: 'done',
    timeEstimate: '3 days',
    assignee: 'Backend Team',
    createdAt: '2024-12-05',
    updatedAt: '2024-12-10'
  },
  {
    id: '013',
    title: 'Real-time state synchronization',
    description: 'Ensure file changes are immediately reflected in the UI without page refresh.',
    category: 'Core',
    priority: 'P0',
    status: 'done',
    timeEstimate: '5 days',
    assignee: 'Full Stack',
    createdAt: '2024-12-10',
    updatedAt: '2024-12-20'
  },
  {
    id: '014',
    title: 'File CRUD operations',
    description: 'Basic create, read, update, delete operations for files through natural language.',
    category: 'Core',
    priority: 'P0',
    status: 'done',
    timeEstimate: '1 week',
    assignee: 'Full Stack',
    createdAt: '2024-11-15',
    updatedAt: '2024-11-25'
  },
  {
    id: '015',
    title: 'Web search integration',
    description: 'Add ability to search the web and incorporate results into workspace files.',
    category: 'Integration',
    priority: 'P1',
    status: 'done',
    timeEstimate: '4 days',
    assignee: 'AI Team',
    createdAt: '2024-12-20',
    updatedAt: '2025-01-05'
  },
  {
    id: '016',
    title: 'Dark mode support',
    description: 'Implement dark theme with proper color schemes and user preference persistence.',
    category: 'UI/UX',
    priority: 'P2',
    status: 'done',
    timeEstimate: '2 days',
    assignee: 'Frontend Team',
    createdAt: '2025-01-08',
    updatedAt: '2025-01-10'
  }
];

export const roadmapMilestones: Milestone[] = [
  {
    id: 'mvp',
    title: 'MVP Launch',
    description: 'Core file management with voice interaction',
    date: 'December 2024',
    quarter: 'Q4 2024',
    status: 'completed',
    features: [
      'Basic file CRUD operations',
      'Voice interaction',
      'User authentication',
      'Real-time updates'
    ]
  },
  {
    id: 'v1',
    title: 'Version 1.0',
    description: 'Production-ready with full feature set',
    date: 'January 2025',
    quarter: 'Q1 2025',
    status: 'completed',
    features: [
      'Full file management suite',
      'Production deployment',
      'Performance optimization',
      'Comprehensive documentation',
      'Web search integration'
    ]
  },
  {
    id: 'q1-2025',
    title: 'Q1 2025 Release',
    description: 'Enhanced user experience and productivity features',
    date: 'March 2025',
    quarter: 'Q1 2025',
    status: 'in-progress',
    features: [
      'File upload via drag-and-drop',
      'Bulk file operations',
      'Advanced search within files',
      'File templates',
      'Mobile responsive improvements'
    ]
  },
  {
    id: 'q2-2025',
    title: 'Q2 2025 Release',
    description: 'Collaboration and integration features',
    date: 'June 2025',
    quarter: 'Q2 2025',
    status: 'planned',
    features: [
      'GitHub integration',
      'Real-time collaboration',
      'Public API',
      'Mobile app',
      'Plugin system architecture'
    ]
  },
  {
    id: 'q3-2025',
    title: 'Q3 2025 Release',
    description: 'Enterprise and advanced features',
    date: 'September 2025',
    quarter: 'Q3 2025',
    status: 'planned',
    features: [
      'Plugin ecosystem',
      'Enterprise SSO',
      'Audit logs',
      'Advanced AI workflows',
      'Custom deployment options'
    ]
  },
  {
    id: 'q4-2025',
    title: 'Q4 2025 Release',
    description: 'Platform expansion and scaling',
    date: 'December 2025',
    quarter: 'Q4 2025',
    status: 'planned',
    features: [
      'On-premise deployment',
      'Offline mode support',
      'Multi-language support',
      'Advanced automation',
      'Third-party marketplace'
    ]
  }
];