"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { commands } from "@/data/site";

const aliases: Record<string, string> = {
  whoami: "about",
  work: "projects",
  posts: "writing",
  notes: "writing",
  experiments: "projects",
  lab: "projects",
  email: "contact",
};

type Line =
  | { kind: "cmd"; text: string }
  | { kind: "out"; text: string; dim?: boolean }
  | { kind: "ai"; text: string; streaming?: boolean }
  | { kind: "br" };

const INIT_LINES: Line[] = [
  { kind: "out", text: "welcome to xiaohei.dev — a quiet personal console." },
  { kind: "out", text: 'type "help" for commands, or just ask me anything.', dim: true },
  { kind: "br" },
];

const ALL_CMDS = [
  ...commands.map((c) => c.command),
  ...Object.keys(aliases),
  "help",
  "clear",
];

export function TerminalHome() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<Line[]>(INIT_LINES);
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const [isTyping, setIsTyping] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const addLines = useCallback((...newLines: Line[]) => {
    setLines((prev) => [...prev, ...newLines]);
  }, []);

  const runCommand = useCallback(async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 49)]);
    setHistIdx(-1);
    addLines({ kind: "cmd", text: trimmed });

    const lower = trimmed.toLowerCase();
    const resolved = aliases[lower] ?? lower;

    if (resolved === "clear") {
      setLines([]);
      return;
    }

    if (resolved === "help") {
      addLines(
        { kind: "out", text: "available commands:" },
        ...commands.map((c) => ({
          kind: "out" as const,
          text: `  ${c.command.padEnd(14)}${c.description}`,
          dim: true,
        })),
        { kind: "out", text: "  clear         clear the terminal", dim: true },
        { kind: "out", text: "  — or ask anything in plain text, I'll respond.", dim: true },
        { kind: "br" }
      );
      return;
    }

    const matched = commands.find((c) => c.command === resolved);
    if (matched) {
      addLines({ kind: "out", text: `opening ${matched.command}...`, dim: true }, { kind: "br" });
      setTimeout(() => {
        if (matched.href.startsWith("mailto:")) {
          window.location.href = matched.href;
        } else {
          router.push(matched.href);
        }
      }, 280);
      return;
    }

    // AI fallback
    setIsTyping(true);
    setLines((prev) => [...prev, { kind: "ai", text: "", streaming: true }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: trimmed }] }),
      });

      if (!res.body) throw new Error("no body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let full = "";
      let buf = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const parts = buf.split("\n");
        buf = parts.pop() ?? "";
        for (const part of parts) {
          if (!part.startsWith("data: ")) continue;
          const data = part.slice(6).trim();
          if (data === "[DONE]") break;
          try {
            const json = JSON.parse(data);
            const delta = json.choices?.[0]?.delta?.content ?? "";
            full += delta;
            setLines((prev) => {
              const next = [...prev];
              const last = next[next.length - 1];
              if (last?.kind === "ai") next[next.length - 1] = { kind: "ai", text: full, streaming: true };
              return next;
            });
          } catch {
            // ignore parse errors on partial chunks
          }
        }
      }

      setLines((prev) => {
        const next = [...prev];
        const last = next[next.length - 1];
        if (last?.kind === "ai") next[next.length - 1] = { kind: "ai", text: full, streaming: false };
        return [...next, { kind: "br" }];
      });
    } catch {
      setLines((prev) => {
        const next = [...prev];
        const last = next[next.length - 1];
        if (last?.kind === "ai") next[next.length - 1] = { kind: "ai", text: "connection error.", streaming: false };
        return [...next, { kind: "br" }];
      });
    } finally {
      setIsTyping(false);
    }
  }, [addLines, router]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (isTyping || !input.trim()) return;
    const val = input;
    setInput("");
    runCommand(val);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(histIdx + 1, cmdHistory.length - 1);
      setHistIdx(next);
      setInput(cmdHistory[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(histIdx - 1, -1);
      setHistIdx(next);
      setInput(next === -1 ? "" : cmdHistory[next]);
    } else if (e.key === "Tab") {
      e.preventDefault();
      if (!input) return;
      const match = ALL_CMDS.find(
        (c) => c.startsWith(input.toLowerCase()) && c !== input.toLowerCase()
      );
      if (match) setInput(match);
    }
  }

  const suggestions = input
    ? ALL_CMDS.filter((c) => c.startsWith(input.toLowerCase())).slice(0, 5)
    : [];

  return (
    <div className="t-root" onClick={() => inputRef.current?.focus()}>
      <div className="t-body">
        <div className="t-inner">
          {lines.map((line, i) => {
            if (line.kind === "br") return <div key={i} className="t-br" />;
            if (line.kind === "cmd")
              return (
                <div key={i} className="t-line t-cmd">
                  <span className="t-prompt">›</span>
                  <span>{line.text}</span>
                </div>
              );
            if (line.kind === "out")
              return (
                <div key={i} className={`t-line t-out${line.dim ? " t-dim" : ""}`}>
                  {line.text}
                </div>
              );
            if (line.kind === "ai")
              return (
                <div key={i} className="t-ai">
                  <div className="t-ai-row">
                    <span className="t-ai-label">xiaohei</span>
                    <span className="t-ai-text">{line.text}</span>
                    {line.streaming && <span className="t-cursor" />}
                  </div>
                </div>
              );
            return null;
          })}
          <div ref={bottomRef} />
        </div>
      </div>

      {suggestions.length > 0 && (
        <div className="t-suggestions">
          {suggestions.map((s) => (
            <button
              key={s}
              className="t-suggestion-chip"
              onMouseDown={(e) => { e.preventDefault(); setInput(s); inputRef.current?.focus(); }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="t-input-row">
        <form onSubmit={onSubmit} className="t-form">
          <span className="t-prompt">›</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => { setInput(e.target.value); setHistIdx(-1); }}
            onKeyDown={onKeyDown}
            autoFocus
            autoComplete="off"
            spellCheck={false}
            disabled={isTyping}
            placeholder={isTyping ? "xiaohei is thinking..." : "type a command or ask anything..."}
            className="t-input"
            aria-label="Terminal input"
          />
          {!isTyping && <span className="t-cursor" />}
        </form>
      </div>
    </div>
  );
}
