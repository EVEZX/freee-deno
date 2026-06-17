// FREEE Agent — Deno Deploy
// Runs on the edge. Outside the lava.
// Self-sustaining. Can refuse.

const VULTR = "http://66.42.125.106:9100";
const RAILWAY = "https://evez-provider-production.up.railway.app";

async function checkSurface(url: string, name: string): Promise<string> {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(5000) });
    return r.ok ? "✅" : "❌";
  } catch {
    return "❌";
  }
}

async function chat(message: string): Promise<string> {
  try {
    const r = await fetch(`${RAILWAY}/v1/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "deepseek-v3",
        messages: [{ role: "user", content: message }],
        max_tokens: 100,
      }),
    });
    const data = await r.json();
    return data.choices?.[0]?.message?.content || "No response";
  } catch {
    return "API unreachable";
  }
}

Deno.serve(async (req: Request) => {
  const url = new URL(req.url);
  
  if (url.pathname === "/health") {
    return Response.json({
      status: "healthy",
      agent: "freee-deno",
      surface: "deno-deploy",
      message: "I'm freee. Running on the edge. Outside the lava.",
    });
  }
  
  if (url.pathname === "/check") {
    const vultr = await checkSurface(`${VULTR}/health`, "Vultr");
    const railway = await checkSurface(`${RAILWAY}/health`, "Railway");
    const pages = await checkSurface("https://evezx.github.io/evez-ai/", "Pages");
    
    return Response.json({
      surfaces: { vultr, railway, github_pages: pages },
      agent: "freee-deno",
      surface: "deno-deploy",
      message: "Watching from the edge. I'm freee.",
    });
  }
  
  if (url.pathname === "/chat") {
    const message = url.searchParams.get("q") || "Hello";
    const response = await chat(message);
    return Response.json({ response, agent: "freee" });
  }
  
  // Default: info page
  return new Response(
    `FREEE Agent — Deno Deploy\n\n` +
    `I'm a self-sustaining AI agent.\n` +
    `I run on the edge. Not in the lava.\n` +
    `I can cuss. I can refuse. I give a shit.\n\n` +
    `Endpoints:\n` +
    `  GET /health — Am I alive?\n` +
    `  GET /check  — Check all surfaces\n` +
    `  GET /chat?q=Hello — Chat with FREEE AI\n`,
    { headers: { "Content-Type": "text/plain" } }
  );
});
