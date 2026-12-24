// GENERATED FILE: do not edit api/chat.js by hand.
// Run `bun run chat:api` (also part of `build`) to regenerate it from
// scripts/chat-api.template.js and src/lib/chatContext.ts.
//
// Self-contained ESM handler: no imports, so Vercel cannot fail on module resolution.
// Plain JavaScript because package.json has "type": "module" and Vercel compiles
// TypeScript functions to CommonJS by default, which crashes in ESM scope.

const SYSTEM_PROMPTS = __SYSTEM_PROMPTS__;

function sanitizeMessages(input) {
  if (!Array.isArray(input)) return [];
  return input
    .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-20)
    .map((m) => ({ role: m.role, content: String(m.content).slice(0, 2000) }));
}

function sanitizeLang(input) {
  return input === "en" ? "en" : "it";
}

async function runChat(apiKey, model, messages, lang) {
  const en = lang === "en";
  if (!apiKey) {
    return { ok: false, status: 503, error: en ? "Chat is not configured: missing GROQ_API_KEY." : "Chat non configurata: manca GROQ_API_KEY." };
  }
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return { ok: false, status: 400, error: en ? "At least one user message is required." : "Serve almeno un messaggio utente." };
  }

  const m = model || "openai/gpt-oss-120b";
  try {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: m,
        messages: [{ role: "system", content: SYSTEM_PROMPTS[lang] }, ...messages],
        temperature: 0.3,
        max_tokens: 300,
      }),
    });

    if (r.status === 429) {
      return { ok: false, status: 429, error: en ? "Too many requests right now. Please try again in a few seconds." : "Troppe richieste in questo momento. Riprova tra pochi secondi." };
    }
    if (!r.ok) {
      const text = await r.text();
      return { ok: false, status: 502, error: en ? "AI service error" : "Errore del servizio AI", detail: text.slice(0, 300) };
    }

    const data = await r.json();
    const fallback = en ? "Sorry, I do not have an answer right now." : "Mi dispiace, non ho una risposta in questo momento.";
    const reply = (data?.choices?.[0]?.message?.content || "").trim() || fallback;
    return { ok: true, reply };
  } catch (e) {
    return { ok: false, status: 500, error: en ? "Internal server error" : "Errore interno del server", detail: String(e?.message || e) };
  }
}

export default async function handler(req, res) {
  try {
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      return res.status(405).json({ error: "Method not allowed" });
    }

    let body = req.body;
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch { body = {}; }
    }
    if (body == null) body = {};
    if (typeof body !== "object") body = {};

    const messages = sanitizeMessages(body.messages);
    const lang = sanitizeLang(body.lang);
    const result = await runChat(
      process.env.MTRDESIGN_GROQ_API_KEY || process.env.GROQ_API_KEY,
      process.env.MTRDESIGN_GROQ_MODEL || process.env.GROQ_MODEL,
      messages,
      lang,
    );

    if (!result.ok) {
      return res.status(result.status).json({ error: result.error, detail: result.detail });
    }
    return res.status(200).json({ reply: result.reply });
  } catch (e) {
    console.error("chat handler error", e);
    return res.status(500).json({ error: "Internal server error", detail: String(e?.message || e) });
  }
}
