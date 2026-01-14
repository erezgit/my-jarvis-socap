import Link from "next/link";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

interface TicketData {
  id: string;
  title: string;
  status: string;
  statusColor: string;
  summary: string;
  decisions?: { label: string; value: string }[];
  implementationSteps?: { text: string; done: boolean }[];
  technicalNotes?: string[];
  architectureFlow?: { from: string; action: string; to: string }[];
  codeSnippets?: { title: string; language: string; code: string }[];
  rootCause?: { title: string; description: string };
  solution?: { title: string; description: string; steps?: string[] };
  prompts?: { title: string; userPrompt: string; why: string; code?: string }[];
  testingPlan?: { prompt: string; expected: string; result: string }[];
  streamingFix?: { current: string; fix: string }[];
  files: string[];
  nextSteps: string[];
  content?: string;
}

function getTicket(id: string): TicketData | null {
  try {
    const ticketPath = path.join(process.cwd(), "content", "tickets", `${id}.md`);

    if (!fs.existsSync(ticketPath)) {
      return null;
    }

    const fileContent = fs.readFileSync(ticketPath, "utf-8");
    const { data, content } = matter(fileContent);

    return {
      id: data.id || id,
      title: data.title || "",
      status: data.status || "Todo",
      statusColor: data.statusColor || "bg-[#6e7681] text-white",
      summary: data.summary || "",
      decisions: data.decisions,
      implementationSteps: data.implementationSteps,
      technicalNotes: data.technicalNotes,
      architectureFlow: data.architectureFlow,
      codeSnippets: data.codeSnippets,
      rootCause: data.rootCause,
      solution: data.solution,
      prompts: data.prompts,
      testingPlan: data.testingPlan,
      streamingFix: data.streamingFix,
      files: data.files || [],
      nextSteps: data.nextSteps || [],
      content: content,
    };
  } catch (error) {
    console.error('Error reading ticket:', error);
    return null;
  }
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function TicketPage({ params }: PageProps) {
  const { id } = await params;
  const ticket = getTicket(id);

  if (!ticket) {
    return (
      <div className="min-h-screen p-5">
        <Link href="/" className="text-[#58a6ff] hover:underline mb-4 inline-block">
          ← Back to Dashboard
        </Link>
        <div className="bg-card rounded-lg p-6">
          <h1 className="text-xl font-bold text-[#e0e0e0]">Ticket not found</h1>
          <p className="text-[#7d8590] mt-2">Ticket #{id} does not exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-5 max-w-[1000px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center px-5 py-4 border-b border-[#333] mb-6">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-[#58a6ff] hover:underline text-sm">
            ← Dashboard
          </Link>
          <h1 className="text-lg font-bold text-[#e0e0e0]">
            {ticket.title} <span className="file-tag ml-2">1-roadmap.html</span>
          </h1>
        </div>
        <span className={`text-xs px-3 py-1 rounded-xl ${ticket.statusColor}`}>
          {ticket.status}
        </span>
      </div>

      {/* Summary Section */}
      <div className="bg-card rounded-lg p-5 mb-5">
        <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Summary</h2>
        <div className="whitespace-pre-line text-sm text-[#c9d1d9]">{ticket.summary}</div>
      </div>

      {/* Decisions Section */}
      {ticket.decisions && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Implementation Decisions</h2>
          <div className="bg-[#1a3a1a] border-l-4 border-[#3fb950] rounded-r-lg p-4">
            <div className="text-[#3fb950] text-sm font-semibold mb-3">Confirmed by User</div>
            <ul className="space-y-2">
              {ticket.decisions.map((d, idx) => (
                <li key={idx} className="text-sm text-[#c9d1d9]">
                  <strong className="text-[#8b949e]">{d.label}:</strong> {d.value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Implementation Steps Section */}
      {ticket.implementationSteps && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Implementation Steps</h2>
          <div className="space-y-2">
            {ticket.implementationSteps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-3 py-2 border-b border-[#333] last:border-0">
                <span className={step.done ? "text-[#3fb950]" : "text-[#6e7681]"}>
                  {step.done ? "✓" : "○"}
                </span>
                <span className={`text-sm ${step.done ? "text-[#7d8590]" : "text-[#c9d1d9]"}`}>
                  {idx + 1}. {step.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Technical Notes Section */}
      {ticket.technicalNotes && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Technical Notes</h2>
          <div className="space-y-3">
            {ticket.technicalNotes.map((note, idx) => (
              <div key={idx} className="bg-[#2d333b] rounded-lg p-3 text-sm text-[#c9d1d9]">
                {note}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Architecture Flow Section */}
      {ticket.architectureFlow && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Architecture Flow</h2>
          <div className="flex flex-wrap items-center gap-2 py-4">
            {ticket.architectureFlow.map((step, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <div className="bg-[#1a3a5c] border border-[#58a6ff] rounded-lg px-4 py-2 text-sm text-[#58a6ff] font-medium">
                  {step.from}
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[#6e7681] text-xs">{step.action}</span>
                  <span className="text-[#58a6ff]">→</span>
                </div>
                {idx === ticket.architectureFlow!.length - 1 && (
                  <div className="bg-[#1a3a1a] border border-[#3fb950] rounded-lg px-4 py-2 text-sm text-[#3fb950] font-medium">
                    {step.to}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Code Snippets Section */}
      {ticket.codeSnippets && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Code Reference</h2>
          <div className="space-y-4">
            {ticket.codeSnippets.map((snippet, idx) => (
              <div key={idx}>
                <h3 className="text-[#a78bfa] text-sm font-semibold mb-2">{snippet.title}</h3>
                <pre className="code-block overflow-x-auto">
                  <code>{snippet.code}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Root Cause Section */}
      {ticket.rootCause && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Root Cause: Why Sleep Kills Connection
          </h2>
          <div className="finding">
            <div className="finding-title">{ticket.rootCause.title}</div>
            <p className="text-sm text-[#c9d1d9] whitespace-pre-line">{ticket.rootCause.description}</p>
          </div>
        </div>
      )}

      {/* Solution Section */}
      {ticket.solution && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Creative Solution: Delay Prompts
          </h2>
          <p className="text-sm text-[#c9d1d9] mb-4">
            Instead of fixing infrastructure, trick the agent with prompts that create delays using commands that <strong>keep outputting</strong>.
          </p>
          <div className="finding success">
            <div className="finding-title">{ticket.solution.title}</div>
            <p className="text-sm text-[#c9d1d9]">{ticket.solution.description}</p>
          </div>

          {/* Prompts */}
          {ticket.prompts?.map((prompt, idx) => (
            <div key={idx} className="mt-6">
              <h3 className="text-[#a78bfa] text-sm font-semibold mb-3">{prompt.title}</h3>
              <div className="bg-[#1e1e1e] border border-[#333] rounded-lg p-4">
                <h4 className="text-[#fbbf24] text-sm font-semibold mb-2">User Prompt</h4>
                <div className="code-block text-[#a5d6ff] whitespace-pre-wrap">{prompt.userPrompt}</div>
                <p className="text-[#8b949e] text-[13px] mt-3">
                  <strong>Why it works:</strong> {prompt.why}
                </p>
                {prompt.code && (
                  <div className="code-block mt-3">{prompt.code}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Testing Plan Section */}
      {ticket.testingPlan && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Testing Plan</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-3 px-3 text-[#60a5fa] bg-[#1e1e1e]">Prompt</th>
                <th className="text-left py-3 px-3 text-[#60a5fa] bg-[#1e1e1e]">Expected Behavior</th>
                <th className="text-left py-3 px-3 text-[#60a5fa] bg-[#1e1e1e]">Result</th>
              </tr>
            </thead>
            <tbody>
              {ticket.testingPlan.map((row, idx) => (
                <tr key={idx} className="border-b border-[#333]">
                  <td className="py-3 px-3 text-[#c9d1d9]">{row.prompt}</td>
                  <td className="py-3 px-3 text-[#c9d1d9]">{row.expected}</td>
                  <td className="py-3 px-3 text-[#c9d1d9]">{row.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Streaming Fix Section */}
      {ticket.streamingFix && (
        <div className="bg-card rounded-lg p-5 mb-5">
          <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">
            Streaming Fix (Separate Issue)
          </h2>
          <p className="text-sm text-[#c9d1d9] mb-4">
            Text appearing in clumps is caused by <code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded">useState</code> triggering re-renders on every chunk.
          </p>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#333]">
                <th className="text-left py-3 px-3 text-[#60a5fa] bg-[#1e1e1e]">Current</th>
                <th className="text-left py-3 px-3 text-[#60a5fa] bg-[#1e1e1e]">Fix</th>
              </tr>
            </thead>
            <tbody>
              {ticket.streamingFix.map((row, idx) => (
                <tr key={idx} className="border-b border-[#333]">
                  <td className="py-3 px-3 text-[#c9d1d9]"><code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded">{row.current}</code></td>
                  <td className="py-3 px-3 text-[#c9d1d9]"><code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded">{row.fix}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm text-[#7d8590] mt-4">
            This is a ~4 hour fix in <code className="bg-[#1e1e1e] px-1.5 py-0.5 rounded">useChatState.ts</code>. See archive/5-quick-fix-detailed.html for code.
          </p>
        </div>
      )}

      {/* Files Section */}
      <div className="bg-card rounded-lg p-5 mb-5">
        <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Files</h2>
        <ul className="list-disc pl-6 text-sm text-[#c9d1d9] space-y-2">
          {ticket.files.map((file, idx) => (
            <li key={idx}><strong>{file.split(" - ")[0]}</strong> - {file.split(" - ")[1]}</li>
          ))}
        </ul>
      </div>

      {/* Next Steps Section */}
      <div className="bg-card rounded-lg p-5 mb-5">
        <h2 className="text-[#60a5fa] text-base font-semibold mb-4 pb-2 border-b border-[#333]">Next Steps</h2>
        <ol className="list-decimal pl-6 text-sm text-[#c9d1d9] space-y-2">
          {ticket.nextSteps.map((step, idx) => (
            <li key={idx}>{step}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
