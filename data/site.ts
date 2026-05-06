export const commands = [
  { command: "about", description: "who I am", href: "/about" },
  { command: "projects", description: "things I built", href: "/projects" },
  { command: "writing", description: "essays and notes", href: "/writing" },
  { command: "lab", description: "experiments in AI coding", href: "/projects" },
  { command: "now", description: "what I am focusing on", href: "/about#now" },
  { command: "contact", description: "ways to reach me", href: "mailto:hello@xiaohei.dev" }
] as const;

export const projects = [
  {
    title: "CyberCupid",
    status: "active",
    description: "An AI-powered matchmaking agent that learns your taste.",
    tags: ["ai", "matching", "nlp", "python"],
    version: "v0.3.1",
    date: "May 12, 2025",
    preview: "MATCH FOUND\ncompatibility: 92%\nest. connection: high"
  },
  {
    title: "Bookmate Xiaohei",
    status: "active",
    description: "Your AI reading buddy that understands you.",
    tags: ["ai", "reading", "assistant", "react"],
    version: "v1.1.0",
    date: "Apr 18, 2025",
    preview: "xiaohei:\nThis chapter is great.\nShall we take some notes?\n> y_"
  },
  {
    title: "xiaohei.dev",
    status: "live",
    description: "This terminal-style portfolio and digital workspace.",
    tags: ["web", "terminal", "typescript", "next"],
    version: "v1.0.0",
    date: "Mar 30, 2025",
    preview: "xiaohei.dev ~\n> whoami\nbuilder. thinker. learner.\n> _"
  }
] as const;

export const writingGroups = [
  {
    name: "AI Coding",
    count: 9,
    articles: [
      ["The Intent Behind the Prompt", "May 18, 2025"],
      ["Vibe Coding Is an Interface Problem", "Apr 28, 2025"],
      ["AI Pair Programming Patterns That Stick", "Apr 12, 2025"]
    ]
  },
  {
    name: "Product Notes",
    count: 7,
    articles: [
      ["From Idea to Useful: A Product Building Loop", "May 02, 2025"],
      ["Feedback Is Data, Not Direction", "Apr 19, 2025"]
    ]
  },
  {
    name: "Personal Systems",
    count: 8,
    articles: [
      ["My Weekly Review Ritual", "May 11, 2025"],
      ["Designing a Calm Default Day", "Apr 06, 2025"]
    ]
  },
  {
    name: "Reading & Attention",
    count: 8,
    articles: [
      ["What I'm Reading: Spring 2025", "May 04, 2025"],
      ["Attention Is the Real Scarcity", "Mar 22, 2025"]
    ]
  }
] as const;
