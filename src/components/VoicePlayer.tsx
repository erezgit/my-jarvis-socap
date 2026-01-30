import { useState, useEffect, useRef, useCallback } from 'react'
import { Volume2, VolumeX, Play, Pause, MessageCircle, ChevronLeft } from 'lucide-react'

interface VoiceEntry {
  timestamp: string
  file: string
  text: string
  voice: string
}

interface PlayerState {
  isPlaying: boolean
  currentTime: number
  duration: number
}

export function VoicePlayer() {
  const [entries, setEntries] = useState<VoiceEntry[]>([])
  const [isMuted, setIsMuted] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [playerStates, setPlayerStates] = useState<Record<string, PlayerState>>({})
  const [lastAutoPlayed, setLastAutoPlayed] = useState<string | null>(
    () => localStorage.getItem('voicePlayer_lastPlayed')
  )

  const audioRefs = useRef<Record<string, HTMLAudioElement>>({})
  const animationRefs = useRef<Record<string, number>>({})
  const attemptedAutoPlay = useRef<Set<string>>(new Set())
  const containerRef = useRef<HTMLDivElement>(null)

  // Get last 2 entries (older first, newest last)
  const visibleEntries = entries.slice(-2)

  // Check if any audio is currently playing
  const isAnyPlaying = Object.values(playerStates).some(s => s.isPlaying)

  // Format time as mm:ss
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  // Update progress for a specific entry
  const updateProgress = useCallback((timestamp: string) => {
    const audio = audioRefs.current[timestamp]
    if (audio) {
      setPlayerStates(prev => ({
        ...prev,
        [timestamp]: {
          ...prev[timestamp],
          currentTime: audio.currentTime
        }
      }))
    }
    animationRefs.current[timestamp] = requestAnimationFrame(() => updateProgress(timestamp))
  }, [])

  // Play audio for a specific entry
  const playAudio = useCallback((entry: VoiceEntry) => {
    const { timestamp } = entry

    // Stop any other playing audio first
    Object.keys(audioRefs.current).forEach(ts => {
      if (ts !== timestamp && audioRefs.current[ts]) {
        audioRefs.current[ts].pause()
        if (animationRefs.current[ts]) {
          cancelAnimationFrame(animationRefs.current[ts])
          delete animationRefs.current[ts]
        }
        setPlayerStates(prev => ({
          ...prev,
          [ts]: { ...prev[ts], isPlaying: false }
        }))
      }
    })

    // Create or reuse audio element
    let audio = audioRefs.current[timestamp]
    if (!audio) {
      audio = new Audio(`/voice/${entry.file}`)
      audioRefs.current[timestamp] = audio

      audio.onloadedmetadata = () => {
        setPlayerStates(prev => ({
          ...prev,
          [timestamp]: { ...prev[timestamp], duration: audio.duration }
        }))
      }

      audio.onended = () => {
        if (animationRefs.current[timestamp]) {
          cancelAnimationFrame(animationRefs.current[timestamp])
          delete animationRefs.current[timestamp]
        }
        setPlayerStates(prev => ({
          ...prev,
          [timestamp]: { ...prev[timestamp], isPlaying: false, currentTime: 0 }
        }))
        setLastAutoPlayed(timestamp)
        localStorage.setItem('voicePlayer_lastPlayed', timestamp)
      }

      audio.onerror = () => {
        if (animationRefs.current[timestamp]) {
          cancelAnimationFrame(animationRefs.current[timestamp])
          delete animationRefs.current[timestamp]
        }
        setPlayerStates(prev => ({
          ...prev,
          [timestamp]: { ...prev[timestamp], isPlaying: false, currentTime: 0 }
        }))
      }
    }

    audio.play()
      .then(() => {
        setPlayerStates(prev => ({
          ...prev,
          [timestamp]: { ...prev[timestamp], isPlaying: true }
        }))
        animationRefs.current[timestamp] = requestAnimationFrame(() => updateProgress(timestamp))
      })
      .catch(() => {
        // Browser blocked autoplay
      })
  }, [updateProgress])

  // Poll for new voice entries
  useEffect(() => {
    const fetchLog = async () => {
      try {
        const res = await fetch('/voice/voice-log.json?' + Date.now())
        if (res.ok) {
          const data = await res.json()
          setEntries(data)

          // Initialize player states for new entries
          data.forEach((entry: VoiceEntry) => {
            setPlayerStates(prev => {
              if (!prev[entry.timestamp]) {
                return {
                  ...prev,
                  [entry.timestamp]: { isPlaying: false, currentTime: 0, duration: 0 }
                }
              }
              return prev
            })
          })
        }
      } catch {
        // File doesn't exist yet
      }
    }

    fetchLog()
    const interval = setInterval(fetchLog, 2000)
    return () => clearInterval(interval)
  }, [])

  // Auto-play newest entry only if nothing is playing
  useEffect(() => {
    if (isMuted || isAnyPlaying) return

    const newest = entries[entries.length - 1]
    if (!newest) return
    if (lastAutoPlayed === newest.timestamp) return
    if (attemptedAutoPlay.current.has(newest.timestamp)) return

    attemptedAutoPlay.current.add(newest.timestamp)

    // Don't change collapsed state - user controls it via click only
    // Audio still plays in background when collapsed

    playAudio(newest)
  }, [entries, isMuted, isAnyPlaying, lastAutoPlayed, playAudio])

  const togglePlay = (entry: VoiceEntry) => {
    const state = playerStates[entry.timestamp]

    if (state?.isPlaying) {
      const audio = audioRefs.current[entry.timestamp]
      if (audio) {
        audio.pause()
        if (animationRefs.current[entry.timestamp]) {
          cancelAnimationFrame(animationRefs.current[entry.timestamp])
          delete animationRefs.current[entry.timestamp]
        }
        setPlayerStates(prev => ({
          ...prev,
          [entry.timestamp]: { ...prev[entry.timestamp], isPlaying: false }
        }))
      }
    } else {
      playAudio(entry)
    }
  }

  const toggleMute = () => {
    const newMuted = !isMuted
    setIsMuted(newMuted)
    if (newMuted) {
      // Stop all audio
      Object.keys(audioRefs.current).forEach(ts => {
        audioRefs.current[ts]?.pause()
        if (animationRefs.current[ts]) {
          cancelAnimationFrame(animationRefs.current[ts])
          delete animationRefs.current[ts]
        }
      })
      setPlayerStates(prev => {
        const updated = { ...prev }
        Object.keys(updated).forEach(ts => {
          updated[ts] = { ...updated[ts], isPlaying: false }
        })
        return updated
      })
    }
  }

  const handleSeek = (entry: VoiceEntry, e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRefs.current[entry.timestamp]
    const state = playerStates[entry.timestamp]
    if (!audio || !state?.duration) return

    const rect = e.currentTarget.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    audio.currentTime = percent * state.duration
    setPlayerStates(prev => ({
      ...prev,
      [entry.timestamp]: { ...prev[entry.timestamp], currentTime: percent * state.duration }
    }))
  }

  if (visibleEntries.length === 0) return null

  // Collapsed view - just a small button
  if (isCollapsed) {
    return (
      <button
        onClick={() => setIsCollapsed(false)}
        className="fixed bottom-4 left-4 z-50 p-3 bg-[#1e1e1e] border border-[#333] rounded-full shadow-lg hover:bg-[#252525] transition-colors group"
        title="Show voice messages"
      >
        <MessageCircle className="w-5 h-5 text-[#58a6ff]" />
      </button>
    )
  }

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 left-4 z-50 flex flex-col gap-2"
    >
      {/* Controls row - collapse + mute */}
      <div className="flex justify-between items-center mb-1">
        <button
          onClick={() => setIsCollapsed(true)}
          className="p-1.5 rounded-full bg-[#333] hover:bg-[#444] text-[#8b949e] transition-colors"
          title="Collapse"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={toggleMute}
          className={`p-1.5 rounded-full transition-colors ${
            isMuted
              ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
              : 'bg-[#3fb950]/20 text-[#3fb950] hover:bg-[#3fb950]/30'
          }`}
          title={isMuted ? 'Unmute auto-play' : 'Mute auto-play'}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Voice entries - older on top, newest at bottom */}
      {visibleEntries.map((entry) => {
        const state = playerStates[entry.timestamp] || { isPlaying: false, currentTime: 0, duration: 0 }
        const progress = state.duration > 0 ? (state.currentTime / state.duration) * 100 : 0

        return (
          <div
            key={entry.timestamp}
            className="bg-[#1e1e1e] border border-[#333] rounded-lg shadow-lg p-3 w-72"
          >
            {/* Controls row */}
            <div className="flex items-center gap-2 mb-2">
              <button
                onClick={() => togglePlay(entry)}
                className="p-2 rounded-full bg-[#58a6ff]/20 hover:bg-[#58a6ff]/30 text-[#58a6ff] transition-colors"
              >
                {state.isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

              {/* Time display */}
              <span className="text-xs text-[#e6edf3] font-mono min-w-[70px]">
                {formatTime(state.currentTime)} / {formatTime(state.duration)}
              </span>
            </div>

            {/* Progress bar */}
            <div
              className="h-2 bg-[#333] rounded-full cursor-pointer mb-2 overflow-hidden"
              onClick={(e) => handleSeek(entry, e)}
            >
              <div
                className="h-full bg-[#58a6ff] rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Text preview */}
            <p className="text-xs text-[#8b949e] line-clamp-2">{entry.text}</p>
          </div>
        )
      })}
    </div>
  )
}
