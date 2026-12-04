import { addSyncMethod } from '@slidev/client'
import { TRUST_ORIGINS } from '@slidev/client/constants.ts'

// Static builds only sync tabs of one browser (BroadcastChannel). This relays
// Slidev's sync channels through the worker's WebSocket room for the talk, so
// a phone and a laptop on the deployed site follow each other. The dev server
// already syncs devices through Vite, so this only runs in production builds.
export default function setupMain() {
  if (import.meta.env.DEV || typeof WebSocket === 'undefined')
    return

  // Slidev only lets a viewer (play mode) drive navigation from localhost.
  // Trusting the deployed host lets any device lead, not just /presenter.
  if (!TRUST_ORIGINS.includes(location.hostname))
    TRUST_ORIGINS.push(location.hostname)

  const room = import.meta.env.BASE_URL.replace(/^\/|\/$/g, '') || 'root'
  const url = `${location.protocol === 'https:'
    ? 'wss'
    : 'ws'}://${location.host}/_sync/${room}`
  const handlers = new Map<string, (state: object) => void>()
  const pending = new Map<string, string>()
  // States that arrive before Slidev registers their channel.
  const early = new Map<string, object>()
  let socket: WebSocket

  // Slidev drops a navigation update whose sender has the same role as the
  // receiver (presenter to presenter, viewer to viewer). That rule only makes
  // sense between tabs of one browser; across devices any combination should
  // follow, so remote updates get a role no local tab ever has.
  function fromRemote(state: Record<string, unknown>) {
    const lastUpdate = state.lastUpdate as Record<string, unknown> | undefined
    return lastUpdate
      ? {
          ...state,
          lastUpdate: {
            ...lastUpdate,
            type: 'remote',
          },
        }
      : state
  }

  function connect() {
    socket = new WebSocket(url)
    socket.addEventListener('open', () => {
      pending.forEach(message => socket.send(message))
      pending.clear()
    })
    socket.addEventListener('message', (event) => {
      const { channel, state } = JSON.parse(event.data)
      const remote = fromRemote(state)
      const handler = handlers.get(channel)
      if (handler)
        handler(remote)
      else
        early.set(channel, remote)
    })
    socket.addEventListener('close', () => setTimeout(connect, 1000))
  }

  connect()

  addSyncMethod({
    enabled: true,
    init(channel, onUpdate) {
      handlers.set(channel, onUpdate as (state: object) => void)
      if (early.has(channel)) {
        onUpdate(early.get(channel)!)
        early.delete(channel)
      }
      return (state, updating) => {
        if (updating)
          return
        const message = JSON.stringify({ channel, state })
        if (socket.readyState === WebSocket.OPEN)
          socket.send(message)
        else
          pending.set(channel, message)
      }
    },
  })
}
