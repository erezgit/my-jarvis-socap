"use client";

import { useState } from "react";
import { KanbanBoard, type Ticket } from "./product-management/KanbanBoard";

// Sample tickets data
const initialTickets: Ticket[] = [
  {
    id: "087",
    title: "Fix Chat Persistence",
    description: "Implement chat history persistence using Supabase",
    category: "Backend",
    priority: "P0",
    status: "in-progress",
    timeEstimate: "4h",
    assignee: "CTO",
    createdAt: "2024-12-17"
  },
  {
    id: "091",
    title: "Conversational Onboarding",
    description: "Voice-first onboarding with personality assessment",
    category: "UI/UX",
    priority: "P0",
    status: "backlog",
    timeEstimate: "6h",
    assignee: "CPO",
    createdAt: "2024-12-18"
  },
  {
    id: "092",
    title: "Progressive Feature Discovery",
    description: "Gradual feature introduction system",
    category: "UI/UX",
    priority: "P1",
    status: "backlog",
    timeEstimate: "8h",
    assignee: "CPO",
    createdAt: "2024-12-18"
  },
  {
    id: "063",
    title: "Mobile Support",
    description: "Responsive design with bottom navigation",
    category: "UI/UX",
    priority: "P1",
    status: "backlog",
    timeEstimate: "1w",
    assignee: "CTO",
    createdAt: "2024-12-15"
  },
  {
    id: "088",
    title: "Voice Integration",
    description: "Add voice commands and responses",
    category: "Integration",
    priority: "P2",
    status: "backlog",
    timeEstimate: "3d",
    createdAt: "2024-12-16"
  },
  {
    id: "089",
    title: "API Documentation",
    description: "Document all backend APIs",
    category: "Documentation",
    priority: "P2",
    status: "backlog",
    timeEstimate: "2d",
    createdAt: "2024-12-16"
  },
  {
    id: "086",
    title: "Setup CI/CD Pipeline",
    description: "GitHub Actions for automated deployment",
    category: "DevOps",
    priority: "P1",
    status: "done",
    timeEstimate: "4h",
    assignee: "CTO",
    createdAt: "2024-12-14",
    updatedAt: "2024-12-15"
  },
  {
    id: "085",
    title: "Initial Project Setup",
    description: "Next.js, Tailwind, CopilotKit setup",
    category: "Core",
    priority: "P0",
    status: "done",
    timeEstimate: "2h",
    assignee: "CTO",
    createdAt: "2024-12-10",
    updatedAt: "2024-12-10"
  }
];

export function ProductManagementPage() {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);

  const handleTicketMove = (updatedTickets: Ticket[]) => {
    setTickets(updatedTickets);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Product Management</h1>
        <p className="text-muted-foreground">
          Track tickets, features, and roadmap for My Jarvis development
        </p>
      </div>
      
      <KanbanBoard tickets={tickets} onTicketMove={handleTicketMove} />
    </div>
  );
}