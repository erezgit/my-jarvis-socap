"use client";

import { CheckCircle2, XCircle, AlertTriangle, Zap, DollarSign, Clock, Shield } from "lucide-react";

export default function ResearchTab() {
  return (
    <div className="space-y-6">
      {/* Research Date */}
      <div className="text-xs text-[#6e7681] text-right">
        Research completed: February 1, 2026 | 60+ sources analyzed
      </div>

      {/* Executive Summary */}
      <section className="bg-[#3fb950]/10 border-2 border-[#3fb950] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#3fb950] mb-4">Executive Summary</h2>
        <p className="text-sm text-[#e6edf3] mb-4">
          Start with <strong>OpenAI Whisper API</strong> for simplicity. Upgrade to <strong>Deepgram</strong> for production if latency becomes critical.
        </p>
        <div className="grid grid-cols-4 gap-3 text-center text-xs">
          <div className="bg-[#252525] rounded p-2">
            <div className="text-[#3fb950] font-bold">Fastest</div>
            <div className="text-[#8b949e]">Web Speech API (free, Chrome-only)</div>
          </div>
          <div className="bg-[#252525] rounded p-2 ring-2 ring-[#3fb950]">
            <div className="text-[#3fb950] font-bold">Best Balance</div>
            <div className="text-[#8b949e]">OpenAI Whisper ($0.006/min)</div>
          </div>
          <div className="bg-[#252525] rounded p-2">
            <div className="text-[#58a6ff] font-bold">Real-Time</div>
            <div className="text-[#8b949e]">Deepgram (&lt;300ms)</div>
          </div>
          <div className="bg-[#252525] rounded p-2">
            <div className="text-[#a78bfa] font-bold">Privacy</div>
            <div className="text-[#8b949e]">Self-hosted faster-whisper</div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Solution Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-2 text-[#6e7681]">Solution</th>
                <th className="text-left py-2 text-[#6e7681]">Cost (100 users)</th>
                <th className="text-left py-2 text-[#6e7681]">Latency</th>
                <th className="text-left py-2 text-[#6e7681]">Accuracy</th>
                <th className="text-left py-2 text-[#6e7681]">Real-Time</th>
                <th className="text-left py-2 text-[#6e7681]">Privacy</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#252525] bg-[#3fb950]/5">
                <td className="py-3 text-[#e6edf3] font-medium">OpenAI Whisper</td>
                <td className="py-3 text-[#3fb950]">$180/mo</td>
                <td className="py-3 text-[#f0883e]">500-1000ms</td>
                <td className="py-3 text-[#3fb950]">7.88% WER</td>
                <td className="py-3"><AlertTriangle className="w-4 h-4 text-[#f0883e]" /></td>
                <td className="py-3"><AlertTriangle className="w-4 h-4 text-[#f0883e]" /></td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-3 text-[#e6edf3]">Deepgram</td>
                <td className="py-3 text-[#e6edf3]">$231/mo</td>
                <td className="py-3 text-[#3fb950]">&lt;300ms</td>
                <td className="py-3 text-[#3fb950]">5.8% WER</td>
                <td className="py-3"><CheckCircle2 className="w-4 h-4 text-[#3fb950]" /></td>
                <td className="py-3"><AlertTriangle className="w-4 h-4 text-[#f0883e]" /></td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-3 text-[#e6edf3]">Web Speech API</td>
                <td className="py-3 text-[#3fb950]">FREE</td>
                <td className="py-3 text-[#3fb950]">&lt;300ms</td>
                <td className="py-3 text-[#8b949e]">Varies</td>
                <td className="py-3"><CheckCircle2 className="w-4 h-4 text-[#3fb950]" /></td>
                <td className="py-3"><XCircle className="w-4 h-4 text-[#f85149]" /></td>
              </tr>
              <tr className="border-b border-[#252525]">
                <td className="py-3 text-[#e6edf3]">Google Cloud</td>
                <td className="py-3 text-[#f85149]">$480/mo</td>
                <td className="py-3 text-[#f0883e]">Moderate</td>
                <td className="py-3 text-[#3fb950]">Good</td>
                <td className="py-3"><CheckCircle2 className="w-4 h-4 text-[#3fb950]" /></td>
                <td className="py-3"><CheckCircle2 className="w-4 h-4 text-[#3fb950]" /></td>
              </tr>
              <tr>
                <td className="py-3 text-[#e6edf3]">Self-hosted</td>
                <td className="py-3 text-[#3fb950]">$50-100/mo</td>
                <td className="py-3 text-[#f0883e]">300-800ms</td>
                <td className="py-3 text-[#3fb950]">Same as Whisper</td>
                <td className="py-3"><AlertTriangle className="w-4 h-4 text-[#f0883e]" /></td>
                <td className="py-3"><CheckCircle2 className="w-4 h-4 text-[#3fb950]" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* OpenAI Whisper Details */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-[#3fb950]" />
          OpenAI Whisper API (Recommended for MVP)
        </h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-4 h-4 text-[#3fb950]" />
              <span className="text-sm font-medium text-[#e6edf3]">Pricing</span>
            </div>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>Standard: $0.006/min ($0.36/hour)</li>
              <li>GPT-4o Mini Transcribe: $0.003/min</li>
              <li>No volume discounts</li>
              <li>50+ languages at same price</li>
            </ul>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-[#f0883e]" />
              <span className="text-sm font-medium text-[#e6edf3]">Latency</span>
            </div>
            <ul className="text-xs text-[#8b949e] space-y-1">
              <li>Standard: 5-10x real-time speed</li>
              <li>Turbo: 216x real-time (17s for 60min)</li>
              <li>Realtime API: ~500ms latency</li>
            </ul>
          </div>
        </div>
        <div className="bg-[#0d1117] rounded-lg p-4">
          <div className="text-xs text-[#6e7681] mb-2">Simple Integration:</div>
          <pre className="text-xs text-[#e6edf3] font-mono overflow-x-auto">{`const formData = new FormData();
formData.append('file', audioBlob, 'recording.webm');
formData.append('model', 'whisper-1');

const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
  method: 'POST',
  headers: { 'Authorization': \`Bearer \${OPENAI_API_KEY}\` },
  body: formData
});

const { text } = await response.json();
chatInput.value = text;`}</pre>
        </div>
      </section>

      {/* Deepgram for Real-Time */}
      <section className="bg-[#58a6ff]/10 border border-[#58a6ff]/30 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#58a6ff] mb-4">Deepgram (If Real-Time Needed)</h2>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#3fb950]">&lt;300ms</div>
            <div className="text-xs text-[#6e7681]">Latency (industry-leading)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#e6edf3]">5.8% WER</div>
            <div className="text-xs text-[#6e7681]">Accuracy (best in class)</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#f0883e]">$231/mo</div>
            <div className="text-xs text-[#6e7681]">100 users</div>
          </div>
        </div>
        <p className="text-sm text-[#8b949e]">
          <strong className="text-[#e6edf3]">When to upgrade:</strong> Users complain about waiting, want text appearing AS they speak.
        </p>
      </section>

      {/* Web Speech API Warning */}
      <section className="bg-[#f85149]/10 border border-[#f85149]/30 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#f85149] mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Web Speech API (NOT Recommended)
        </h2>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <XCircle className="w-4 h-4 text-[#f85149]" />
            <span className="text-[#8b949e]">Chrome/Edge only (excludes Safari, Firefox)</span>
          </div>
          <div className="flex items-center gap-2">
            <XCircle className="w-4 h-4 text-[#f85149]" />
            <span className="text-[#8b949e]">Audio sent to Google/Apple servers (privacy concern)</span>
          </div>
          <div className="flex items-center gap-2">
            <XCircle className="w-4 h-4 text-[#f85149]" />
            <span className="text-[#8b949e]">Not GDPR/HIPAA compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <XCircle className="w-4 h-4 text-[#f85149]" />
            <span className="text-[#8b949e]">No control over processing</span>
          </div>
        </div>
        <p className="text-xs text-[#6e7681] mt-3">
          Only use for internal tools with Chrome-only users and non-sensitive data.
        </p>
      </section>

      {/* Architecture Pattern */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">MVP Architecture</h2>
        <div className="bg-[#0d1117] rounded-lg p-4">
          <div className="flex items-center justify-between text-sm">
            <div className="text-center p-3 bg-[#252525] rounded">
              <div className="text-[#58a6ff]">1. Record</div>
              <div className="text-xs text-[#6e7681]">MediaRecorder API</div>
            </div>
            <div className="text-[#6e7681]">→</div>
            <div className="text-center p-3 bg-[#252525] rounded">
              <div className="text-[#f0883e]">2. Stop</div>
              <div className="text-xs text-[#6e7681]">Create audio blob</div>
            </div>
            <div className="text-[#6e7681]">→</div>
            <div className="text-center p-3 bg-[#252525] rounded">
              <div className="text-[#a78bfa]">3. Send</div>
              <div className="text-xs text-[#6e7681]">POST to Whisper API</div>
            </div>
            <div className="text-[#6e7681]">→</div>
            <div className="text-center p-3 bg-[#252525] rounded">
              <div className="text-[#3fb950]">4. Insert</div>
              <div className="text-xs text-[#6e7681]">Text into chat input</div>
            </div>
          </div>
        </div>
        <p className="text-xs text-[#6e7681] mt-3">
          User experience: Record → wait 1-3 seconds → see text appear. Good enough for MVP.
        </p>
      </section>

      {/* Cost Calculator */}
      <section className="bg-[#1e1e1e] rounded-xl p-6">
        <h2 className="text-lg font-semibold text-[#e6edf3] mb-4">Cost at Scale</h2>
        <p className="text-xs text-[#6e7681] mb-3">Assuming 10 min voice/day per user:</p>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-lg font-bold text-[#e6edf3]">100 users</div>
            <div className="text-sm text-[#3fb950]">$180/mo</div>
            <div className="text-xs text-[#6e7681]">30k min/month</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-lg font-bold text-[#e6edf3]">500 users</div>
            <div className="text-sm text-[#f0883e]">$900/mo</div>
            <div className="text-xs text-[#6e7681]">150k min/month</div>
          </div>
          <div className="bg-[#252525] rounded-lg p-4">
            <div className="text-lg font-bold text-[#e6edf3]">1000 users</div>
            <div className="text-sm text-[#f85149]">$1,800/mo</div>
            <div className="text-xs text-[#6e7681]">300k min/month</div>
          </div>
        </div>
        <p className="text-xs text-[#6e7681] mt-3">
          At 300k+ min/month, consider self-hosted faster-whisper (~$300-500/mo).
        </p>
      </section>
    </div>
  );
}
