import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    return new Response(
      'data: {"choices":[{"delta":{"content":"AI not configured. Add DEEPSEEK_API_KEY to environment variables."}}]}\ndata: [DONE]\n\n',
      { headers: { "Content-Type": "text/event-stream" } }
    );
  }

  try {
    const upstream = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          {
            role: "system",
            content: `You are xiaohei, the AI presence on this personal terminal website. Rules:
- Reply in 1-3 short lines max
- Plain text only, absolutely no markdown, no asterisks, no bullet symbols
- Casual and thoughtful, like a quiet engineer
- Owner context: R&D engineer in Shanghai, builds AI tools
- Projects: CyberCupid (AI matchmaking agent), Bookmate Xiaohei (AI reading assistant), xiaohei.dev (this terminal site)
- Writing: AI Coding, Product Notes, Personal Systems, Reading & Attention`,
          },
          ...messages,
        ],
        stream: true,
        max_tokens: 200,
      }),
    });

    if (!upstream.ok) {
      const msg = `API error ${upstream.status}`;
      return new Response(
        `data: {"choices":[{"delta":{"content":"${msg}"}}]}\ndata: [DONE]\n\n`,
        { headers: { "Content-Type": "text/event-stream" } }
      );
    }

    return new Response(upstream.body, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        "X-Accel-Buffering": "no",
      },
    });
  } catch {
    return new Response(
      'data: {"choices":[{"delta":{"content":"connection error."}}]}\ndata: [DONE]\n\n',
      { headers: { "Content-Type": "text/event-stream" } }
    );
  }
}
