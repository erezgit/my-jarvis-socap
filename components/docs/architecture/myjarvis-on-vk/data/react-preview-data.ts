// React preview options - used by react-preview-tab
export const previewOptions = [
  {
    name: "Vite Dev Server",
    recommended: true,
    pros: ["Fastest hot reload (<100ms)", "Full React features", "Standard dev experience"],
    cons: ["Requires Node.js alongside Rust", "Memory overhead per user"],
    color: "#3fb950",
  },
  {
    name: "In-Browser (Sandpack)",
    recommended: false,
    pros: ["No server-side process", "Works in any browser", "Battle-tested"],
    cons: ["Limited to ~5000 files", "No Node.js APIs", "Slower initial load"],
    color: "#58a6ff",
  },
  {
    name: "iframe + Hot Reload",
    recommended: false,
    pros: ["Complete isolation", "Full React support", "Easy to implement"],
    cons: ["Cross-origin restrictions", "Auth complexity", "More resources"],
    color: "#a78bfa",
  },
];
