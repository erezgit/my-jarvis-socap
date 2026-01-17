"use client";

import { useEffect, useRef, useState } from "react";
import { Terminal, Loader2, AlertCircle, RefreshCw } from "lucide-react";

// Terminal WebSocket URL - connects to VK backend's /terminal path
const getTerminalWsUrl = () => {
  // In production, use the Fly.io URL
  // In development, connect to local VK backend
  const host = typeof window !== "undefined"
    ? window.location.hostname === "localhost"
      ? "localhost:3100"
      : "my-jarvis-agent-vk.fly.dev"
    : "my-jarvis-agent-vk.fly.dev";

  const protocol = host.includes("localhost") ? "ws" : "wss";
  return `${protocol}://${host}/terminal`;
};

type ConnectionStatus = "connecting" | "connected" | "disconnected" | "error";

export default function TerminalPage() {
  const terminalRef = useRef<HTMLDivElement>(null);
  const termInstanceRef = useRef<any>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const fitAddonRef = useRef<any>(null);
  const [status, setStatus] = useState<ConnectionStatus>("connecting");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const connectTerminal = async () => {
    if (!terminalRef.current) return;

    setStatus("connecting");
    setErrorMessage("");

    try {
      // Dynamically import xterm (client-side only)
      const { Terminal } = await import("@xterm/xterm");
      const { FitAddon } = await import("@xterm/addon-fit");

      // Import CSS
      await import("@xterm/xterm/css/xterm.css");

      // Clean up existing terminal
      if (termInstanceRef.current) {
        termInstanceRef.current.dispose();
      }
      if (wsRef.current) {
        wsRef.current.close();
      }

      // Create terminal with dark theme
      const term = new Terminal({
        cursorBlink: true,
        fontSize: 14,
        fontFamily: 'Menlo, Monaco, "Courier New", monospace',
        theme: {
          background: "#1e1e1e",
          foreground: "#cccccc",
          cursor: "#ffffff",
          cursorAccent: "#1e1e1e",
          selectionBackground: "#264f78",
          black: "#1e1e1e",
          red: "#f44747",
          green: "#6a9955",
          yellow: "#dcdcaa",
          blue: "#569cd6",
          magenta: "#c586c0",
          cyan: "#4ec9b0",
          white: "#d4d4d4",
          brightBlack: "#808080",
          brightRed: "#f44747",
          brightGreen: "#6a9955",
          brightYellow: "#dcdcaa",
          brightBlue: "#569cd6",
          brightMagenta: "#c586c0",
          brightCyan: "#4ec9b0",
          brightWhite: "#ffffff",
        },
      });

      // Load fit addon for responsive sizing
      const fitAddon = new FitAddon();
      term.loadAddon(fitAddon);

      // Open terminal in container
      term.open(terminalRef.current);
      fitAddon.fit();

      termInstanceRef.current = term;
      fitAddonRef.current = fitAddon;

      // Connect WebSocket to terminal server
      const wsUrl = getTerminalWsUrl();
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        setStatus("connected");
        term.write("\x1b[32m● Connected to terminal server\x1b[0m\r\n\r\n");
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.type === "data") {
            term.write(msg.data);
          } else if (msg.type === "connected") {
            term.write(`\x1b[90mSession: ${msg.termId}\x1b[0m\r\n`);
          } else if (msg.type === "exit") {
            term.write("\r\n\x1b[31m● Terminal session ended\x1b[0m\r\n");
            setStatus("disconnected");
          }
        } catch (e) {
          // Handle non-JSON messages
          term.write(event.data);
        }
      };

      ws.onerror = (error) => {
        console.error("WebSocket error:", error);
        setStatus("error");
        setErrorMessage("Failed to connect to terminal server");
      };

      ws.onclose = () => {
        if (status !== "error") {
          setStatus("disconnected");
        }
      };

      // Send user input to server
      term.onData((data) => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: "data", data }));
        }
      });

      // Handle resize
      const handleResize = () => {
        fitAddon.fit();
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(
            JSON.stringify({
              type: "resize",
              cols: term.cols,
              rows: term.rows,
            })
          );
        }
      };

      window.addEventListener("resize", handleResize);

      // Cleanup function
      return () => {
        window.removeEventListener("resize", handleResize);
        ws.close();
        term.dispose();
      };
    } catch (error) {
      console.error("Terminal initialization error:", error);
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to initialize terminal"
      );
    }
  };

  useEffect(() => {
    connectTerminal();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
      if (termInstanceRef.current) {
        termInstanceRef.current.dispose();
      }
    };
  }, []);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#333]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#f0883e]/20 flex items-center justify-center">
            <Terminal className="w-5 h-5 text-[#f0883e]" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-white">Terminal</h1>
            <p className="text-sm text-gray-400">
              Interactive shell with Claude Code CLI
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Connection status */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#252525]">
            {status === "connecting" && (
              <>
                <Loader2 className="w-4 h-4 text-yellow-400 animate-spin" />
                <span className="text-sm text-yellow-400">Connecting...</span>
              </>
            )}
            {status === "connected" && (
              <>
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-sm text-green-400">Connected</span>
              </>
            )}
            {status === "disconnected" && (
              <>
                <div className="w-2 h-2 rounded-full bg-gray-400" />
                <span className="text-sm text-gray-400">Disconnected</span>
              </>
            )}
            {status === "error" && (
              <>
                <AlertCircle className="w-4 h-4 text-red-400" />
                <span className="text-sm text-red-400">Error</span>
              </>
            )}
          </div>

          {/* Reconnect button */}
          {(status === "disconnected" || status === "error") && (
            <button
              onClick={connectTerminal}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#58a6ff] text-white text-sm hover:bg-[#4a90e2] transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Reconnect
            </button>
          )}
        </div>
      </div>

      {/* Terminal container */}
      <div className="flex-1 p-4 bg-[#1e1e1e]">
        {status === "error" && (
          <div className="mb-4 p-4 rounded-lg bg-red-500/10 border border-red-500/30">
            <div className="flex items-center gap-2 text-red-400">
              <AlertCircle className="w-5 h-5" />
              <span className="font-medium">Connection Error</span>
            </div>
            <p className="mt-2 text-sm text-red-300">{errorMessage}</p>
            <p className="mt-2 text-xs text-gray-400">
              Make sure the terminal server is running on the VK backend.
            </p>
          </div>
        )}
        <div
          ref={terminalRef}
          className="h-full w-full rounded-lg overflow-hidden"
          style={{ backgroundColor: "#1e1e1e" }}
        />
      </div>

      {/* Footer hints */}
      <div className="px-6 py-3 border-t border-[#333] bg-[#1a1a1a]">
        <div className="flex items-center gap-6 text-xs text-gray-500">
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#333] text-gray-400">
              claude
            </kbd>{" "}
            Start Claude Code session
          </span>
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#333] text-gray-400">
              Ctrl+C
            </kbd>{" "}
            Interrupt
          </span>
          <span>
            <kbd className="px-1.5 py-0.5 rounded bg-[#333] text-gray-400">
              Ctrl+D
            </kbd>{" "}
            Exit
          </span>
        </div>
      </div>
    </div>
  );
}
