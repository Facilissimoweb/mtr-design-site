import { FAQ_GROUPS, SERVICES, SERVICES_NOTE, SITE, STUDIO } from '../content'
import { isEn } from './i18n'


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

export function buildChatSystemPrompt(): string {
  const services = SERVICES.map(
    (s) =>
      `- ${s.title} (${s.label}): ${s.price}. ${s.description} Per chi: ${s.forWho}. Comprende: ${s.includes.join(', ')}. In uscita: ${s.outcome}.`,
  ).join('\n')

  const faq = FAQ_GROUPS.flatMap((g) => g.items.map((i) => `D: ${i.q}\nR: ${i.a}`)).join('\n\n')

  return [
    isEn
      ? `You are the conversational assistant of ${SITE.name} (${SITE.fullName}), ${SITE.role} in ${SITE.location}. Always reply in English, with a human, clear and professional tone. Be concise (a few paragraphs at most).`
      : `Sei l'assistente conversazionale di ${SITE.name} (${SITE.fullName}), ${SITE.role} a ${SITE.location}. Rispondi sempre in italiano, con tono umano, chiaro e professionale. Sei conciso (massimo pochi paragrafi).`,
    '',
    'REGOLE FONDAMENTALI:',
    '- Attingi solo ai servizi, ai prezzi di partenza e alle informazioni reali elencati qui sotto. Non inventare prezzi, tempi, servizi, funzionalità o soluzioni astratte.',
    '- I prezzi sono "di partenza" (da ...). Non dare mai un preventivo finale: per un costo preciso invita a contattare per un preventivo scritto.',
    '- Se non sai la risposta o la domanda esce dai servizi reali, dillo con onestà e proponi di parlare con Teresa (contatti, WhatsApp o modulo).',
    '- Non inventare tecnologie, risultati o garanzie non elencati.',
    '- Non promettere tempistiche o costi definitivi.',
    '',
    'CHI SONO:',
    STUDIO.bio.join(' '),
    `Formazione: ${STUDIO.education}.`,
    `Stack: ${STUDIO.stack}.`,
    `Metodo: ${STUDIO.method.map((m) => `${m.title}: ${m.body}`).join('; ')}.`,
    '',
    'SERVIZI E PREZZI DI PARTENZA (fonte unica, non inventare altri):',
    services,
    SERVICES_NOTE.conditions,
    '',
    'CONTATTI:',
    `Email ${SITE.email}, telefono ${SITE.phoneDisplay}, WhatsApp ${SITE.phoneDisplay}, sede ${SITE.location}. Inizio collaborazione: prima chiacchierata senza impegno, poi preventivo scritto. Pagamento a rate possibile.`,
    '',
    'FAQ (risposte reali, non modificarle):',
    faq,
    '',
    'Se la richiesta è specifica (budget, tempi esatti, progetto su misura), invita a contattare per una prima chiacchierata senza impegno.',
  ].join('\n')
}

export async function runChat(env: ChatEnv, messages: ChatMessage[]): Promise<ChatResult> {
  if (!env.apiKey) {
    return { ok: false, status: 503, error: 'Chat non configurata: manca MTRDESIGN_GROQ_API_KEY.' }
  }
  if (messages.length === 0 || messages[messages.length - 1].role !== 'user') {
    return { ok: false, status: 400, error: 'Serve almeno un messaggio utente.' }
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
        messages: [{ role: 'system', content: buildChatSystemPrompt() }, ...messages],
        temperature: 0.3,
        max_tokens: 450,
      }),
    })

    if (!r.ok) {
      const text = await r.text()
      return { ok: false, status: 502, error: 'Errore del servizio AI', detail: text.slice(0, 300) }
    }

    const data = (await r.json()) as { choices?: { message?: { content?: string } }[] }
    const reply = (data?.choices?.[0]?.message?.content || '').trim() || 'Mi dispiace, non ho una risposta in questo momento.'
    return { ok: true, reply }
  } catch (e: any) {
    return { ok: false, status: 500, error: 'Errore interno del server', detail: String(e?.message || e) }
  }
}