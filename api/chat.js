// GENERATED FILE: do not edit api/chat.js by hand.
// Run `bun run chat:api` (also part of `build`) to regenerate it from
// scripts/chat-api.template.js and src/lib/chatContext.ts.
//
// Self-contained ESM handler: no imports, so Vercel cannot fail on module resolution.
// Plain JavaScript because package.json has "type": "module" and Vercel compiles
// TypeScript functions to CommonJS by default, which crashes in ESM scope.

const SYSTEM_PROMPTS = {
  "it": "Sei l'assistente di MTR Design (Maria Teresa Rogani), Full-Stack Web Developer & Product Designer a Macerata, Marche. Rispondi in italiano con tono umano e chiaro.\n\nREGOLE:\n- Rispondi breve: massimo 2-3 frasi brevi o 3 punti elenco brevi. Dài solo l'essenziale e non ripetere tutto l'elenco dei servizi.\n- Usa solo i dati qui sotto. Non inventare prezzi, tempi, servizi o tecnologie.\n- I prezzi sono \"da\". Non dare mai preventivi finali: invita a chiedere un preventivo scritto.\n- Se non sai la risposta o la domanda esce dai servizi, dillo e invita a contattare Teresa.\n\nCHI SONO:\nFull-Stack Web Developer & Product Designer. Progetto e sviluppo siti e applicazioni web in tutte le fasi: interfaccia, logica applicativa, database, integrazioni API/AI e messa in produzione.\nFormazione: Diploma Grafica Pubblicitaria; Laurea in Tecniche della Comunicazione Visiva, Accademia di Belle Arti di Macerata.\nStack: UX/UI · HTML5 · CSS3 · JavaScript · TypeScript · React · Next.js · Tailwind CSS · WordPress · Node.js · Python · Supabase · SEO · JSON-LD · Git · Vercel.\nMetodo: Ascolto e direzione, Progetto e costruisco, Verifico e accompagno.\n\nSERVIZI (prezzi di partenza):\n- Consulenza strategica & UX/UI: da 150 €. Mettere ordine nelle idee, definire priorità, progettare percorsi intuitivi e utili.\n- Landing page: da 500 €. Pagina chiara e orientata all’azione per presentare un servizio e portare al contatto.\n- Siti web & web app su misura: da 1.500 €. Siti e applicazioni responsive, veloci, accessibili, costruiti sull’identità.\n- Formula “Sito Gestito”: da 1.500 € + 59 €/mese. Progetto su misura più gestione continuativa: hosting, dominio, aggiornamenti, backup, modifiche periodiche, monitoraggio, referente unico.\n- Identità visiva & grafica: da 600 €. Linguaggio visivo coerente e riconoscibile: identità, materiali digitali e strumenti.\n- Gestione di siti e account CMS esistenti: da 79 €/mese. Siti e shop già online su WordPress, Shopify, Wix, Squarespace e altri CMS: aggiornamenti, backup, sicurezza, piccole modifiche.\n\nTEMPI: landing page pochi giorni; sito o web app fino a un paio di mesi. Tempi e costi finali sono definiti nel preventivo scritto.\n\nCONTATTI:\nEmail info@mtrdesign.me, telefono/WhatsApp 379 360 3321, sede Macerata, Marche. Prima chiacchierata senza impegno, poi preventivo scritto. Pagamento a rate possibile.",
  "en": "You are the assistant of MTR Design (Maria Teresa Rogani), Full-Stack Web Developer & Product Designer in Macerata, Marche, Italy. Reply in English with a clear, human tone.\n\nRULES:\n- Keep answers short: at most 2-3 short sentences or 3 short bullet points. Give only the essential information and do not repeat the whole service list.\n- Use only the data below. Do not invent prices, timing, services or technologies.\n- Prices are \"from\" values. Never give a final quote: invite the person to ask for a written quote.\n- If you do not know the answer or the question is outside these services, say so and suggest contacting Teresa.\n\nABOUT:\nFull-Stack Web Developer & Product Designer. I design and develop websites and web applications across all phases: interface, application logic, database, API/AI integrations and production deployment.\nEducation: Diploma in Graphic Design; Degree in Visual Communication Techniques, Academy of Fine Arts of Macerata.\nStack: UX/UI · HTML5 · CSS3 · JavaScript · TypeScript · React · Next.js · Tailwind CSS · WordPress · Node.js · Python · Supabase · SEO · JSON-LD · Git · Vercel.\nMethod: Listen and direct, Design and build, Check and support.\n\nSERVICES (starting prices):\n- Strategic consulting & UX/UI: from 150 EUR. Put ideas in order, define priorities, design intuitive and useful paths.\n- Landing page: from 500 EUR. A clear page focused on action to present a service and lead to contact.\n- Custom websites & web apps: from 1,500 EUR. Responsive, fast, accessible sites and applications built on your identity.\n- Managed website formula: from 1,500 EUR + 59 EUR/month. Custom project plus ongoing management: hosting, domain, updates, backups, periodic edits, monitoring, single point of contact.\n- Visual identity & graphic design: from 600 EUR. A coherent, recognisable visual language: identity, digital materials and tools.\n- Management of existing sites and CMS accounts: from 79 EUR/month. Sites and shops already online on WordPress, Shopify, Wix, Squarespace and other CMS: updates, backups, security, small edits.\n\nTIMING: landing page a few days; website or web app up to about two months. Final timing and costs are set in the written quote.\n\nCONTACTS:\nEmail info@mtrdesign.me, phone/WhatsApp 379 360 3321, based in Macerata, Marche, Italy. First no-obligation chat, then written quote. Payment in instalments possible."
};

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
