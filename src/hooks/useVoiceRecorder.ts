import { useState, useRef, useCallback } from "react";

export type RecorderState = "idle" | "recording" | "processing";

interface UseVoiceRecorderOptions {
  onTranscription: (text: string) => void;
  onError?: (error: string) => void;
  apiEndpoint?: string;
}

export function useVoiceRecorder({
  onTranscription,
  onError,
  apiEndpoint = "/api/transcribe"
}: UseVoiceRecorderOptions) {
  const [state, setState] = useState<RecorderState>("idle");
  const [error, setError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const startRecording = useCallback(async () => {
    try {
      setError(null);

      // Request microphone access with optimal settings for Whisper
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          sampleRate: 16000,
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
        }
      });

      streamRef.current = stream;

      // Choose best supported format (prefer WebM for smaller files)
      const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
        ? "audio/webm;codecs=opus"
        : MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : "audio/mp4";

      const mediaRecorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = async () => {
        // Stop all tracks to release microphone
        stream.getTracks().forEach(track => track.stop());
        streamRef.current = null;

        // Create blob from recorded chunks
        const audioBlob = new Blob(chunksRef.current, { type: mimeType });

        // Send to transcription API
        await sendToTranscribe(audioBlob, mimeType);
      };

      mediaRecorder.onerror = (e) => {
        const errorMessage = "Recording error occurred";
        setError(errorMessage);
        onError?.(errorMessage);
        setState("idle");
      };

      // Start recording
      mediaRecorder.start();
      setState("recording");

    } catch (err) {
      const errorMessage = handlePermissionError(err);
      setError(errorMessage);
      onError?.(errorMessage);
      setState("idle");
    }
  }, [onError]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
      setState("processing");
    }
  }, []);

  const cancelRecording = useCallback(() => {
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
    }
    // Stop all tracks to release microphone
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    chunksRef.current = [];
    setState("idle");
  }, []);

  const sendToTranscribe = async (audioBlob: Blob, mimeType: string) => {
    try {
      const formData = new FormData();
      const extension = mimeType.includes("webm") ? "webm" : "mp4";
      formData.append("audio", audioBlob, `recording.${extension}`);

      const response = await fetch(apiEndpoint, {
        method: "POST",
        body: formData,
        // Note: Don't set Content-Type header - browser sets it with boundary for FormData
      });

      const data = await response.json();

      if (data.success && data.text) {
        onTranscription(data.text);
      } else {
        const errorMessage = data.error || "Transcription failed";
        setError(errorMessage);
        onError?.(errorMessage);
      }
    } catch (err) {
      const errorMessage = "Network error. Please try again.";
      setError(errorMessage);
      onError?.(errorMessage);
    } finally {
      setState("idle");
    }
  };

  const toggleRecording = useCallback(() => {
    if (state === "idle") {
      startRecording();
    } else if (state === "recording") {
      stopRecording();
    }
    // If processing, do nothing - wait for completion
  }, [state, startRecording, stopRecording]);

  return {
    state,
    error,
    clearError,
    startRecording,
    stopRecording,
    cancelRecording,
    toggleRecording,
    isRecording: state === "recording",
    isProcessing: state === "processing",
  };
}

// Helper to handle specific permission errors
function handlePermissionError(err: unknown): string {
  if (err instanceof Error) {
    switch (err.name) {
      case "NotAllowedError":
        return "Microphone access denied. Please enable in browser settings.";
      case "NotFoundError":
        return "No microphone found. Please connect a microphone.";
      case "NotReadableError":
        return "Microphone is in use by another application.";
      case "OverconstrainedError":
        return "Could not find a suitable microphone.";
      default:
        return err.message || "Failed to access microphone.";
    }
  }
  return "An unexpected error occurred.";
}
