import { runChat, sanitizeMessages } from '../src/lib/chatContext'

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const messages = sanitizeMessages(req.body?.messages)
  const result = await runChat(
    {
      apiKey: process.env.MTRDESIGN_GROQ_API_KEY || process.env.GROQ_API_KEY,
      model: process.env.MTRDESIGN_GROQ_MODEL || process.env.GROQ_MODEL,
    },
    messages,
  )

  if (!result.ok) {
    return res.status(result.status).json({ error: result.error, detail: result.detail })
  }
  return res.status(200).json({ reply: result.reply })
}
