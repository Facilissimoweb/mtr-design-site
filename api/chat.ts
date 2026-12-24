import { runChat, sanitizeLang, sanitizeMessages } from '../src/lib/chatContext'

export default async function handler(req: any, res: any) {
  try {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST')
      return res.status(405).json({ error: 'Method not allowed' })
    }

    let body: any = req.body
    if (typeof body === 'string') {
      try { body = JSON.parse(body) } catch { body = {} }
    }
    if (body == null) body = {}
    if (typeof body !== 'object') body = {}

    const messages = sanitizeMessages(body.messages)
    const lang = sanitizeLang(body.lang)
    const result = await runChat(
      {
        apiKey: process.env.MTRDESIGN_GROQ_API_KEY || process.env.GROQ_API_KEY,
        model: process.env.MTRDESIGN_GROQ_MODEL || process.env.GROQ_MODEL,
      },
      messages,
      lang,
    )

    if (!result.ok) {
      return res.status(result.status).json({ error: result.error, detail: result.detail })
    }
    return res.status(200).json({ reply: result.reply })
  } catch (e: any) {
    console.error('chat handler error', e)
    return res.status(500).json({ error: 'Internal server error', detail: String(e?.message || e) })
  }
}
