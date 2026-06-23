import type { NextRequest } from 'next/server'
import { callAsteria } from '@/lib/gemini'
import type { ChatMessage } from '@/lib/gemini'

export async function POST(req: NextRequest): Promise<Response> {
  let body: unknown

  try {
    body = await req.json()
  } catch {
    return Response.json(
      { error: 'Invalid JSON body' },
      { status: 400 },
    )
  }

  if (
    body === null ||
    typeof body !== 'object' ||
    Array.isArray(body)
  ) {
    return Response.json(
      { error: 'Request body must be a JSON object' },
      { status: 400 },
    )
  }

  const { message, history } = body as Record<string, unknown>

  if (typeof message !== 'string' || message.trim() === '') {
    return Response.json(
      { error: '"message" must be a non-empty string' },
      { status: 400 },
    )
  }

  // history is optional — default to empty array if omitted
  const safeHistory: ChatMessage[] = Array.isArray(history)
    ? (history as ChatMessage[])
    : []

  try {
    const result = await callAsteria(message.trim(), safeHistory)
    return Response.json(result)
  } catch (err) {
    console.error('[api/chat] callAsteria error:', err)
    return Response.json(
      {
        message: 'Nandito lang ako. Sandali lang, may nangyari sa koneksyon. Pwede mo ulit subukan?',
        risk_level: 'high',
      },
      { status: 200 }, // still 200 — client should surface the fallback message, not an error screen
    )
  }
}
