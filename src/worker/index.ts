import { Hono } from 'hono'

import { runChat, sanitizeLang, sanitizeMessages } from '../lib/chatContext'

type Env = {
  ASSETS: Fetcher
  MTRDESIGN_GROQ_API_KEY?: string
  MTRDESIGN_GROQ_MODEL?: string
  GROQ_API_KEY?: string
  GROQ_MODEL?: string
}

const app = new Hono<{ Bindings: Env }>()

app.get('/api/health', (c) => c.json({ ok: true }))

app.post('/api/chat', async (c) => {
  let body: { messages?: unknown; lang?: unknown } = {}
  try {
    body = await c.req.json()
  } catch {
    return c.json({ error: 'Body non valido.' }, 400)
  }

  const lang = sanitizeLang(body.lang)
  const messages = sanitizeMessages(body.messages)
  const result = await runChat(
    {
      apiKey: c.env.MTRDESIGN_GROQ_API_KEY || c.env.GROQ_API_KEY,
      model: c.env.MTRDESIGN_GROQ_MODEL || c.env.GROQ_MODEL,
    },
    messages,
    lang,
  )

  if (!result.ok) {
    return c.json({ error: result.error, detail: result.detail }, result.status)
  }
  return c.json({ reply: result.reply })
})

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))
app.all('*', async (c) => {
  const path = new URL(c.req.url).pathname
  // Chunk /assets/ o file con estensione come /images/x.png.
  const isFile = path.startsWith('/assets/') || /\.[^/]+$/.test(path)

  let res = await c.env.ASSETS.fetch(c.req.raw)

  // Fallback SPA nel Worker: una pagina sconosciuta riceve index.html anche se
  // l'host non ha il fallback SPA attivo.
  const wantsHtml = c.req.method === 'GET' && (c.req.header('accept') ?? '').includes('text/html')
  if (res.status === 404 && wantsHtml && !isFile) {
    res = await c.env.ASSETS.fetch(
      new Request(new URL('/index.html', c.req.url), { headers: { accept: 'text/html' } }),
    )
  }

  const headers = new Headers(res.headers)
  // I file in /assets/ hanno l'hash nel nome: cache lunga e immutabile.
  if (path.startsWith('/assets/') && res.ok) {
    headers.set('Cache-Control', 'public, max-age=31536000, immutable')
  }
  if (headers.get('content-type')?.includes('text/html')) {
    // Un file mancante non deve tornare index.html: il browser lo rifiuterebbe
    // con un errore di MIME type. Meglio un 404 esplicito.
    if (isFile) {
      return new Response('Not found', {
        status: 404,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      })
    }
    headers.set('Cache-Control', 'no-cache, no-store, must-revalidate')
  }
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers })
})

export default app
