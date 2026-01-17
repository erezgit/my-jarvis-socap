"use client";

import { Volume2, Mic, ArrowRight } from "lucide-react";

const voiceGenerationSteps = [
  { step: "1", label: "Claude Response", desc: "Receive complete text", color: "#6e7681" },
  { step: "2", label: "Extract Text", desc: "Get speakable content", color: "#58a6ff" },
  { step: "3", label: "Await TTS", desc: "Backend WAITS for voice", color: "#a78bfa" },
  { step: "4", label: "Attach URL", desc: "Add audioUrl to message", color: "#3fb950" },
  { step: "5", label: "Stream", desc: "Unified text+voice msg", color: "#f0883e" },
];

const voiceGenerationCode = `// Voice generation happens BEFORE streaming message
const textToVoice = extractedText.trim();

// Backend WAITS for voice generation (CRITICAL: await)
const voiceResult = await generateVoiceResponse({
  text: textToVoice,
  voice: 'echo',
  speed: 1.0
});

// Attach audioUrl to message BEFORE streaming
if (voiceResult.success && voiceResult.audioPath) {
  const audioUrl = generateAudioUrl(voiceResult.audioPath);
  sdkMessage.message.audioUrl = audioUrl;
}

// ONLY THEN stream complete message with text+voice
yield sdkMessage;`;

const ttsCode = `# Voice generation workflow (Python)
openai_client = OpenAI(api_key=os.environ['OPENAI_API_KEY'])
response = openai_client.audio.speech.create(
    model="tts-1",
    voice="echo",
    input=text_content
)`;

export default function VoiceTab() {
  return (
    <div className="space-y-6">
      {/* Backend-First Voice Architecture */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Backend-First Voice Architecture</h2>
        <p className="text-sm text-[#8b949e] mb-6">
          <span className="text-[#3fb950] font-medium">Core Principle:</span> The agent ALWAYS generates voice for ALL assistant messages BEFORE streaming to frontend.
          <br />
          Location: <code className="text-[#3fb950] bg-[#252525] px-1 rounded">/handlers/chat.ts lines 280-319</code>
        </p>

        {/* Voice Generation Flow */}
        <div className="bg-[#252525] rounded-lg p-6 mb-6">
          <h3 className="text-sm font-medium text-[#e6edf3] mb-4 text-center">Voice Generation Flow</h3>
          <div className="flex items-center justify-between gap-2">
            {voiceGenerationSteps.map((item, i, arr) => (
              <div key={item.step} className="flex items-center gap-2 flex-1">
                <div className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ backgroundColor: `${item.color}20`, color: item.color }}
                  >
                    {item.step}
                  </div>
                  <div className="text-xs font-medium text-[#e6edf3]">{item.label}</div>
                  <div className="text-xs text-[#6e7681] text-center">{item.desc}</div>
                </div>
                {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-[#6e7681]" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Implementation */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#a78bfa] mb-4">Voice Generation Implementation</h2>

        <div className="bg-[#252525] rounded-lg p-4 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Volume2 className="w-4 h-4 text-[#3fb950]" />
            <span className="text-sm text-[#e6edf3]">CRITICAL: Backend WAITS (await)</span>
          </div>
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {voiceGenerationCode}
          </pre>
        </div>

        {/* OpenAI TTS Integration */}
        <div className="bg-[#252525] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <Mic className="w-4 h-4 text-[#a78bfa]" />
            <span className="text-sm text-[#e6edf3]">OpenAI TTS Integration</span>
            <code className="text-xs text-[#6e7681] ml-auto">/utils/voiceGenerator.ts</code>
          </div>
          <pre className="text-xs text-[#8b949e] font-mono overflow-x-auto">
            {ttsCode}
          </pre>
        </div>
      </section>

      {/* Key Features */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Key Voice Features</h2>
        <div className="grid grid-cols-4 gap-4">
          {[
            { title: "Backend-First", desc: "Voice generation NEVER in frontend", color: "#3fb950" },
            { title: "Unified Messages", desc: "Every msg includes text + audioUrl", color: "#58a6ff" },
            { title: "Graceful Fallback", desc: "VoicePlayer handles missing audio", color: "#a78bfa" },
            { title: "Auto-Play Once", desc: "Intelligent tracking prevents replay", color: "#f0883e" },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-[#252525] rounded-lg p-4 border-t-2"
              style={{ borderColor: item.color }}
            >
              <h3 className="text-sm font-medium mb-2" style={{ color: item.color }}>{item.title}</h3>
              <p className="text-xs text-[#8b949e]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
