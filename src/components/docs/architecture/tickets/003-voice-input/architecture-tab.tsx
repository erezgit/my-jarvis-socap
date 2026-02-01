"use client";

import { Server, Globe, Shield, Mic, ArrowRight, CheckCircle2, XCircle, Code, Zap } from "lucide-react";

export default function ArchitectureTab() {
  return (
    <div className="space-y-6">
      {/* Architecture Overview */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Server className="w-5 h-5 text-[#58a6ff]" />
          System Architecture
        </h2>

        {/* Flow Diagram */}
        <div className="bg-[#0d1117] rounded-lg p-6 mb-4">
          <div className="flex items-center justify-between text-sm max-w-4xl mx-auto">
            <div className="text-center p-4 bg-[#252525] rounded-lg border border-[#333] min-w-[120px]">
              <Globe className="w-6 h-6 mx-auto mb-2 text-[#58a6ff]" />
              <div className="text-[#e6edf3] font-medium">Browser</div>
              <div className="text-xs text-[#6e7681] mt-1">MediaRecorder API</div>
            </div>
            <ArrowRight className="w-5 h-5 text-[#6e7681]" />
            <div className="text-center p-4 bg-[#252525] rounded-lg border border-[#333] min-w-[120px]">
              <Server className="w-6 h-6 mx-auto mb-2 text-[#a78bfa]" />
              <div className="text-[#e6edf3] font-medium">my-jarvis-web</div>
              <div className="text-xs text-[#6e7681] mt-1">Next.js API Route</div>
            </div>
            <ArrowRight className="w-5 h-5 text-[#6e7681]" />
            <div className="text-center p-4 bg-[#252525] rounded-lg border border-[#333] min-w-[120px]">
              <Zap className="w-6 h-6 mx-auto mb-2 text-[#3fb950]" />
              <div className="text-[#e6edf3] font-medium">OpenAI Whisper</div>
              <div className="text-xs text-[#6e7681] mt-1">whisper-1 model</div>
            </div>
          </div>
          <p className="text-center text-xs text-[#6e7681] mt-4">
            Audio blob → Next.js API (Vercel) → Whisper API → Transcribed text
          </p>
        </div>

        {/* Why Backend Proxy */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <XCircle className="w-4 h-4 text-[#f85149]" />
              <span className="text-sm font-medium text-[#f85149]">DON'T: Frontend Direct</span>
            </div>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>• API key exposed in browser</li>
              <li>• Can be stolen from DevTools</li>
              <li>• One dev lost $500 in hours</li>
              <li>• No rate limiting possible</li>
            </ul>
          </div>
          <div className="bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle2 className="w-4 h-4 text-[#3fb950]" />
              <span className="text-sm font-medium text-[#3fb950]">DO: Backend Proxy</span>
            </div>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>• API key secure on server</li>
              <li>• Auth middleware protection</li>
              <li>• Rate limiting possible</li>
              <li>• Follows existing pattern</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Audio Recording Specs */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Mic className="w-5 h-5 text-[#f0883e]" />
          Audio Recording Specifications
        </h2>

        <div className="grid grid-cols-4 gap-4 mb-4">
          <div className="bg-[#252525] rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-[#e6edf3]">WebM</div>
            <div className="text-xs text-[#6e7681]">Container Format</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-[#e6edf3]">Opus</div>
            <div className="text-xs text-[#6e7681]">Audio Codec</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-[#e6edf3]">16 kHz</div>
            <div className="text-xs text-[#6e7681]">Sample Rate</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-3 text-center">
            <div className="text-lg font-bold text-[#e6edf3]">Mono</div>
            <div className="text-xs text-[#6e7681]">Channels</div>
          </div>
        </div>

        <div className="bg-[#0d1117] rounded-lg p-4">
          <div className="text-xs text-[#6e7681] mb-2">Why these settings:</div>
          <ul className="text-xs text-[#8b949e] space-y-1">
            <li>• <strong className="text-[#e6edf3]">WebM + Opus:</strong> Best browser compatibility (Chrome, Firefox, Edge)</li>
            <li>• <strong className="text-[#e6edf3]">16 kHz:</strong> Whisper resamples to this anyway, saves bandwidth</li>
            <li>• <strong className="text-[#e6edf3]">Mono:</strong> Stereo doubles file size with no accuracy benefit</li>
            <li>• <strong className="text-[#e6edf3]">Safari fallback:</strong> Use MP4 container, check with <code className="bg-[#252525] px-1 rounded">MediaRecorder.isTypeSupported()</code></li>
          </ul>
        </div>
      </section>

      {/* File Structure */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-[#a78bfa]" />
          Implementation Files
        </h2>

        <div className="bg-[#0d1117] rounded-lg p-4 font-mono text-sm">
          <div className="text-[#6e7681]"># Backend (my-jarvis-web - Next.js API Routes)</div>
          <div className="mt-2 space-y-1">
            <div className="text-[#8b949e]">app/api/desktop/[userId]/</div>
            <div className="pl-4">
              <span className="text-[#8b949e]">├── </span>
              <span className="text-[#8b949e]">voice/</span>
              <span className="text-[#6e7681]"> (existing - TTS)</span>
            </div>
            <div className="pl-4">
              <span className="text-[#8b949e]">├── </span>
              <span className="text-[#8b949e]">upload/</span>
              <span className="text-[#6e7681]"> (existing - file upload)</span>
            </div>
            <div className="pl-4">
              <span className="text-[#8b949e]">└── </span>
              <span className="text-[#3fb950]">transcribe/route.ts</span>
              <span className="text-[#3fb950]"> ← NEW (Whisper API)</span>
            </div>
          </div>

          <div className="text-[#6e7681] mt-6"># Frontend (my-jarvis-web)</div>
          <div className="mt-2 space-y-1">
            <div className="text-[#8b949e]">components/desktop/chat/</div>
            <div className="pl-4">
              <span className="text-[#8b949e]">├── </span>
              <span className="text-[#3fb950]">VoiceInput.tsx</span>
              <span className="text-[#3fb950]"> ← NEW</span>
            </div>
            <div className="pl-4">
              <span className="text-[#8b949e]">└── </span>
              <span className="text-[#f0883e]">ChatInput.tsx</span>
              <span className="text-[#6e7681]"> ← integrated</span>
            </div>
            <div className="text-[#8b949e]">hooks/</div>
            <div className="pl-4">
              <span className="text-[#8b949e]">└── </span>
              <span className="text-[#3fb950]">useVoiceRecorder.ts</span>
              <span className="text-[#3fb950]"> ← NEW</span>
            </div>
          </div>
        </div>
      </section>

      {/* Backend Code Example */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Backend: transcribe/route.ts (Next.js API Route)</h2>
        <div className="bg-[#0d1117] rounded-lg p-4 overflow-x-auto">
          <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre">{`// app/api/desktop/[userId]/transcribe/route.ts
import { NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params

    // Auth via Supabase cookies
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    if (authError || !user || user.id !== userId) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get audio file from multipart form
    const formData = await request.formData()
    const audioFile = formData.get('audio') as File | null

    if (!audioFile) {
      return Response.json(
        { success: false, error: 'No audio file provided' },
        { status: 400 }
      )
    }

    // Call Whisper API
    const transcription = await openai.audio.transcriptions.create({
      file: audioFile,
      model: 'whisper-1',
      response_format: 'json',
    })

    return Response.json({
      success: true,
      text: transcription.text,
    })
  } catch (error) {
    console.error('Transcription error:', error)
    return Response.json(
      { success: false, error: 'Transcription failed' },
      { status: 500 }
    )
  }
}`}</pre>
        </div>

        <div className="mt-4 bg-[#3fb950]/10 border border-[#3fb950]/30 rounded-lg p-4">
          <div className="text-xs text-[#3fb950] font-medium mb-2">✓ No registration needed!</div>
          <div className="text-xs text-[#8b949e]">Next.js App Router auto-discovers routes. Just create the file and deploy.</div>
        </div>
      </section>

      {/* Frontend Hook Example */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Frontend: useVoiceRecorder.ts</h2>
        <div className="bg-[#0d1117] rounded-lg p-4 overflow-x-auto">
          <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre">{`import { useState, useRef, useCallback } from "react";

type RecorderState = "idle" | "recording" | "processing";

export function useVoiceRecorder(onTranscription: (text: string) => void) {
  const [state, setState] = useState<RecorderState>("idle");
  const [error, setError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = useCallback(async () => {
    try {
      setError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          sampleRate: 16000,
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
        }
      });

      // Choose best supported format
      const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : "audio/mp4";

      const mediaRecorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());

        // Create blob and send to API
        const audioBlob = new Blob(chunksRef.current, { type: mimeType });
        await sendToTranscribe(audioBlob);
      };

      mediaRecorder.start();
      setState("recording");
    } catch (err) {
      setError("Microphone access denied");
      console.error(err);
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
      setState("processing");
    }
  }, []);

  const sendToTranscribe = async (audioBlob: Blob) => {
    try {
      const formData = new FormData();
      formData.append("audio", audioBlob, "recording.webm");

      const response = await fetch("/api/transcribe", {
        method: "POST",
        body: formData,
        // Auth headers added by your fetch wrapper
      });

      const data = await response.json();

      if (data.success) {
        onTranscription(data.text);
      } else {
        setError(data.error || "Transcription failed");
      }
    } catch (err) {
      setError("Network error");
    } finally {
      setState("idle");
    }
  };

  const toggleRecording = useCallback(() => {
    if (state === "idle") startRecording();
    else if (state === "recording") stopRecording();
  }, [state, startRecording, stopRecording]);

  return { state, error, toggleRecording };
}`}</pre>
        </div>
      </section>

      {/* Frontend Component Example */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Frontend: VoiceInput.tsx</h2>
        <div className="bg-[#0d1117] rounded-lg p-4 overflow-x-auto">
          <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre">{`import { Mic } from "lucide-react";
import { useVoiceRecorder } from "../hooks/useVoiceRecorder";
import { Waveform } from "./Waveform"; // Your waveform component

interface VoiceInputProps {
  onTranscription: (text: string) => void;
}

export function VoiceInput({ onTranscription }: VoiceInputProps) {
  const { state, error, toggleRecording } = useVoiceRecorder(onTranscription);

  return (
    <button
      onClick={toggleRecording}
      disabled={state === "processing"}
      className="relative w-9 h-9 rounded-full bg-[#252525]
                 hover:bg-[#333] flex items-center justify-center
                 transition-all group"
    >
      {/* Processing spinner */}
      {state === "processing" && (
        <div
          className="absolute inset-0 rounded-full animate-spin"
          style={{
            background: "conic-gradient(from 0deg, transparent 0%, #58a6ff 25%, #a78bfa 50%, transparent 50%)",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 1.5px), black calc(100% - 1.5px))",
          }}
        />
      )}

      {/* Icon: waveform when recording, mic otherwise */}
      {state === "recording" ? (
        <Waveform isActive={true} />
      ) : (
        <Mic className="w-4 h-4 text-[#6e7681] group-hover:text-[#e6edf3]" />
      )}
    </button>
  );
}`}</pre>
        </div>
      </section>

      {/* Environment Variables */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#3fb950]" />
          Environment Variables
        </h2>

        <div className="space-y-4">
          <div className="bg-[#0d1117] rounded-lg p-4">
            <div className="text-xs text-[#6e7681] mb-2">Local Development (.env.local):</div>
            <pre className="text-xs text-[#e6edf3] font-mono">{`OPENAI_API_KEY=sk-...your-key-here`}</pre>
          </div>

          <div className="bg-[#0d1117] rounded-lg p-4">
            <div className="text-xs text-[#6e7681] mb-2">Production (Vercel Dashboard):</div>
            <pre className="text-xs text-[#e6edf3] font-mono">{`Settings → Environment Variables → OPENAI_API_KEY`}</pre>
            <div className="text-xs text-[#3fb950] mt-2">✓ Already configured in Vercel</div>
          </div>

          <div className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-lg p-3">
            <div className="flex items-center gap-2 text-sm text-[#f85149]">
              <XCircle className="w-4 h-4" />
              <span className="font-medium">NEVER use NEXT_PUBLIC_ prefix for API keys</span>
            </div>
          </div>
        </div>
      </section>

      {/* Error Handling */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Permission & Error Handling</h2>

        <div className="bg-[#0d1117] rounded-lg p-4 overflow-x-auto">
          <pre className="text-xs text-[#e6edf3] font-mono whitespace-pre">{`// Check permission state before showing mic button
const checkMicrophonePermission = async () => {
  try {
    const result = await navigator.permissions.query({ name: "microphone" as PermissionName });
    return result.state; // "granted" | "denied" | "prompt"
  } catch {
    return "prompt"; // Firefox doesn't support this query
  }
};

// Handle specific errors
const handleError = (error: Error) => {
  if (error.name === "NotAllowedError") {
    return "Microphone access denied. Please enable in browser settings.";
  }
  if (error.name === "NotFoundError") {
    return "No microphone found. Please connect a microphone.";
  }
  if (error.name === "NotReadableError") {
    return "Microphone is in use by another application.";
  }
  return "An error occurred. Please try again.";
};`}</pre>
        </div>
      </section>

      {/* Performance Tips */}
      <section className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Performance Optimization (Future)</h2>

        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#252525] flex items-center justify-center text-xs text-[#6e7681]">1</div>
            <div>
              <div className="text-[#e6edf3] font-medium">Voice Activity Detection (VAD)</div>
              <div className="text-xs text-[#8b949e]">Use @ricky0123/vad-react to skip silence, reduce costs 30-50%</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#252525] flex items-center justify-center text-xs text-[#6e7681]">2</div>
            <div>
              <div className="text-[#e6edf3] font-medium">GPT-4o Mini Transcribe</div>
              <div className="text-xs text-[#8b949e]">50% cheaper than whisper-1 ($0.003/min vs $0.006/min)</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-[#252525] flex items-center justify-center text-xs text-[#6e7681]">3</div>
            <div>
              <div className="text-[#e6edf3] font-medium">Real-time Streaming (if needed)</div>
              <div className="text-xs text-[#8b949e]">Switch to Deepgram for &lt;300ms latency, text appears as user speaks</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
