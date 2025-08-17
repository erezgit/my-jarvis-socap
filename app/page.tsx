"use client";

import { useState, useEffect } from "react";
import { Menu, X, ChevronRight, Target, User, Briefcase, Network, ClipboardList } from "lucide-react";
import { cn } from "@/lib/utils";

const pages = [
  {
    id: "advisory-overview",
    title: "Advisory Overview",
    icon: Target,
    content: {
      title: "Growth Advisory Opportunity",
      sections: [
        {
          heading: "Current Situation",
          items: [
            "Jarvis Project - AI orchestration platform nearing beta release",
            "Glassworks - Ongoing negotiation about role and equity position",
            "Plan Prompt - Joint venture with Ariel and Paul (percentages under negotiation)",
            "Quantum Machines - Consulting opportunity with potential full-time position",
            "Open Market - Unexplored opportunities requiring networking"
          ]
        },
        {
          heading: "Key Decision Points",
          items: [
            "Whether to stay with Glassworks and in what capacity",
            "How to negotiate optimal terms with Glassworks",
            "Percentage allocation in Plan Prompt venture",
            "Whether to pursue full-time role at Quantum Machines",
            "How to balance multiple opportunities vs. focusing on one"
          ]
        },
        {
          heading: "Success Metrics",
          items: [
            "Clear decision framework for evaluating opportunities",
            "Active networking pipeline established",
            "Strategic clarity on Glassworks negotiation",
            "Optimized equity/role positions across ventures",
            "Path to $20M+ value creation identified"
          ]
        }
      ]
    }
  },
  {
    id: "asaf-profile",
    title: "Asaf Frumerman",
    icon: User,
    content: {
      title: "Asaf Frumerman - Advisor Profile",
      sections: [
        {
          heading: "Professional Background",
          items: [
            "Partner at Brosh Capital Partners (Since 2013)",
            "Focus: Activist investing in Israeli and Israeli-related companies",
            "Specialization: Distressed corporate bonds and special situation equities",
            "Previous: Analyst at The Dragon Variation Fund",
            "Previous: Consultant at Ernst & Young (Israel)"
          ]
        },
        {
          heading: "Investment Philosophy",
          items: [
            "Companies with distressed situations due to poor management",
            "Weak corporate governance opportunities",
            "Liquidity difficulties that create value opportunities",
            "Temporary business issues that can be resolved",
            "Taking significant stakes to influence positive change"
          ]
        },
        {
          heading: "Advisory Value",
          items: [
            "Deal Structuring - Experience negotiating significant stakes",
            "Opportunity Assessment - Identifying undervalued situations",
            "Strategic Positioning - Maximizing leverage in negotiations",
            "Network Access - Connections to Israeli tech and investment community",
            "Exit Strategy - Experience with value realization and exit planning"
          ]
        }
      ]
    }
  },
  {
    id: "opportunities",
    title: "Opportunities",
    icon: Briefcase,
    content: {
      title: "Active Opportunities",
      sections: [
        {
          heading: "To be documented",
          items: [
            "Jarvis Project details",
            "Glassworks negotiation status",
            "Plan Prompt partnership structure",
            "Quantum Machines opportunity",
            "Other emerging opportunities"
          ]
        }
      ]
    }
  },
  {
    id: "networking",
    title: "Networking",
    icon: Network,
    content: {
      title: "Networking Strategy",
      sections: [
        {
          heading: "Asaf's Core Advice",
          items: [
            "Go and meet with people",
            "Network actively to discover opportunities",
            "You're ready now - have product and understand core value proposition",
            "Core capability: AI orchestration creating massive business value"
          ]
        }
      ]
    }
  },
  {
    id: "meeting-prep",
    title: "Meeting Preparation",
    icon: ClipboardList,
    content: {
      title: "Asaf's Three Strategic Questions - Answered",
      sections: [
        {
          heading: "1. Which People Are Relevant to Meet?",
          items: [
            "Category A: Premium Consulting Clients",
            "• CEOs/Executives of 50-500 person companies drowning in AI complexity",
            "• Value: Teach AI orchestration for $10-50K/month",
            "• Purpose: Immediate revenue + validation + case studies",
            "",
            "Category B: Successful AI Entrepreneurs",
            "• Founders who've built $100M+ AI companies",
            "• Already financially successful, doing 'crazy things' with AI",
            "• Purpose: Peer learning, partnerships, scaling insights",
            "",
            "NOT Looking For: Random investors, generic networkers, money without strategic value"
          ]
        },
        {
          heading: "2. What Do You Want?",
          items: [
            "The Mission: Democratizing AI Intelligence Ownership",
            "• Enable ownership of AI-generated intellectual property",
            "• Build infrastructure for proprietary AI knowledge systems",
            "• Create the ownership layer between users and AI",
            "",
            "Surface Goals:",
            "• Recognition as the AI orchestration expert",
            "• Financial freedom ($20M → $100M → $1B pathway)",
            "• Build lasting impact in AI industry",
            "",
            "Business Opportunity:",
            "• Enterprises need proprietary AI systems, not shared models",
            "• Knowledge workers want to own their AI workflows",
            "• Data sovereignty and IP control in the AI age",
            "• Think 'GitHub for AI intelligence' - version control for thinking"
          ]
        },
        {
          heading: "3. What Do You Expect from Advisory?",
          items: [
            "Tactical Expectations:",
            "• IP Protection Strategy - what to share vs. protect",
            "• People Prioritization - analyze and rank networking targets",
            "• Scale Strategy - path from $20M to potentially $1B",
            "• Deal Structuring - leveraging activist investor expertise",
            "",
            "Strategic Expectations:",
            "• Continuous refinement of approach",
            "• Israeli tech ecosystem navigation",
            "• Growth acceleration insights",
            "",
            "Meta-Expectation:",
            "• Asaf experiencing Jarvis through this preparation",
            "• Demonstrating AI orchestration value in real-time",
            "• Showing how Jarvis could transform his business",
            "• Original goal: help Asaf maximize with AI"
          ]
        },
        {
          heading: "Key Breakthrough from This Exercise",
          items: [
            "Your three questions catalyzed profound discoveries:",
            "",
            "• Identity Clarity: Former champion swimmer mentality - only show up when ready to win",
            "• Mission Discovery: Building the ownership infrastructure for AI intelligence",
            "• Strategy Insight: Don't need everyone, need specific high-value connections",
            "• Meta-Demonstration: Using Jarvis to prepare IS the product demo",
            "",
            "'This is one of our biggest moments' - These questions already delivered more value than expected"
          ]
        }
      ]
    }
  }
];

export default function Home() {
  const [selectedPage, setSelectedPage] = useState(pages[0]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when menu is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="flex items-center justify-between px-4 h-14">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 hover:bg-accent rounded-md transition-colors"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <h1 className="font-semibold text-lg">Growth KB</h1>
          <div className="w-9" /> {/* Spacer for centering */}
        </div>
      </div>

      {/* Mobile Menu Overlay - Higher z-index than header */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-background/80 backdrop-blur-sm fade-in" onClick={() => setMobileMenuOpen(false)}>
          <div 
            className="fixed inset-0 left-0 w-72 bg-card border-r shadow-xl overflow-y-auto slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b">
              <h2 className="font-semibold text-lg text-primary">Growth Knowledge Base</h2>
              <p className="text-sm text-muted-foreground mt-1">Advisory with Asaf Frumerman</p>
            </div>
            <nav className="p-4 space-y-1">
              {pages.map((page) => {
                const Icon = page.icon;
                return (
                  <button
                    key={page.id}
                    onClick={() => {
                      setSelectedPage(page);
                      setMobileMenuOpen(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-left",
                      selectedPage.id === page.id
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-accent"
                    )}
                  >
                    <Icon className="h-4 w-4 flex-shrink-0" />
                    <span className="text-sm font-medium">{page.title}</span>
                    {selectedPage.id === page.id && (
                      <ChevronRight className="h-4 w-4 ml-auto" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 border-r bg-card min-h-screen sticky top-0">
          <div className="p-6 border-b">
            <h2 className="font-semibold text-xl text-primary">Growth KB</h2>
            <p className="text-sm text-muted-foreground mt-1">Strategic Advisory</p>
          </div>
          <nav className="p-4 space-y-1">
            {pages.map((page) => {
              const Icon = page.icon;
              return (
                <button
                  key={page.id}
                  onClick={() => setSelectedPage(page)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-left",
                    selectedPage.id === page.id
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-accent"
                  )}
                >
                  <Icon className="h-4 w-4 flex-shrink-0" />
                  <span className="text-sm font-medium">{page.title}</span>
                  {selectedPage.id === page.id && (
                    <ChevronRight className="h-4 w-4 ml-auto" />
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-8 max-w-4xl mx-auto w-full">
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
                {selectedPage.content.title}
              </h1>
              <div className="h-1 w-20 bg-primary mt-2 rounded-full" />
            </div>

            {selectedPage.content.sections.map((section, idx) => (
              <div key={idx} className="space-y-3">
                <h2 className="text-lg lg:text-xl font-semibold text-foreground">
                  {section.heading}
                </h2>
                <ul className="space-y-2">
                  {section.items.map((item, itemIdx) => (
                    <li 
                      key={itemIdx}
                      className="flex items-start gap-2 text-sm lg:text-base text-foreground/80"
                    >
                      <span className="text-primary mt-1.5 flex-shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Mobile-optimized card for key info */}
            {selectedPage.id === "advisory-overview" && (
              <div className="mt-8 p-4 lg:p-6 bg-primary/10 border border-primary/20 rounded-lg">
                <h3 className="font-semibold text-primary mb-2">Goal</h3>
                <p className="text-sm lg:text-base text-foreground/80">
                  Leverage weekly advisory sessions to make strategic decisions that could lead to <span className="font-semibold text-primary">$20M+ in value creation</span> within the next year.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}