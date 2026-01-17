import {
  Cloud,
  Zap,
  Database,
  GitBranch,
  Users,
} from "lucide-react";

// Critical Architecture Decisions - used by key-decisions-tab
export const criticalDecisions = [
  {
    title: "Two-Piece Architecture",
    description: "One React app (with auth), one Fly backend per user. No proxy layer.",
    details: [
      "VK React app becomes the main product - includes login, signup, workspace",
      "React connects DIRECTLY to user's Fly.io backend (no Vercel proxy)",
      "Next.js marketing site built separately later - only for SEO/landing pages",
      "Maximum simplicity: React + Fly, that's it",
    ],
    color: "#3fb950",
    icon: Cloud,
  },
  {
    title: "Supabase Auth in React App",
    description: "Login/signup pages copied from my-jarvis-web into VK React frontend.",
    details: [
      "Supabase client added directly to VK React app",
      "Login page is default landing - authenticated users skip to workspace",
      "After auth, React calls Supabase edge function to get fly_app_url",
      "JWT token used for all direct Fly.io API calls",
    ],
    color: "#58a6ff",
    icon: Zap,
  },
  {
    title: "Direct React-to-Fly Connection",
    description: "No proxy middleware. React talks directly to user's Fly backend.",
    details: [
      "After login, React stores fly_app_url in memory/localStorage",
      "All API/WebSocket calls go directly to https://{fly_app_url}",
      "JWT token in Authorization header for every request",
      "Faster than proxy approach - no Vercel latency in the middle",
    ],
    color: "#a78bfa",
    icon: Database,
  },
  {
    title: "user_instances Table (Existing)",
    description: "Reuse the existing user_instances table from my-jarvis-web.",
    details: [
      "user_id → fly_app_name, fly_app_url, status",
      "Supabase edge function looks up user's instance after auth",
      "Returns fly_app_url to React app",
      "Same provisioning flow we already built",
    ],
    color: "#f0883e",
    icon: GitBranch,
  },
  {
    title: "Marketing Site Later",
    description: "Next.js marketing site is separate - build it when needed for growth.",
    details: [
      "Landing page, pricing, blog, docs - all SEO-optimized",
      "Completely separate deployment from the app",
      "No coupling between marketing and product code",
      "Focus on product first, marketing later",
    ],
    color: "#f85149",
    icon: Users,
  },
];
