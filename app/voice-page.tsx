"use client";

import { useState } from "react";
import { Play, Pause, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface VoiceMessage {
  id: string;
  title: string;
  description: string;
  audioFile: string;
  duration: string;
}

const voiceMessages: VoiceMessage[] = [
  {
    id: "welcome",
    title: "Welcome to Collaborative Intelligence",
    description: "Introduction to Jarvis and how we work together",
    audioFile: "/voice-message-1.mp3",
    duration: "1:02"
  },
  {
    id: "answers",
    title: "Your Three Questions Answered",
    description: "Strategic insights discovered through our exercise",
    audioFile: "/voice-message-2.mp3",
    duration: "1:05"
  },
  {
    id: "opportunity",
    title: "The Meta-Opportunity",
    description: "What this means for you and your portfolio",
    audioFile: "/voice-message-3.mp3",
    duration: "1:03"
  }
];

export default function VoicePage() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [audioElements, setAudioElements] = useState<{ [key: string]: HTMLAudioElement }>({});

  const handlePlayPause = (message: VoiceMessage) => {
    const audioId = message.id;
    
    // Get or create audio element
    let audio = audioElements[audioId];
    if (!audio) {
      audio = new Audio(message.audioFile);
      audio.addEventListener('ended', () => {
        setPlayingId(null);
      });
      setAudioElements(prev => ({ ...prev, [audioId]: audio }));
    }

    // Handle play/pause
    if (playingId === audioId) {
      audio.pause();
      setPlayingId(null);
    } else {
      // Pause any currently playing audio
      if (playingId && audioElements[playingId]) {
        audioElements[playingId].pause();
      }
      audio.play();
      setPlayingId(audioId);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-8">
      {/* Jarvis Logo */}
      <div className="mb-8 flex flex-col items-center">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full shadow-lg mb-6 animate-pulse" />
        <h1 className="text-2xl font-semibold text-primary mb-2">Growth Advisory Project</h1>
        <div className="text-sm text-muted-foreground text-center space-y-1">
          <p>Strategic Advisor: Asaf Frumerman</p>
          <p>Seeker: Erez Fern</p>
          <p>AI Partner: Jarvis</p>
        </div>
      </div>

      {/* Voice Messages */}
      <div className="w-full max-w-md space-y-4">
        {voiceMessages.map((message) => {
          const isPlaying = playingId === message.id;
          
          return (
            <button
              key={message.id}
              onClick={() => handlePlayPause(message)}
              className={cn(
                "w-full p-6 rounded-lg border transition-all duration-200",
                "hover:shadow-lg hover:border-primary/50",
                "flex items-start gap-4 text-left",
                isPlaying && "bg-primary/5 border-primary shadow-md"
              )}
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
                    {message.duration}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {message.description}
                </p>
                {isPlaying && (
                  <div className="mt-3 flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-primary animate-pulse" />
                    <span className="text-xs text-primary">Playing...</span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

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