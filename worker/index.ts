interface DurableObjectStub {
  fetch: (request: Request) => Promise<Response>
}

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> }
  SYNC_ROOM: {
    idFromName: (name: string) => unknown
    get: (id: unknown) => DurableObjectStub
  }
}

interface DurableObjectState {
  acceptWebSocket: (ws: WebSocket) => void
  getWebSockets: () => WebSocket[]
  storage: {
    get: <T>(key: string) => Promise<T | undefined>
    put: (key: string, value: unknown) => Promise<void>
  }
}

declare const WebSocketPair: { new (): { 0: WebSocket, 1: WebSocket } }

// Replaying the last known state lets a device joining mid-talk land on the
// current slide; past this age it is a leftover from an earlier session.
const REPLAY_MAX_AGE = 3 * 60 * 60 * 1000

interface SyncMessage {
  channel: string
  state: unknown
}

interface StoredState extends SyncMessage {
  at: number
}

// One room per talk: every device on that talk connects to the same
// instance, which relays each Slidev state change to the other devices.
export class SyncRoom {
  constructor(private ctx: DurableObjectState) {}

  async fetch(request: Request): Promise<Response> {
    if (request.headers.get('Upgrade') !== 'websocket')
      return new Response('Expected a WebSocket', { status: 426 })

    const { 0: client, 1: server } = new WebSocketPair()
    this.ctx.acceptWebSocket(server)

    const stored = await this.ctx.storage.get<Record<string, StoredState>>('states') ?? {}
    for (const { channel, state, at } of Object.values(stored)) {
      if (Date.now() - at < REPLAY_MAX_AGE)
        server.send(JSON.stringify({ channel, state }))
    }

    return new Response(null, { status: 101, webSocket: client } as ResponseInit)
  }

  async webSocketMessage(sender: WebSocket, raw: string | ArrayBuffer) {
    if (typeof raw !== 'string')
      return
    const message = JSON.parse(raw) as SyncMessage

    for (const ws of this.ctx.getWebSockets()) {
      if (ws !== sender)
        ws.send(raw)
    }

    const stored = await this.ctx.storage.get<Record<string, StoredState>>('states') ?? {}
    stored[message.channel] = {
      ...message,
      at: Date.now(),
    }
    await this.ctx.storage.put('states', stored)
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)

    const sync = url.pathname.match(/^\/_sync\/([^/]+)$/)
    if (sync)
      return env.SYNC_ROOM.get(env.SYNC_ROOM.idFromName(sync[1])).fetch(request)

    // Invoked only when no static asset matches the request.
    // Slidev builds are SPAs: deep links like /{slug}/5 must fall back
    // to that talk's index.html so client-side routing can take over.
    const match = url.pathname.match(/^\/([^/]+)(\/|$)/)

    if (match && match[1] !== 'artifacts') {
      // Fetch the directory path, not index.html: asset serving would 307 an
      // explicit index.html back to the directory, dropping the original URL.
      const indexUrl = new URL(`/${match[1]}/`, url.origin)
      const fallback = await env.ASSETS.fetch(new Request(indexUrl, request))
      if (fallback.status !== 404)
        return fallback
    }

    return env.ASSETS.fetch(request)
  },
}
