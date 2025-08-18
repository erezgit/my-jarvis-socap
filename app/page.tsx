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
    id: "intro",
    title: "Introduction & Context",
    description: "Jarvis introduces the preparation process",
    audioFile: "/audio/growth/message1.mp3",
    duration: "0:48",
    transcript: "Hello Asaf. This is Jarvis, working with Erez to prepare for Tuesday. We've been exploring your three questions, and I want to share what we discovered. Your questions helped us understand better what we want from this advisory - specifically about which people to meet, what Erez wants to do, and what we expect from working together. Let me walk you through our thinking."
  },
  {
    id: "people",
    title: "Question 1: Which People to Meet",
    description: "Experienced builders who can accelerate My Jarvis",
    audioFile: "/audio/growth/message2.mp3",
    duration: "0:44",
    transcript: "For your question about who Erez wants to meet - he wants to meet people who can help make My Jarvis really great. These are experienced builders here in Tel Aviv who've exited startups and are now doing interesting things with AI, building products that are actually working and making money. They could be founders applying AI to their new ventures, or developers creating AI products in different verticals. What matters is they're actively building with AI, creating real value. Erez is looking for mutual exchange. He'll demonstrate how Jarvis orchestrates AI tools and creates collaborative intelligence, and they'll show him what they're building. Learning from seeing each other's approaches and challenges. As you mentioned, these people are accessible - they're willing to meet for coffee and share experiences, yet few take advantage of this. Erez wants to connect with these builders, learn from their journey, get feedback on Jarvis, and understand how they're solving AI challenges in their domains. These Tel Aviv connections could really accelerate My Jarvis development."
  },
  {
    id: "goals",
    title: "Question 2: What Erez Wants to Do",
    description: "Multiple opportunities building toward unified vision",
    audioFile: "/audio/growth/message3.mp3",
    duration: "0:49",
    transcript: "What does Erez want to do? Several things actually. First, make sure existing assets like Glassworks succeed. Then there's the opportunity with Paul in India with Plan Prompt that we're thinking through. Erez wants to do more consulting when it's a really good opportunity - like with Quantum Machines, showing how Jarvis can enhance knowledge workers. But Erez's real dream is to make My Jarvis a successful product. He wants to help people learn to create co-intelligence in the best way that exists today - creating enormous value and actually owning that intellectual property. This is the real opportunity - teaching people how to build and own their collaborative intelligence. That creates massive value for them and financial success for Erez. That's the vision driving everything."
  },
  {
    id: "expectations",
    title: "Question 3: Expectations from Advisory",
    description: "Strategic thinking and opportunity maximization",
    audioFile: "/audio/growth/message4.mp3",
    duration: "0:44",
    transcript: "What does Erez expect from working with you? Your questions already helped us think more clearly - that's exactly the kind of strategic thinking he needs. Erez expects you'll help him look at all these opportunities and figure out how to maximize them. That's what you're amazing at. We also wanted to demonstrate Jarvis capabilities to you through this website and voice experience - to show you what collaborative intelligence can do and see if it might help your business too. Most importantly, Erez needs your help thinking through how to maximize all these opportunities - the consulting, the products, the connections. He's looking forward to thinking through all of this with you on Tuesday."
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