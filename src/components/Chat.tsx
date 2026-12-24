import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'

import { cx } from '../lib/cx'
import { isEn } from '../lib/i18n'

type Msg = { role: 'user' | 'assistant'; content: string }

const WELCOME = isEn
  ? "Hi! I'm the MTR Design assistant. I can answer about services, starting prices, timing and method. Where shall we start?"
  : 'Ciao! Sono l’assistente di MTR Design. Posso risponderti su servizi, prezzi di partenza, tempi e metodo. Da dove partiamo?'

export function Chat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Msg[]>([{ role: 'assistant', content: WELCOME }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, loading])

  async function send() {
    const text = input.trim()
    if (!text || loading) return
    const next: Msg[] = [...messages, { role: 'user', content: text }]
    setMessages(next)
    setInput('')
    setError(null)
    setLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next, lang: isEn ? 'en' : 'it' }),
      })
      const raw = await res.text().catch(() => '')
      let data: { error?: string; detail?: string; reply?: string } = {}
      try { data = raw ? JSON.parse(raw) : {} } catch { /* not json */ }
      if (!res.ok) {
        const msg = data.detail
          ? `${data.error || (isEn ? 'Error' : 'Errore')}: ${data.detail}`
          : (data.error || raw || `${isEn ? 'HTTP error' : 'Errore HTTP'} ${res.status}`)
        throw new Error(msg)
      }
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply || '' }])
    } catch (e) {
      setError(e instanceof Error ? e.message : isEn ? 'Network error' : 'Errore di rete')
    } finally {
      setLoading(false)
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <>
      {open && (
        <div
          className="fixed bottom-24 right-4 z-[60] flex h-[min(520px,calc(100dvh-7.5rem))] w-[min(380px,calc(100dvw-2rem))] flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-xl sm:right-6"
          role="dialog"
          aria-label={isEn ? 'MTR Design assistant chat' : 'Chat assistente MTR Design'}
        >
          <div className="flex items-center justify-between border-b border-line bg-mist px-4 py-3">
            <div className="min-w-0">
              <p className="text-[14px] font-medium text-ink">{isEn ? 'MTR Design assistant' : 'Assistente MTR Design'}</p>
              <p className="text-[12px] text-muted">{isEn ? 'Services, starting prices, method' : 'Servizi, prezzi di partenza, metodo'}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={isEn ? 'Close chat' : 'Chiudi chat'}
              className="inline-flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-paper hover:text-ink"
            >
              <X className="size-4" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div key={i} className={cx('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}>
                <div
                  className={cx(
                    'max-w-[85%] min-w-0 rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed wrap-anywhere',
                    m.role === 'user' ? 'bg-ink text-paper' : 'bg-mist text-ink',
                  )}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-mist px-3.5 py-2.5 text-[14px] text-muted">{isEn ? 'Typing…' : 'Sto scrivendo…'}</div>
              </div>
            )}
            {error && (
              <div className="rounded-xl border border-line bg-paper px-3 py-2 text-[13px] text-red-600 wrap-anywhere">{error}</div>
            )}
          </div>

          <div className="border-t border-line px-3 py-3">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                rows={1}
                placeholder={isEn ? 'Write a message…' : 'Scrivi un messaggio…'}
                className="max-h-24 min-h-[40px] min-w-0 flex-1 resize-none rounded-xl border border-line bg-paper px-3 py-2 text-[14px] text-ink placeholder:text-muted focus:border-ink focus:outline-none"
              />
              <button
                type="button"
                onClick={send}
                disabled={loading || !input.trim()}
                aria-label={isEn ? 'Send' : 'Invia'}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-opacity disabled:opacity-40"
              >
                <Send className="size-4" />
              </button>
            </div>
            <p className="mt-2 text-[11px] text-muted">{isEn ? 'Prices are starting prices; for an exact quote contact Teresa.' : 'I prezzi sono di partenza; per un preventivo preciso contatta Teresa.'}</p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? (isEn ? 'Close chat' : 'Chiudi chat') : (isEn ? 'Open assistant chat' : 'Apri chat assistente')}
        className="fixed bottom-6 right-4 z-[60] inline-flex size-14 items-center justify-center rounded-full bg-ink text-paper shadow-lg transition-transform hover:scale-105 sm:right-6"
      >
        {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
      </button>
    </>
  )
}
