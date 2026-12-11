// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
'use client'

import type { AgentiEvent } from '@agenti/sdk/events'

export function connectEventSource(
  onEvent: (event: AgentiEvent) => void,
  onError?: (err: Event) => void,
): () => void {
  const es = new EventSource('/api/events')

  const types: AgentiEvent['type'][] = ['pay', 'trade', 'balance', 'invoice', 'error']
  for (const type of types) {
    es.addEventListener(type, (e: MessageEvent) => {
      try {
        onEvent(JSON.parse(e.data) as AgentiEvent)
      } catch {
        // ignore parse errors
      }
    })
  }

  if (onError) es.onerror = onError

  return () => es.close()
}
