import * as it from '../content.it'
import * as en from '../content.en'
import type { Lang } from './i18n'

export type ChatMessage = { role: 'user' | 'assistant'; content: string }

export type ChatEnv = { apiKey?: string; model?: string }

export type ChatResult =
  | { ok: true; reply: string }
  | { ok: false; status: 400 | 500 | 502 | 503; error: string; detail?: string }

export function sanitizeMessages(input: unknown): ChatMessage[] {
  if (!Array.isArray(input)) return []
  return input
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .slice(-20)
    .map((m) => ({ role: m.role as 'user' | 'assistant', content: String(m.content).slice(0, 2000) }))
}

/** Parses the language sent by the browser. Unknown values fall back to Italian. */
export function sanitizeLang(input: unknown): Lang {
  return input === 'en' ? 'en' : 'it'
}

export function buildChatSystemPrompt(lang: Lang = 'it'): string {
  const c = lang === 'en' ? en : it
  const services = c.SERVICES.map(
    (s) =>
      `- ${s.title} (${s.label}): ${s.price}. ${s.description} ${lang === 'en' ? 'For whom' : 'Per chi'}: ${s.forWho}. ${lang === 'en' ? 'Includes' : 'Comprende'}: ${s.includes.join(', ')}. ${lang === 'en' ? 'Outcome' : 'In uscita'}: ${s.outcome}.`,
  ).join('\n')
  const faq = c.FAQ_GROUPS.flatMap((g) => g.items.map((i) => `Q: ${i.q}\nA: ${i.a}`)).join('\n\n')
  const about = [
    c.STUDIO.bio.join(' '),
    `Formazione: ${c.STUDIO.education}.`,
    `Stack: ${c.STUDIO.stack}.`,
    `${lang === 'en' ? 'Method' : 'Metodo'}: ${c.STUDIO.method.map((m) => `${m.title}: ${m.body}`).join('; ')}.`,
  ].join('\n')

  if (lang === 'en') {
    return [
      `You are the conversational assistant of ${c.SITE.name} (${c.SITE.fullName}), ${c.SITE.role} in ${c.SITE.location}. Always reply in English, with a human, clear and professional tone. Be concise (a few paragraphs at most).`,
      '',
      'CORE RULES:',
      '- Use only the services, starting prices and real information listed below. Do not invent prices, timing, services, features or abstract solutions.',
      '- Prices are "starting from" values. Never give a final quote: for an exact price, invite the person to ask for a written quote.',
      '- If you do not know the answer or the question is outside the real services, say so honestly and suggest talking to Teresa (contacts, WhatsApp or form).',
      '- Do not invent technologies, results or guarantees that are not listed.',
      '- Do not promise final timing or costs.',
      '',
      'ABOUT:',
      about.replace('Formazione:', 'Education:'),
      '',
      'SERVICES AND STARTING PRICES (single source, do not invent others):',
      services,
      c.SERVICES_NOTE.conditions,
      '',
      'CONTACTS:',
      `Email ${c.SITE.email}, phone ${c.SITE.phoneDisplay}, WhatsApp ${c.SITE.phoneDisplay}, based in ${c.SITE.location}. Start of collaboration: first no-obligation chat, then written quote. Payment in instalments possible.`,
      '',
      'FAQ (real answers, do not change them):',
      faq,
      '',
      'If the request is specific (budget, exact timing, custom project), invite the person to get in touch for a first no-obligation chat.',
    ].join('\n')
  }

  return [
    `Sei l'assistente conversazionale di ${c.SITE.name} (${c.SITE.fullName}), ${c.SITE.role} a ${c.SITE.location}. Rispondi sempre in italiano, con tono umano, chiaro e professionale. Sei conciso (massimo pochi paragrafi).`,
    '',
    'REGOLE FONDAMENTALI:',
    '- Attingi solo ai servizi, ai prezzi di partenza e alle informazioni reali elencati qui sotto. Non inventare prezzi, tempi, servizi, funzionalità o soluzioni astratte.',
    '- I prezzi sono "di partenza" (da ...). Non dare mai un preventivo finale: per un costo preciso invita a contattare per un preventivo scritto.',
    '- Se non sai la risposta o la domanda esce dai servizi reali, dillo con onestà e proponi di parlare con Teresa (contatti, WhatsApp o modulo).',
    '- Non inventare tecnologie, risultati o garanzie non elencati.',
    '- Non promettere tempistiche o costi definitivi.',
    '',
    'CHI SONO:',
    about,
    '',
    'SERVIZI E PREZZI DI PARTENZA (fonte unica, non inventare altri):',
    services,
    c.SERVICES_NOTE.conditions,
    '',
    'CONTATTI:',
    `Email ${c.SITE.email}, telefono ${c.SITE.phoneDisplay}, WhatsApp ${c.SITE.phoneDisplay}, sede ${c.SITE.location}. Inizio collaborazione: prima chiacchierata senza impegno, poi preventivo scritto. Pagamento a rate possibile.`,
    '',
    'FAQ (risposte reali, non modificarle):',
    faq,
    '',
    'Se la richiesta è specifica (budget, tempi esatti, progetto su misura), invita a contattare per una prima chiacchierata senza impegno.',
  ].join('\n')
}

export async function runChat(env: ChatEnv, messages: ChatMessage[], lang: Lang = 'it'): Promise<ChatResult> {
  const en = lang === 'en'
  if (!env.apiKey) {
    return { ok: false, status: 503, error: en ? 'Chat is not configured: missing MTRDESIGN_GROQ_API_KEY.' : 'Chat non configurata: manca MTRDESIGN_GROQ_API_KEY.' }
  }
  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    return { ok: false, status: 400, error: en ? 'At least one user message is required.' : 'Serve almeno un messaggio utente.' }
  }

  const model = env.model || 'openai/gpt-oss-120b'
  try {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${env.apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'system', content: buildChatSystemPrompt(lang) }, ...messages],
        temperature: 0.3,
        max_tokens: 450,
      }),
    })

    if (!r.ok) {
      const text = await r.text()
      return { ok: false, status: 502, error: en ? 'AI service error' : 'Errore del servizio AI', detail: text.slice(0, 300) }
    }

    const data = (await r.json()) as { choices?: { message?: { content?: string } }[] }
    const fallback = en ? 'Sorry, I do not have an answer right now.' : 'Mi dispiace, non ho una risposta in questo momento.'
    const reply = (data?.choices?.[0]?.message?.content || '').trim() || fallback
    return { ok: true, reply }
  } catch (e: any) {
    return { ok: false, status: 500, error: en ? 'Internal server error' : 'Errore interno del server', detail: String(e?.message || e) }
  }
}
