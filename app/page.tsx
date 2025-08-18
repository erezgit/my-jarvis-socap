"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronRight, Target, User, Briefcase, Network, ClipboardList, Play, Pause, Volume2, Home, ChevronDown, ChevronUp, FileText, Brain } from "lucide-react";
import { cn } from "@/lib/utils";
import { JarvisOrb } from "@/components/jarvis-orb";
import { Slider } from "@/components/ui/slider";
import { WrittenAnswersPage, AboutJarvisPage, IsraeliAILeadersPage } from "@/components/page-components";
import { HowWeMadeThisPage } from "@/components/how-we-made-this";
import { StrategicConsultantPage } from "@/components/strategic-consultant";

// Voice messages for the homepage
const voiceMessages = [
  {
    id: "people",
    title: "Question 1: Which People to Meet",
    description: "Strategic learning from AI pioneers and builders",
    audioFile: "/audio/growth/message1.mp3",
    duration: "0:51",
    transcript: "Hi Asaf. Let me answer your first question about who I want to meet. But with an important reframe. I'm not looking for consulting clients. I'm gathering intelligence to build a hundred million dollar AI orchestration platform. I need to learn from three categories of people. First, the Validators. People like Harrison Chase from LangChain who understand AI memory systems better than anyone. Or Michael from Cursor who's figured out AI pair programming economics. These conversations validate or challenge my core assumptions about Jarvis. Second, the Amplifiers. Leaders who could take Jarvis to massive scale. Think Des Traynor from Intercom who's deployed AI across thousands of companies. Or platform owners who might integrate what we're building. Third, the Visionaries. Researchers and thinkers five years ahead. People at DeepMind, Anthropic, or unconventional builders like George Hotz. Each meeting is strategic intelligence gathering that de-risks our massive opportunity."
  },
  {
    id: "goals",
    title: "Question 2: What I Want from Meetings",
    description: "Strategic intelligence that de-risks the opportunity",
    audioFile: "/audio/growth/message2.mp3",
    duration: "0:49",
    transcript: "Your second question. What do I want from these meetings? I want strategic intelligence that saves us months of wrong directions. First, technical validation. When I sit with Harrison Chase, I need to know if our approach to AI memory is fundamentally sound or if we're building on quicksand. Second, economic insights. The Cursor team has figured out how to charge for AI that actually makes money. I need those unit economics. Third, failure lessons. The team from Humane AI Pin knows exactly why voice interfaces fail. That knowledge is gold. Fourth, scaling patterns. How does AI go from demo to production? What breaks at ten thousand users? At a million? And here's the key, Asaf. I'm not asking for advice. I'm comparing notes with peers who are solving similar problems from different angles. We're exploring the frontier together. Each conversation fills in a piece of the puzzle. And because I bring Jarvis to these meetings, showing it in action, the dynamic shifts. They see something they want. Suddenly we're discussing partnerships, integrations, maybe even acquisition."
  },
  {
    id: "expectations",
    title: "Question 3: My Expectations",
    description: "Live demonstrations and transformative learning",
    audioFile: "/audio/growth/message3.mp3",
    duration: "0:44",
    transcript: "Now for your third question about expectations. Here's what makes these meetings different. I don't just talk about Jarvis. I use it. Imagine I'm meeting with Amjad from Replit. Mid conversation, I pull up my laptop and say watch this. Jarvis helps me navigate our discussion in real time. It pulls up relevant research, suggests questions I haven't thought of, synthesizes insights as we talk. Suddenly I'm not another AI entrepreneur with a pitch deck. I'm the guy who actually uses AI as a thinking partner. The conversation transforms. They start imagining what Jarvis could do for them. Could it help Replit users learn to code faster? Could it be the interface layer they've been missing? The meeting shifts from nice to meet you to how can I get access to this? And that's the expectation. Not that every meeting leads to a deal. But that every meeting teaches me something crucial while demonstrating something valuable. We're building relationships and knowledge simultaneously. Creating a network effect where each conversation makes the next one richer."
  },
  {
    id: "strategic",
    title: "The Strategic Value",
    description: "Why this intelligence gathering approach matters",
    audioFile: "/audio/growth/message4.mp3",
    duration: "0:48",
    transcript: "Asaf, let me connect this to the bigger picture. The twenty million dollar opportunity we discussed. Every one of these meetings de-risks that path. Knowledge gaps are our biggest threat. We don't know what we don't know about AI orchestration at scale. These conversations fill those gaps systematically. Think about it from your activist investor perspective. Information asymmetry creates opportunity. While competitors are guessing, we're learning directly from people who've already solved pieces of the puzzle. The network effects are powerful. Meet Harrison Chase, he introduces us to three other LangChain ecosystem leaders. Meet someone from Anthropic, suddenly we're connected to the safety and alignment community. Each relationship becomes company value. When we eventually raise funds or explore acquisition, these connections are part of what buyers acquire. They're not just buying our code. They're buying our position in the AI ecosystem. That's why this isn't networking. It's strategic intelligence gathering. And Jarvis itself is the perfect demonstration vehicle. We're not telling people about the future. We're showing them it's already here."
  }
];

// Pages for the knowledge base
const pages = [
  {
    id: "voice-home",
    title: "Welcome to Jarvis",
    icon: Volume2,
    isVoicePage: true
  },
  {
    id: "written-answers",
    title: "First Meeting Preparation",
    icon: FileText,
    isWrittenAnswers: true
  },
  {
    id: "israeli-ai-leaders",
    title: "Tel Aviv AI Leaders",
    icon: User,
    isIsraeliLeaders: true
  },
  {
    id: "about-jarvis",
    title: "About Jarvis",
    icon: Target,
    isAboutJarvis: true
  },
  {
    id: "strategic-consultant",
    title: "Jarvis as Strategic Consultant",
    icon: Brain,
    isStrategicConsultant: true
  },
  {
    id: "how-we-made-this",
    title: "How We Made This",
    icon: Briefcase,
    isHowWeMadeThis: true
  }
];

function VoiceHomePage({ onNavigate }: { onNavigate: (pageId: string) => void }) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [progress, setProgress] = useState<{ [key: string]: number }>({});
  const [duration, setDuration] = useState<{ [key: string]: number }>({});
  const [currentTime, setCurrentTime] = useState<{ [key: string]: number }>({});
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Handle audio playback with useEffect (Plan Prompt pattern)
  useEffect(() => {
    // Clear any existing audio and interval
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
      progressIntervalRef.current = null;
    }

    // Find the currently playing message
    const currentMessage = voiceMessages.find(msg => msg.id === playingId);
    if (!currentMessage) {
      return;
    }

    // Create and play the audio
    audioRef.current = new Audio(currentMessage.audioFile);
    
    audioRef.current.addEventListener('loadedmetadata', () => {
      if (audioRef.current) {
        setDuration(prev => ({ ...prev, [currentMessage.id]: audioRef.current!.duration }));
      }
    });

    audioRef.current.addEventListener('ended', () => {
      setPlayingId(null);
      setProgress(prev => ({ ...prev, [currentMessage.id]: 0 }));
      setCurrentTime(prev => ({ ...prev, [currentMessage.id]: 0 }));
    });

    audioRef.current.play().catch(e => {
      console.error('Error playing audio:', e);
      setPlayingId(null);
    });

    // Update progress
    progressIntervalRef.current = setInterval(() => {
      if (audioRef.current && !audioRef.current.paused) {
        setCurrentTime(prev => ({ ...prev, [currentMessage.id]: audioRef.current!.currentTime }));
        setProgress(prev => ({ ...prev, [currentMessage.id]: (audioRef.current!.currentTime / audioRef.current!.duration) * 100 }));
      }
    }, 100);

    // Cleanup function
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
    };
  }, [playingId]);

  const handlePlayPause = (message: typeof voiceMessages[0]) => {
    if (playingId === message.id) {
      // Stop playing
      setPlayingId(null);
    } else {
      // Start playing this message
      setPlayingId(message.id);
    }
  };

  const handleSeek = (messageId: string, value: number[]) => {
    if (audioRef.current && playingId === messageId) {
      const newTime = (value[0] / 100) * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setCurrentTime(prev => ({ ...prev, [messageId]: newTime }));
      setProgress(prev => ({ ...prev, [messageId]: value[0] }));
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-8">
      {/* Jarvis Logo */}
      <div className="mb-8 flex flex-col items-center">
        <div className="mb-6 shadow-xl rounded-full">
          <JarvisOrb size="medium" />
        </div>
        <h1 className="text-2xl font-semibold text-primary mb-2">Growth Advisory Project</h1>
        <div className="text-sm text-muted-foreground text-center space-y-1">
          <p>Strategic Advisor: Asaf Frumerman</p>
          <p>Seeker: Erez Fern</p>
          <p>AI Partner: Jarvis</p>
        </div>
      </div>

      {/* Voice Messages */}
      <div className="w-full max-w-md space-y-4 mb-8">
        {voiceMessages.map((message) => {
          const isPlaying = playingId === message.id;
          
          return (
            <div
              key={message.id}
              className={cn(
                "w-full rounded-lg border transition-all duration-200",
                "hover:shadow-lg hover:border-primary/50",
                isPlaying && "bg-primary/5 border-primary shadow-md"
              )}
            >
              <div 
                className="p-6 flex items-start gap-4 cursor-pointer"
                onClick={() => handlePlayPause(message)}
              >
                <div className={cn(
                  "flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center",
                  "bg-primary/10 text-primary transition-all",
                  isPlaying && "bg-primary text-primary-foreground animate-pulse"
                )}>
                  {isPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5 ml-0.5" />
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold text-foreground">
                      {message.title}
                    </h3>
                    <span className="text-xs text-muted-foreground ml-2">
                      {formatTime(currentTime[message.id] || 0)} / {formatTime(duration[message.id] || 0)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {message.description}
                  </p>
                  
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <Slider
                      value={[progress[message.id] || 0]}
                      onValueChange={(value) => handleSeek(message.id, value)}
                      max={100}
                      step={0.1}
                      className="w-full"
                      disabled={playingId !== message.id}
                      onClick={(e) => e.stopPropagation()}
                    />
                    <div className="flex items-center justify-between">
                      {isPlaying && (
                        <div className="flex items-center gap-2">
                          <Volume2 className="w-4 h-4 text-primary animate-pulse" />
                          <span className="text-xs text-primary">Playing...</span>
                        </div>
                      )}
                      {!isPlaying && <div />}
                      
                      {/* Transcript Toggle Button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedId(expandedId === message.id ? null : message.id);
                        }}
                        className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                      >
                        <FileText className="w-3 h-3" />
                        <span>Transcript</span>
                        {expandedId === message.id ? (
                          <ChevronUp className="w-3 h-3" />
                        ) : (
                          <ChevronDown className="w-3 h-3" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Expandable Transcript */}
              {expandedId === message.id && (
                <div className="mx-6 mb-6 p-4 bg-muted/50 rounded-lg border border-border">
                  <p className="text-sm text-foreground leading-relaxed">
                    {message.transcript}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Navigation Link */}
      <button
        onClick={() => onNavigate('written-answers')}
        className="text-sm text-primary hover:underline flex items-center gap-1"
      >
        Continue to meeting preparation
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Footer */}
      <div className="mt-12 text-center">
        <p className="text-sm text-muted-foreground">
          Experience the future of collaborative intelligence
        </p>
        <p className="text-xs text-muted-foreground mt-2">
          Created with Jarvis • Demonstrating AI orchestration in action
        </p>
      </div>
    </div>
  );
}

export default function HomePage() {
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
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const handleNavigate = (pageId: string) => {
    const page = pages.find(p => p.id === pageId);
    if (page) {
      setSelectedPage(page);
      // Scroll to top after state update
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 0);
    }
  };

  // Function to render the current page content
  const renderPageContent = () => {
    if (selectedPage.id === 'voice-home') {
      return <VoiceHomePage onNavigate={handleNavigate} />;
    }
    if (selectedPage.id === 'written-answers') {
      return <WrittenAnswersPage onNavigate={handleNavigate} />;
    }
    if (selectedPage.id === 'israeli-ai-leaders') {
      return <IsraeliAILeadersPage onNavigate={handleNavigate} />;
    }
    if (selectedPage.id === 'about-jarvis') {
      return <AboutJarvisPage onNavigate={handleNavigate} />;
    }
    if (selectedPage.id === 'strategic-consultant') {
      return <StrategicConsultantPage onNavigate={handleNavigate} />;
    }
    if (selectedPage.id === 'how-we-made-this') {
      return <HowWeMadeThisPage onNavigate={handleNavigate} />;
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header - Always visible on mobile */}
      <div className="lg:hidden sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
        <div className="flex items-center justify-between px-4 h-14">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 hover:bg-accent rounded-md transition-colors"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <h1 className="font-semibold text-lg text-primary">Strategic Learning & Intelligence</h1>
          <div className="w-11" />
        </div>
      </div>

      {/* Mobile Menu Overlay */}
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
                      // Scroll handled by handleNavigate
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: 'instant' });
                      }, 0);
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
                      <ChevronRight className="h-4 w-4 ml-auto flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Desktop Layout */}
      <div className="hidden lg:flex h-screen">
        {/* Sidebar - Always visible on desktop */}
        <div className="w-64 bg-card border-r flex flex-col">
          <div className="p-6 border-b">
            <h2 className="font-semibold text-lg text-primary">Strategic Learning & Intelligence</h2>
            <p className="text-sm text-muted-foreground mt-1">Advisory with Asaf Frumerman</p>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            {pages.map((page) => {
              const Icon = page.icon;
              return (
                <button
                  key={page.id}
                  onClick={() => {
                    setSelectedPage(page);
                    // Scroll to top after state update
                    setTimeout(() => {
                      window.scrollTo({ top: 0, behavior: 'instant' });
                    }, 0);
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
                    <ChevronRight className="h-4 w-4 ml-auto flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
        
        {/* Main Content Area - Desktop */}
        <div className="flex-1 overflow-y-auto">
          {renderPageContent()}
        </div>
      </div>

      {/* Mobile Content - Below header */}
      <div className="lg:hidden">
        {renderPageContent()}
      </div>
    </div>
  );
}