"use client";

import { useState, useEffect } from "react";
import { Menu, X, ChevronRight, Target, User, Briefcase, Network, ClipboardList, Play, Pause, Volume2, Home, ChevronDown, ChevronUp, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { JarvisOrb } from "@/components/jarvis-orb";
import { Slider } from "@/components/ui/slider";
import { WrittenAnswersPage, AboutJarvisPage, HowWeMadeThisPage } from "@/components/page-components";

// Voice messages for the homepage
const voiceMessages = [
  {
    id: "intro",
    title: "Introduction & Context",
    description: "Jarvis introduces the preparation process",
    audioFile: "/message1.mp3",
    duration: "0:48",
    transcript: "Hello Asaf. This is Jarvis, working with Erez to prepare for Tuesday. We've been exploring your three questions, and I want to share what we discovered. Your questions helped us understand better what we want from this advisory - specifically about which people to meet, what Erez wants to do, and what we expect from working together. Let me walk you through our thinking."
  },
  {
    id: "people",
    title: "Which People to Meet",
    description: "Two types of people - clients for Jarvis and entrepreneurs to learn from",
    audioFile: "/message2.mp3",
    duration: "0:51",
    transcript: "Your first question - who should Erez meet? Two types of people emerged. First, individuals with resources who could benefit from having Jarvis as their personal AI intelligence system. People who want an AI partner that remembers everything, documents everything, and can be their strategic consultant, application builder, financial manager - whatever they need. We can sit with them and configure Jarvis to their specific needs. These are people who can afford to pay significant amounts for this personalized setup and ongoing support. Second type - successful entrepreneurs who've already built companies. Not to sell them anything, but to learn from them. People who've done this before and can share their experience. We don't know exactly who these people are yet, but that's part of what we'll figure out together."
  },
  {
    id: "goals",
    title: "Things I Want to Do",
    description: "Glassworks, Plan Prompt, consulting, and the My Jarvis dream",
    audioFile: "/message3.mp3",
    duration: "0:49",
    transcript: "What does Erez want to do? Several things actually. First, make sure existing assets like Glassworks succeed. Then there's the opportunity with Paul in India with Plan Prompt that we're thinking through. I want to do more consulting when it's a really good opportunity - like with Yonatan, showing how Jarvis can enhance knowledge workers and help them achieve more with this collaborative intelligence framework. But my real dream is to make My Jarvis a successful product. That's what I'm investing everything into. Everything else - the consulting, the development work, using Jarvis daily - it all builds toward that vision. I want to maximize all these opportunities while building great connections with people I'll enjoy working with, collaborating with, and learning from."
  },
  {
    id: "expectations",
    title: "Expectations from This Advisory",
    description: "How you can help maximize opportunities and experience Jarvis",
    audioFile: "/message4.mp3",
    duration: "0:44",
    transcript: "What do we expect from working together? Your questions already helped us think more clearly - that's exactly the kind of strategic thinking we need. We expect you'll help us look at all these opportunities and figure out how to maximize them. That's what you're amazing at. We also wanted to demonstrate Jarvis capabilities to you through this website and voice experience - to show you what collaborative intelligence can do and see if it might help your business too. Most importantly, we need your help thinking through how to maximize all these opportunities - the consulting, the products, the connections. Looking forward to thinking through all of this with you on Tuesday. See you then."
  }
];

// Pages for the knowledge base
const pages = [
  {
    id: "voice-home",
    title: "Voice Experience",
    icon: Volume2,
    isVoicePage: true
  },
  {
    id: "written-answers",
    title: "Written Answers",
    icon: FileText,
    isWrittenAnswers: true
  },
  {
    id: "about-jarvis",
    title: "About Jarvis",
    icon: Target,
    isAboutJarvis: true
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
  const [audioElements, setAudioElements] = useState<{ [key: string]: HTMLAudioElement }>({});
  const [progress, setProgress] = useState<{ [key: string]: number }>({});
  const [duration, setDuration] = useState<{ [key: string]: number }>({});
  const [currentTime, setCurrentTime] = useState<{ [key: string]: number }>({});
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const updateProgress = () => {
      Object.entries(audioElements).forEach(([id, audio]) => {
        if (!audio.paused) {
          setCurrentTime(prev => ({ ...prev, [id]: audio.currentTime }));
          setProgress(prev => ({ ...prev, [id]: (audio.currentTime / audio.duration) * 100 }));
        }
      });
    };

    const interval = setInterval(updateProgress, 100);
    return () => clearInterval(interval);
  }, [audioElements]);

  const handlePlayPause = (message: typeof voiceMessages[0]) => {
    const audioId = message.id;
    
    let audio = audioElements[audioId];
    if (!audio) {
      // Only create Audio object on client side
      if (typeof window !== 'undefined') {
        try {
          audio = new Audio(message.audioFile);
          audio.addEventListener('ended', () => {
            setPlayingId(null);
            setProgress(prev => ({ ...prev, [audioId]: 0 }));
            setCurrentTime(prev => ({ ...prev, [audioId]: 0 }));
          });
          audio.addEventListener('loadedmetadata', () => {
            setDuration(prev => ({ ...prev, [audioId]: audio.duration }));
          });
          audio.addEventListener('error', (e) => {
            console.error('Error loading audio:', e);
            setPlayingId(null);
          });
          setAudioElements(prev => ({ ...prev, [audioId]: audio }));
        } catch (error) {
          console.error('Error creating audio element:', error);
          return;
        }
      } else {
        return;
      }
    }

    if (playingId === audioId) {
      audio.pause();
      setPlayingId(null);
    } else {
      if (playingId && audioElements[playingId]) {
        audioElements[playingId].pause();
      }
      audio.play().catch(error => {
        console.error('Error playing audio:', error);
        setPlayingId(null);
      });
      setPlayingId(audioId);
    }
  };

  const handleSeek = (audioId: string, value: number[]) => {
    const audio = audioElements[audioId];
    if (audio) {
      const newTime = (value[0] / 100) * audio.duration;
      audio.currentTime = newTime;
      setCurrentTime(prev => ({ ...prev, [audioId]: newTime }));
      setProgress(prev => ({ ...prev, [audioId]: value[0] }));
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
                      disabled={!audioElements[message.id]}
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
        Continue to written answers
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
    if (selectedPage.id === 'about-jarvis') {
      return <AboutJarvisPage onNavigate={handleNavigate} />;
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
          <h1 className="font-semibold text-lg text-primary">Growth Consulting</h1>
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
            <h2 className="font-semibold text-lg text-primary">Growth Consulting</h2>
            <p className="text-sm text-muted-foreground mt-1">Advisory with Asaf Frumerman</p>
          </div>
          <nav className="flex-1 p-4 space-y-1">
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