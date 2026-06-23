import type { NextRequest } from 'next/server'

export async function POST(_req: NextRequest): Promise<Response> {
  // Stub — Gemini integration built in Phase 1
  return Response.json({ message: 'Not implemented', risk_level: 'high' })
}
