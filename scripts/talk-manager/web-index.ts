import type { catalogData } from './catalog.ts'

type CatalogItem = ReturnType<typeof catalogData>[number]

function escapeHtml(value: string) {
  return value.replace(/[&<>"]/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
  })[char]!)
}
const toDate = (value: string) => new Date(`${value}T12:00:00`)
const dayMonth = (value: string) => toDate(value).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long' })
const yearOf = (value: string) => value.slice(0, 4)
// Most talks reuse their title as event; only show the event when it adds context.
function contextOf(talk: CatalogItem) {
  return talk.event && talk.event !== talk.title
    ? talk.event
    : ''
}

function renderTalk(talk: CatalogItem) {
  const context = contextOf(talk)
  return `<li>
            <time datetime="${talk.date}">${dayMonth(talk.date)}</time>
            <div>
              <a class="talk-title" href="${talk.links.slides}">${escapeHtml(talk.title)}</a>
              ${context
                ? `<div class="talk-context">${escapeHtml(context)}</div>`
                : ''}
              <p>${escapeHtml(talk.description)}</p>
              <div class="talk-links">
                <a class="chip" href="${talk.links.slides}">Slides <span aria-hidden="true">↗</span></a>
                <a class="chip" href="${talk.links.pdf}" download="${talk.slug}.pdf" type="application/pdf">PDF <span aria-hidden="true">↓</span></a>
              </div>
            </div>
          </li>`
}

// Port of shared/components/SharedAsciiBackground.vue for the static index: Worley stones drawn
// with the same ink ramp, gathered towards the cover edges, flickering while visible.
const asciiScript = `
const RAMP = ' .:-=+*#%@'
const CELL = 9
const TICK_MS = 110
const FLICKER = 0.07
const INK = '#2a241d'
const OPACITY = 0.55
const LIGHT = { x: 0.065, y: 0.09, radius: 0.39, intensity: 0.33 }
const BLOBS = [[0.95, 0.15, 0.3], [0.8, 0.9, 0.28], [1.05, 0.6, 0.25], [0.05, 1.05, 0.22]]
const canvas = document.querySelector('.cover-ascii')
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

function hash2(i, j, s) {
  let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 2246822519)) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}
const smooth = t => t * t * (3 - 2 * t)
const clamp01 = t => Math.min(1, Math.max(0, t))
const smoothstep = (a, b, t) => smooth(clamp01((t - a) / (b - a)))
function valueNoise(x, y, s) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = smooth(x - xi), yf = smooth(y - yi)
  const a = hash2(xi, yi, s), b = hash2(xi + 1, yi, s), c = hash2(xi, yi + 1, s), d = hash2(xi + 1, yi + 1, s)
  return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf
}
function fbm(x, y, s) {
  let sum = 0, amplitude = 0.5, frequency = 1
  for (let o = 0; o < 4; o++) {
    sum += amplitude * valueNoise(x * frequency, y * frequency, s + o)
    amplitude *= 0.5
    frequency *= 2
  }
  return sum / 0.9375
}
function worley(x, y, s) {
  const xi = Math.floor(x), yi = Math.floor(y)
  let f1 = 9, f2 = 9, cx = 0, cy = 0
  for (let dj = -1; dj <= 1; dj++) {
    for (let di = -1; di <= 1; di++) {
      const i = xi + di, j = yi + dj
      const px = i + 0.15 + 0.7 * hash2(i, j, s), py = j + 0.15 + 0.7 * hash2(i, j, s + 7)
      const d = Math.hypot(px - x, py - y)
      if (d < f1) { f2 = f1; f1 = d; cx = px; cy = py }
      else if (d < f2) { f2 = d }
    }
  }
  return { f1, f2, dx: x - cx, dy: y - cy }
}

function buildField(cols, rows, seed) {
  const aspect = rows / cols
  const values = new Float32Array(cols * rows)
  // Keep stones the same pixel size as on a 1100px-wide slide, whatever the viewport.
  const step = 0.11 * 1100 / (cols * CELL)
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = (c + 0.5) / cols, y = ((r + 0.5) / rows) * aspect
      const wx = (fbm(x * 9, y * 9, seed + 11) - 0.5) * 0.9, wy = (fbm(x * 9, y * 9, seed + 17) - 0.5) * 0.9
      const { f1, f2, dx, dy } = worley(x / step + wx, y / step + wy, seed)
      const radius = (f1 + f2) / 2, t = f1 / radius
      let value = 0
      if (t <= 0.9) {
        const h = Math.sqrt(1 - t * t), nx = dx / radius, ny = dy / radius, len = Math.hypot(nx, ny, h)
        const light = clamp01((-0.55 * nx - 0.6 * ny + 0.58 * h) / len)
        const shadow = clamp01(1 - light) * 0.85 + (fbm(x * 22, y * 22, seed + 31) - 0.5) * 0.35
        const lx = x - LIGHT.x, ly = y - LIGHT.y * aspect
        const lit = 1 - LIGHT.intensity * Math.exp(-(lx * lx + ly * ly) / (LIGHT.radius * LIGHT.radius))
        value = clamp01((0.12 + shadow) * smoothstep(0.9, 0.72, t) * lit)
      }
      let mask = 0
      for (const [bx, by, br] of BLOBS) {
        const ddx = x - bx, ddy = y - by * aspect
        mask = Math.max(mask, Math.exp(-(ddx * ddx + ddy * ddy) / (br * br)))
      }
      value *= smoothstep(0.18, 0.8, mask)
      const speck = hash2(c, r, seed + 99)
      if (speck < 0.004) value = Math.max(value, 0.14)
      if (speck > 0.95) value = 0
      values[r * cols + c] = value
    }
  }
  return values
}

let field = null
function resize() {
  const width = canvas.clientWidth, height = canvas.clientHeight
  if (!width || !height) return
  const dpr = Math.min(devicePixelRatio || 1, 2.5)
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  const cols = Math.ceil(width / CELL), rows = Math.ceil(height / CELL)
  field = { dpr, cols, rows, values: buildField(cols, rows, 1779) }
  draw()
}
function draw() {
  if (!field) return
  const ctx = canvas.getContext('2d'), last = RAMP.length - 1
  ctx.setTransform(field.dpr, 0, 0, field.dpr, 0, 0)
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.font = (CELL * 1.05) + 'px "JetBrains Mono", ui-monospace, monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = INK
  for (let r = 0; r < field.rows; r++) {
    for (let c = 0; c < field.cols; c++) {
      const value = field.values[r * field.cols + c]
      if (value < 0.1) continue
      const roll = reduced ? 1 : Math.random()
      const jitter = roll < FLICKER / 2 ? -1 : roll < FLICKER ? 1 : 0
      const index = Math.min(last, Math.max(0, Math.round(value ** 1.3 * last) + jitter))
      if (!index) continue
      ctx.globalAlpha = OPACITY * (0.3 + 0.7 * value)
      ctx.fillText(RAMP[index], (c + 0.5) * CELL, (r + 0.5) * CELL)
    }
  }
  ctx.globalAlpha = 1
}

let visible = true, lastTick = 0
function loop(now) {
  requestAnimationFrame(loop)
  if (!visible || now - lastTick < TICK_MS) return
  lastTick = now
  draw()
}
document.fonts.ready.then(() => {
  resize()
  new ResizeObserver(resize).observe(canvas)
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting }).observe(canvas)
  if (!reduced) requestAnimationFrame(loop)
})
`

export function renderWebIndex(talks: CatalogItem[]) {
  const sorted = [...talks].sort((a, b) => b.date.localeCompare(a.date))
  const years = [
    ...new Set(sorted.map(talk => yearOf(talk.date))),
  ]
  const period = years.length > 1
    ? `${years.at(-1)}–${years[0]}`
    : years[0] ?? ''
  const count = `${sorted.length} ${sorted.length > 1
    ? 'présentations'
    : 'présentation'}`

  return `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Présentations, conférences et supports de Richard Kovacs.">
  <title>Présentations · Richard Kovacs</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
  <style>
    :root {
      color-scheme: light;
      --paper: #fcfaf6;
      --paper-deep: #f6f2ea;
      --ink: #24201b;
      --accent: #b2442f;
      --ink-blue: #2e5a87;
      --hairline: #24201b1f;
      --sans: 'DM Sans', ui-sans-serif, system-ui, -apple-system, sans-serif;
      --mono: 'JetBrains Mono', ui-monospace, monospace;
      --grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .32 0 0 0 0 .25 0 0 0 0 .17 .12 0 0 0 -.04'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: var(--sans);
      color: var(--ink);
      -webkit-font-smoothing: antialiased;
      font-synthesis: none;
      background:
        radial-gradient(ellipse at 50% 42%, transparent 60%, #7a5c3a0d 100%), var(--grain),
        linear-gradient(160deg, var(--paper) 0%, #faf7f1 55%, var(--paper-deep) 100%);
      background-attachment: fixed;
    }
    ::selection { background: #b2442f33; }
    a { color: inherit; text-decoration: none; }
    a:focus-visible { outline: 2px solid var(--ink-blue); outline-offset: 3px; border-radius: 4px; }

    .cover { position: relative; display: flex; align-items: center; height: 100svh; min-height: 560px; overflow: hidden; }
    .cover-ascii { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; mix-blend-mode: multiply; }
    .cover-inner { position: relative; width: 100%; max-width: 960px; margin: 0 auto; padding: 0 32px; }
    .kicker { font-size: .72rem; font-weight: 500; letter-spacing: .18em; text-transform: uppercase; opacity: .5; }
    h1 { margin: 18px 0 20px; font-size: clamp(3.4rem, 11vw, 8rem); font-weight: 500; letter-spacing: -.055em; line-height: .95; }
    .cover-meta { margin: 0; font-family: var(--mono); font-size: .8rem; opacity: .5; }
    .cover-down { position: absolute; left: 50%; bottom: 48px; transform: translateX(-50%); padding: 8px; font-size: .8rem; opacity: .5; transition: opacity .2s ease; }
    .cover-down:hover { opacity: 1; }

    .archive { max-width: 960px; margin: 0 auto; padding: 48px 32px 160px; }
    .year-block { display: grid; grid-template-columns: 220px 1fr; gap: 40px; padding-top: 24px; margin-bottom: 64px; border-top: 1px solid var(--hairline); }
    h2 { position: sticky; top: 28px; align-self: start; margin: 0; font-size: 5.5rem; font-weight: 300; letter-spacing: -.06em; line-height: .85; font-variant-numeric: tabular-nums; }
    ol { margin: 0; padding: 0; list-style: none; }
    li { display: grid; grid-template-columns: 110px 1fr; gap: 20px; padding: 4px 0 36px; }
    li + li { padding-top: 28px; border-top: 1px solid var(--hairline); }
    time { padding-top: 8px; font-family: var(--mono); font-size: .75rem; opacity: .5; }
    .talk-title { font-size: 1.55rem; font-weight: 500; letter-spacing: -.025em; line-height: 1.15; transition: color .2s ease; }
    .talk-title:hover { color: var(--accent); }
    .talk-context { margin-top: 6px; font-size: .85rem; opacity: .5; }
    li p { max-width: 540px; margin: 12px 0 16px; font-size: .95rem; line-height: 1.6; opacity: .75; }
    .talk-links { display: flex; gap: 8px; }
    .chip { display: inline-flex; align-items: center; gap: .4rem; padding: .3rem .75rem; border-radius: .5rem; background: rgb(60 44 26 / .07); font-size: .82rem; font-weight: 500; transition: background .2s ease, color .2s ease; }
    .chip span { opacity: .5; }
    .chip:hover { background: rgb(60 44 26 / .13); color: var(--ink-blue); }

    @media (max-width: 760px) {
      .cover-inner { padding: 0 20px; }
      .archive { padding: 32px 20px 120px; }
      .year-block { grid-template-columns: 1fr; gap: 16px; }
      h2 { position: static; font-size: 3.5rem; }
      li { grid-template-columns: 1fr; gap: 6px; }
    }
    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
    }
  </style>
</head>
<body>
  <header class="cover">
    <canvas class="cover-ascii" aria-hidden="true"></canvas>
    <div class="cover-inner">
      <div class="kicker">Richard Kovacs</div>
      <h1>Présentations</h1>
      <p class="cover-meta">${count}${period
        ? ` · ${period}`
        : ''}</p>
    </div>
    <a class="cover-down" href="#archive">Archive ↓</a>
  </header>

  <main class="archive" id="archive">
    ${years.map(year => `<section class="year-block" aria-labelledby="year-${year}">
      <h2 id="year-${year}">${year}</h2>
      <ol>
          ${sorted.filter(talk => yearOf(talk.date) === year).map(renderTalk).join('\n          ')}
      </ol>
    </section>`).join('\n    ')}
  </main>

  <script>${asciiScript}</script>
</body>
</html>
`
}
