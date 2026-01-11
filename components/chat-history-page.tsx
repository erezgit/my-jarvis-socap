"use client";

import { useState } from "react";
import { Search, Calendar, Clock, MessageSquare } from "lucide-react";

// Mock chat sessions data
const mockSessions = [
  {
    id: "1",
    title: "Onboarding System Design",
    timestamp: "2024-12-18 14:30",
    preview: "Discussing conversational onboarding with personality assessment...",
    messages: 42,
    duration: "45 min"
  },
  {
    id: "2",
    title: "Mobile Architecture Planning",
    timestamp: "2024-12-18 10:15",
    preview: "Analyzing CopilotKit mobile support and responsive design strategies...",
    messages: 38,
    duration: "35 min"
  },
  {
    id: "3",
    title: "KB Separation from Main App",
    timestamp: "2024-12-17 16:45",
    preview: "Creating separate knowledge base project for internal documentation...",
    messages: 56,
    duration: "1h 10min"
  },
  {
    id: "4",
    title: "Chat Persistence Implementation",
    timestamp: "2024-12-17 09:00",
    preview: "Working on ticket 87 - implementing chat history persistence...",
    messages: 67,
    duration: "1h 25min"
  },
  {
    id: "5",
    title: "Progressive Feature Discovery",
    timestamp: "2024-12-16 15:20",
    preview: "Designing ticket 92 - progressive feature discovery system...",
    messages: 29,
    duration: "30 min"
  }
];

export function ChatHistoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSession, setSelectedSession] = useState<string | null>(null);

  const filteredSessions = mockSessions.filter(session =>
    session.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    session.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-full">
      {/* Sessions List */}
      <div className="w-96 border-r bg-card/50">
        <div className="p-4 border-b">
          <h1 className="text-xl font-semibold text-foreground mb-4">Chat History</h1>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Sessions List */}
        <div className="overflow-y-auto">
          {filteredSessions.map((session) => (
            <button
              key={session.id}
              onClick={() => setSelectedSession(session.id)}
              className={`w-full text-left p-4 border-b transition-colors hover:bg-accent/50 ${
                selectedSession === session.id ? "bg-accent" : ""
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-semibold text-sm text-foreground truncate pr-2">
                  {session.title}
                </h3>
                <span className="text-xs text-muted-foreground whitespace-nowrap">
                  {session.timestamp.split(" ")[1]}
                </span>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                {session.preview}
              </p>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {session.timestamp.split(" ")[0]}
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare className="w-3 h-3" />
                  {session.messages}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {session.duration}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Content */}
      <div className="flex-1 bg-background">
        {selectedSession ? (
          <div className="h-full flex flex-col">
            {/* Header */}
            <div className="p-4 border-b">
              <h2 className="text-lg font-semibold text-foreground">
                {mockSessions.find(s => s.id === selectedSession)?.title}
              </h2>
              <p className="text-sm text-muted-foreground">
                {mockSessions.find(s => s.id === selectedSession)?.timestamp}
              </p>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-8 overflow-y-auto">
              <div className="max-w-3xl mx-auto space-y-6">
                {/* Mock Messages */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold">
                    U
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground">
                      Let's work on the onboarding system. What do you think about a conversational approach?
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-xs font-semibold text-primary-foreground">
                    J
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground">
                      A conversational onboarding would be excellent! We could ask about their name, work, and passions, 
                      then use that to create a personality profile based on the Big Five model. This would help us 
                      personalize their entire Jarvis experience.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold">
                    U
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground">
                      Yes, and make it voice-first. People should feel like they're having a real conversation.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-xs font-semibold text-primary-foreground">
                    J
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground">
                      Perfect! Voice conversation makes it natural and engaging. We'll implement a self-guided approach 
                      where Jarvis reads an implementation plan and users check off steps as they complete them. 
                      This teaches them the Jarvis methodology while onboarding.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t bg-muted/20">
              <p className="text-xs text-muted-foreground text-center">
                Session replay - {mockSessions.find(s => s.id === selectedSession)?.messages} messages
              </p>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                Select a conversation to view its history
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}