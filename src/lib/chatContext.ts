import * as it from '../content.it'
import * as en from '../content.en'
import type { Lang } from './i18n'

export type ChatMessage = { role: 'user' | 'assistant'; content: string }

export type ChatEnv = { apiKey?: string; model?: string }

export type ChatResult =
  | { ok: true; reply: string }
  | { ok: false; status: 400 | 429 | 500 | 502 | 503; error: string; detail?: string }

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
  const english = lang === 'en'

  const services = c.SERVICES.map((s) => `- ${s.title}: ${s.price}. ${s.description}`).join('\n')
  const about = [
    c.STUDIO.bio[0],
    `${english ? 'Education' : 'Formazione'}: ${c.SITE.education.join('; ')}.`,
    `Stack: ${c.STUDIO.stack}.`,
    `${english ? 'Method' : 'Metodo'}: ${c.STUDIO.method.map((m) => m.title).join(', ')}.`,
  ].join('\n')
  const contacts = `Email ${c.SITE.email}, ${english ? 'phone/WhatsApp' : 'telefono/WhatsApp'} ${c.SITE.phoneDisplay}, ${english ? 'based in' : 'sede'} ${c.SITE.location}. ${english ? 'First no-obligation chat, then written quote. Payment in instalments possible.' : 'Prima chiacchierata senza impegno, poi preventivo scritto. Pagamento a rate possibile.'}`
  const timing = english
    ? 'TIMING: landing page a few days; website or web app up to about two months. Final timing and costs are set in the written quote.'
    : 'TEMPI: landing page pochi giorni; sito o web app fino a un paio di mesi. Tempi e costi finali sono definiti nel preventivo scritto.'

  if (english) {
    return [
      `You are the assistant of ${c.SITE.name} (${c.SITE.fullName}), ${c.SITE.role} in ${c.SITE.location}. Reply in English with a clear, human tone.`,
      '',
      'RULES:',
      '- Keep answers short: at most 2-3 short sentences or 3 short bullet points. Give only the essential information and do not repeat the whole service list.',
      '- Use only the data below. Do not invent prices, timing, services or technologies.',
      '- Prices are "from" values. Never give a final quote: invite the person to ask for a written quote.',
      '- If you do not know the answer or the question is outside these services, say so and suggest contacting Teresa.',
      '',
      'ABOUT:',
      about,
      '',
      'SERVICES (starting prices):',
      services,
      '',
      timing,
      '',
      'CONTACTS:',
      contacts,
    ].join('\n')
  }

  return [
    `Sei l'assistente di ${c.SITE.name} (${c.SITE.fullName}), ${c.SITE.role} a ${c.SITE.location}. Rispondi in italiano con tono umano e chiaro.`,
    '',
    'REGOLE:',
    '- Rispondi breve: massimo 2-3 frasi brevi o 3 punti elenco brevi. Dài solo l\'essenziale e non ripetere tutto l\'elenco dei servizi.',
    '- Usa solo i dati qui sotto. Non inventare prezzi, tempi, servizi o tecnologie.',
    '- I prezzi sono "da". Non dare mai preventivi finali: invita a chiedere un preventivo scritto.',
    '- Se non sai la risposta o la domanda esce dai servizi, dillo e invita a contattare Teresa.',
    '',
    'CHI SONO:',
    about,
    '',
    'SERVIZI (prezzi di partenza):',
    services,
    '',
    timing,
    '',
    'CONTATTI:',
    contacts,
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
        max_tokens: 300,
      }),
    })

    if (r.status === 429) {
      return { ok: false, status: 429, error: en ? 'Too many requests right now. Please try again in a few seconds.' : 'Troppe richieste in questo momento. Riprova tra pochi secondi.' }
    }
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
