// Generates api/chat.js from scripts/chat-api.template.js and the shared
// prompts in src/lib/chatContext.ts, so prompts live in one place.
import { readFileSync, writeFileSync } from 'node:fs'

import { buildChatSystemPrompt } from '../src/lib/chatContext'

const MARKER = '__SYSTEM_PROMPTS__'
const template = readFileSync(new URL('./chat-api.template.js', import.meta.url), 'utf8')
if (!template.includes(MARKER)) {
  throw new Error(`Marker ${MARKER} not found in scripts/chat-api.template.js`)
}

const prompts = { it: buildChatSystemPrompt('it'), en: buildChatSystemPrompt('en') }
const code = template.replace(MARKER, JSON.stringify(prompts, null, 2))

writeFileSync(new URL('../api/chat.js', import.meta.url), code)
console.log(`api/chat.js generated (IT ${prompts.it.length} chars, EN ${prompts.en.length} chars)`)
