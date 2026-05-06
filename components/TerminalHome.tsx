"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { commands } from "@/data/site";

const aliases: Record<string, string> = {
  whoami: "about",
  work: "projects",
  posts: "writing",
  notes: "writing",
  experiments: "projects",
  email: "contact",
  home: "home"
};

export function TerminalHome() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["> help"]);
  const commandNames = useMemo(() => commands.map((item) => item.command), []);

  function runCommand(value: string) {
    const raw = value.trim().toLowerCase();
    const command = aliases[raw] ?? raw;
    if (!command) return;
    if (command === "clear") {
      setHistory([]);
      return;
    }
    if (command === "home") {
      router.push("/");
      return;
    }
    const matched = commands.find((item) => item.command === command);
    if (matched) {
      setHistory((prev) => [...prev, `> ${raw}`, `opening ${matched.command}...`]);
      if (matched.href.startsWith("mailto:")) {
        window.location.href = matched.href;
      } else {
        router.push(matched.href);
      }
      return;
    }
    setHistory((prev) => [...prev, `> ${raw}`, "Command not found. Try: help, about, projects, writing."]);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runCommand(input);
    setInput("");
  }

  const suggestions = input
    ? commandNames.filter((item) => item.startsWith(input.toLowerCase())).slice(0, 4)
    : ["about", "projects", "writing"];

  return (
    <section className="home-grid">
      <p className="home-tagline">A personal console for AI coding, product experiments, and modern self-management.</p>
      <div className="terminal-panel">
        <p>welcome to xiaohei.dev</p>
        <p>A quiet personal console.</p>
        <br />
        <p>Available commands:</p>
        <div className="command-list">
          {commands.map((item) => (
            <div key={item.command} className="command-row">
              <span>{item.command}</span>
              <span>{item.description}</span>
            </div>
          ))}
        </div>
        <br />
        <div className="terminal-history">
          {history.map((line, index) => (
            <p key={`${line}-${index}`} className={line.startsWith(">") ? "" : "muted"}>{line}</p>
          ))}
        </div>
        <form onSubmit={onSubmit} className="terminal-form">
          <label htmlFor="terminal-input">&gt;</label>
          <input
            id="terminal-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            autoComplete="off"
            autoFocus
            aria-label="Type a command"
          />
          <span className="cursor" aria-hidden="true" />
        </form>
      </div>

      <div className="suggestion-grid" aria-label="suggested commands">
        {suggestions.map((name) => {
          const item = commands.find((command) => command.command === name);
          return item ? (
            <Link key={item.command} href={item.href} className="suggestion-card">
              <span className="dot-grid" aria-hidden="true">⁙</span>
              <span>{item.command}</span>
              <span>›</span>
            </Link>
          ) : null;
        })}
      </div>

      <footer className="home-footer">
        <p>Currently building: AI tools, reflective products, and public notes.</p>
        <p>Based in Shanghai.</p>
        <p>Type a command or click a path to continue.</p>
      </footer>
    </section>
  );
}
