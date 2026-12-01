// PROTOTYPE · throwaway. "Chronologie" landing in the slide identity (paper, ASCII stones,
// DM Sans), three placements of the ASCII texture. Switch via ?variant=A|B|C, the floating bar or ← / →.
// Run: pnpm prototype:home  →  http://localhost:4173/prototype-home/
import fs from 'node:fs/promises'
import { resolve } from 'node:path'
import { catalogData } from '../../../scripts/talk-manager/catalog.ts'
import { loadValidTalks } from '../../../scripts/talk-manager/metadata.ts'
import { distDir } from '../../../scripts/talk-manager/paths.ts'
import { selectPublicTalks } from '../../../scripts/talk-manager/policy.ts'

type Item = ReturnType<typeof catalogData>[number]

const talks = catalogData(selectPublicTalks(await loadValidTalks()))
  .sort((a, b) => b.date.localeCompare(a.date))

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
const d = (s: string) => new Date(`${s}T12:00:00`)
const dayMonth = (s: string) => d(s).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long' })
const year = (s: string) => s.slice(0, 4)
const years = [...new Set(talks.map(t => year(t.date)))]
const eventOf = (t: Item) => t.event && t.event !== t.title ? t.event : ''

function entry(t: Item) {
  return `<li>
    <time datetime="${t.date}">${dayMonth(t.date)}</time>
    <div>
      <a class="t-title" href="${t.links.slides}">${esc(t.title)}</a>
      ${eventOf(t) ? `<div class="t-event">${esc(eventOf(t))}</div>` : ''}
      <p>${esc(t.description)}</p>
      <div class="t-links">
        <a class="chip" href="${t.links.slides}">Slides <span>↗</span></a>
        <a class="chip" href="${t.links.pdf}" download="${t.slug}.pdf">PDF <span>↓</span></a>
      </div>
    </div>
  </li>`
}

const chrono = () => years.map(y => `<section class="year-block">
  <h2 class="year">${y}</h2>
  <ol>${talks.filter(t => year(t.date) === y).map(entry).join('')}</ol>
</section>`).join('')

const head = `<header class="head">
  <div class="kicker">Richard Kovacs</div>
  <h1>Présentations</h1>
  <p>Archive chronologique des talks et formations.</p>
</header>`

// A · Coin : les galets se regroupent en haut à droite, fixés derrière la page comme sur une slide.
const variantA = `<div class="v va">
  <canvas class="ascii ascii-fixed" data-ascii="corner"></canvas>
  <div class="wrap">${head}${chrono()}</div>
</div>`

// B · Marge : la colonne des années porte la texture, l'année se détache dessus.
const variantB = `<div class="v vb">
  <div class="wrap">${head}${years.map(y => `<section class="year-block">
    <div class="rail"><canvas class="ascii" data-ascii="rail"></canvas><h2 class="year">${y}</h2></div>
    <ol>${talks.filter(t => year(t.date) === y).map(entry).join('')}</ol>
  </section>`).join('')}</div>
</div>`

// C · Couverture : un premier écran comme une slide de couverture, puis l'archive sur papier nu.
const variantC = `<div class="v vc">
  <div class="cover">
    <canvas class="ascii" data-ascii="cover"></canvas>
    <div class="cover-inner">
      <div class="kicker">Richard Kovacs</div>
      <h1>Présentations</h1>
      <p>${talks.length} talks · ${years.length > 1 ? `${years.at(-1)}–${years[0]}` : years[0]}</p>
    </div>
    <a class="cover-down" href="#archive-c">Archive ↓</a>
  </div>
  <div class="wrap" id="archive-c">${chrono()}</div>
</div>`

const variants = [
  ['A', 'Coin', variantA],
  ['B', 'Marge', variantB],
  ['C', 'Couverture', variantC],
] as const

// Port of shared/components/SharedAsciiBackground.vue to plain JS: Worley stones drawn with
// an ink ramp, gathered by gaussian blobs, flickering. Static under prefers-reduced-motion.
const asciiScript = `
const RAMP = ' .:-=+*#%@', CELL = 9, TICK_MS = 110, FLICKER = 0.07, INK = '#2a241d'
const LIGHT = { x: .065, y: .09, radius: .39, intensity: .33 }
const PRESETS = {
  corner: { opacity: .5, blobs: [[.92,.05,.22],[.78,.0,.16],[1.02,.3,.18],[.6,-.04,.12]] },
  rail:   { opacity: .4, blobs: [[.5,.15,.6],[.3,.6,.5],[.7,.95,.55]] },
  cover:  { opacity: .55, blobs: [[.95,.15,.3],[.8,.9,.28],[1.05,.6,.25],[.05,1.05,.22]] },
}
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
function h2(i, j, s) { let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 2246822519)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296 }
const sm = t => t * t * (3 - 2 * t), c01 = t => Math.min(1, Math.max(0, t)), sst = (a, b, t) => sm(c01((t - a) / (b - a)))
function vn(x, y, s) { const xi = Math.floor(x), yi = Math.floor(y), xf = sm(x - xi), yf = sm(y - yi), a = h2(xi, yi, s), b = h2(xi + 1, yi, s), c = h2(xi, yi + 1, s), d = h2(xi + 1, yi + 1, s); return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf }
function fbm(x, y, s) { let sum = 0, a = .5, f = 1; for (let o = 0; o < 4; o++) { sum += a * vn(x * f, y * f, s + o); a *= .5; f *= 2 } return sum / .9375 }
function worley(x, y, s) { const xi = Math.floor(x), yi = Math.floor(y); let f1 = 9, f2 = 9, cx = 0, cy = 0; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const i = xi + di, j = yi + dj, px = i + .15 + .7 * h2(i, j, s), py = j + .15 + .7 * h2(i, j, s + 7), dd = Math.hypot(px - x, py - y); if (dd < f1) { f2 = f1; f1 = dd; cx = px; cy = py } else if (dd < f2) f2 = dd } return { f1, f2, dx: x - cx, dy: y - cy } }
function field(cols, rows, preset, seed) {
  // Keep stones the same pixel size as on a 1100px-wide slide, whatever the canvas width.
  const aspect = rows / cols, out = new Float32Array(cols * rows), step = .11 * 1100 / (cols * CELL)
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = (c + .5) / cols, y = ((r + .5) / rows) * aspect
    const wx = (fbm(x * 9, y * 9, seed + 11) - .5) * .9, wy = (fbm(x * 9, y * 9, seed + 17) - .5) * .9
    const { f1, f2, dx, dy } = worley(x / step + wx, y / step + wy, seed), rad = (f1 + f2) / 2, t = f1 / rad
    let v = 0
    if (t <= .9) {
      const hh = Math.sqrt(1 - t * t), nx = dx / rad, ny = dy / rad, len = Math.hypot(nx, ny, hh)
      const light = c01((-.55 * nx - .6 * ny + .58 * hh) / len), grain = fbm(x * 22, y * 22, seed + 31)
      const shadow = c01(1 - light) * .85 + (grain - .5) * .35
      const lx = x - LIGHT.x, ly = y - LIGHT.y * aspect, lit = 1 - LIGHT.intensity * Math.exp(-(lx * lx + ly * ly) / (LIGHT.radius ** 2))
      v = c01((.12 + shadow) * sst(.9, .72, t) * lit)
    }
    let mask = 0
    for (const [bx, by, br] of preset.blobs) { const ddx = x - bx, ddy = y - by * aspect; mask = Math.max(mask, Math.exp(-(ddx * ddx + ddy * ddy) / (br * br))) }
    v *= sst(.18, .8, mask)
    const speck = h2(c, r, seed + 99)
    if (speck < .004) v = Math.max(v, .14)
    if (speck > .95) v = 0
    out[r * cols + c] = v
  }
  return out
}
const fields = []
function setup(el, k) {
  const preset = PRESETS[el.dataset.ascii], w = el.clientWidth, h = el.clientHeight
  if (!w || !h) return
  const dpr = Math.min(devicePixelRatio || 1, 2.5)
  el.width = Math.round(w * dpr); el.height = Math.round(h * dpr)
  const cols = Math.ceil(w / CELL), rows = Math.ceil(h / CELL)
  fields[k] = { el, dpr, cols, rows, preset, values: field(cols, rows, preset, 1779 + k * 31) }
}
function draw(f) {
  const ctx = f.el.getContext('2d'), last = RAMP.length - 1
  ctx.setTransform(f.dpr, 0, 0, f.dpr, 0, 0); ctx.clearRect(0, 0, f.el.width, f.el.height)
  ctx.font = (CELL * 1.05) + 'px "JetBrains Mono", ui-monospace, monospace'
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = INK
  for (let r = 0; r < f.rows; r++) for (let c = 0; c < f.cols; c++) {
    const v = f.values[r * f.cols + c]
    if (v < .1) continue
    const roll = reduced ? 1 : Math.random(), jitter = roll < FLICKER / 2 ? -1 : roll < FLICKER ? 1 : 0
    const idx = Math.min(last, Math.max(0, Math.round(v ** 1.3 * last) + jitter))
    if (!idx) continue
    ctx.globalAlpha = f.preset.opacity * (.3 + .7 * v)
    ctx.fillText(RAMP[idx], (c + .5) * CELL, (r + .5) * CELL)
  }
  ctx.globalAlpha = 1
}
function initAscii() {
  fields.length = 0
  document.querySelectorAll('[data-variant].on canvas[data-ascii]').forEach(setup)
  fields.forEach(f => f && draw(f))
}
let last = 0
function loop(now) { requestAnimationFrame(loop); if (now - last < TICK_MS) return; last = now; fields.forEach(f => f && draw(f)) }
document.fonts.ready.then(initAscii)
addEventListener('resize', initAscii)
if (!reduced) requestAnimationFrame(loop)
`

const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>PROTOTYPE · Landing présentations</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
<style>
:root {
  --paper: #fcfaf6; --paper-deep: #f6f2ea; --ink: #24201b; --accent: #b2442f; --blue: #2e5a87; --line: #24201b1f;
  --sans: 'DM Sans', ui-sans-serif, system-ui, sans-serif;
  --mono: 'JetBrains Mono', ui-monospace, monospace;
  --grain: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='260'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .32 0 0 0 0 .25 0 0 0 0 .17 .12 0 0 0 -.04'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0; min-height: 100vh; font-family: var(--sans); color: var(--ink); -webkit-font-smoothing: antialiased;
  background: radial-gradient(ellipse at 50% 42%, transparent 60%, #7a5c3a0d 100%), var(--grain), linear-gradient(160deg, var(--paper) 0%, #faf7f1 55%, var(--paper-deep) 100%);
  background-attachment: fixed;
}
::selection { background: #b2442f33; }
a { color: inherit; text-decoration: none; }
[data-variant] { display: none; }
[data-variant].on { display: block; }
.v { position: relative; }
.ascii { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; mix-blend-mode: multiply; }
.ascii-fixed { position: fixed; z-index: 0; }

.wrap { position: relative; z-index: 1; max-width: 960px; margin: 0 auto; padding: 96px 32px 160px; }
.kicker { font-size: .72rem; font-weight: 500; letter-spacing: .18em; text-transform: uppercase; opacity: .5; }
.head { margin-bottom: 96px; }
.head h1 { font-size: clamp(2.8rem, 7vw, 4.6rem); font-weight: 500; letter-spacing: -.045em; line-height: 1; margin: 14px 0 16px; }
.head p { margin: 0; opacity: .6; font-size: 1.05rem; }

.year-block { display: grid; grid-template-columns: 220px 1fr; gap: 40px; border-top: 1px solid var(--line); padding-top: 24px; margin-bottom: 64px; }
.year { font-size: 5.5rem; font-weight: 300; letter-spacing: -.06em; line-height: .85; margin: 0; position: sticky; top: 28px; align-self: start; font-variant-numeric: tabular-nums; }
ol { list-style: none; margin: 0; padding: 0; }
li { display: grid; grid-template-columns: 110px 1fr; gap: 20px; padding: 4px 0 36px; }
li + li { border-top: 1px solid var(--line); padding-top: 28px; }
time { font-family: var(--mono); font-size: .75rem; opacity: .5; padding-top: 8px; }
.t-title { font-size: 1.55rem; font-weight: 500; letter-spacing: -.025em; line-height: 1.15; transition: color .2s ease; }
.t-title:hover { color: var(--accent); }
.t-event { margin-top: 6px; font-size: .85rem; opacity: .5; }
li p { margin: 12px 0 16px; line-height: 1.6; font-size: .95rem; opacity: .75; max-width: 540px; }
.t-links { display: flex; gap: 8px; }
.chip { display: inline-flex; align-items: center; gap: .4rem; padding: .3rem .75rem; border-radius: .5rem; background: rgb(60 44 26 / .07); font-size: .82rem; font-weight: 500; transition: background .2s ease, color .2s ease; }
.chip span { opacity: .5; }
.chip:hover { background: rgb(60 44 26 / .13); color: var(--blue); }

/* B · Marge */
.vb .rail { position: sticky; top: 28px; align-self: start; height: 260px; }
.vb .rail .year { position: relative; padding: 16px 0 0 4px; text-shadow: 0 0 18px var(--paper), 0 0 6px var(--paper); }

/* C · Couverture */
.cover { position: relative; height: 100vh; min-height: 560px; display: flex; align-items: center; overflow: hidden; }
.cover-inner { position: relative; width: 100%; max-width: 960px; margin: 0 auto; padding: 0 32px; }
.cover h1 { font-size: clamp(3.4rem, 11vw, 8rem); font-weight: 500; letter-spacing: -.055em; line-height: .95; margin: 18px 0 20px; }
.cover p { margin: 0; font-family: var(--mono); font-size: .8rem; opacity: .5; }
.cover-down { position: absolute; left: 50%; bottom: 96px; transform: translateX(-50%); font-size: .8rem; opacity: .5; transition: opacity .2s ease; }
.cover-down:hover { opacity: 1; }
.vc .wrap { padding-top: 48px; }

@media (max-width: 760px) {
  .wrap { padding: 56px 20px 140px; }
  .head { margin-bottom: 56px; }
  .year-block { grid-template-columns: 1fr; gap: 16px; }
  .year, .vb .rail { position: static; font-size: 3.5rem; }
  .vb .rail { height: 110px; }
  li { grid-template-columns: 1fr; gap: 6px; }
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }

/* Prototype switcher · not part of the design */
.proto-bar { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); display: flex; align-items: center; gap: 4px; padding: 6px; border-radius: 99px; background: #111; color: #fff; font: 500 13px/1 system-ui, sans-serif; box-shadow: 0 8px 30px #0006; z-index: 99; }
.proto-bar button { width: 32px; height: 32px; border: 0; border-radius: 99px; background: transparent; color: #fff; font-size: 16px; cursor: pointer; }
.proto-bar button:hover { background: #ffffff22; }
.proto-bar span { min-width: 150px; text-align: center; }
</style>
</head>
<body>
${variants.map(([key, , body]) => `<div data-variant="${key}">${body}</div>`).join('\n')}

<div class="proto-bar">
  <button id="prev" aria-label="Variante précédente">←</button>
  <span id="label"></span>
  <button id="next" aria-label="Variante suivante">→</button>
</div>

<script>
${asciiScript}
const variants = ${JSON.stringify(variants.map(([k, n]) => [k, n]))}
let i = Math.max(0, variants.findIndex(([k]) => k === new URLSearchParams(location.search).get('variant')))
function show() {
  const [key, name] = variants[i]
  document.querySelectorAll('[data-variant]').forEach(el => el.classList.toggle('on', el.dataset.variant === key))
  document.getElementById('label').textContent = key + ' · ' + name
  const url = new URL(location.href); url.searchParams.set('variant', key); history.replaceState(null, '', url)
  window.scrollTo(0, 0)
  initAscii()
}
const step = d => { i = (i + d + variants.length) % variants.length; show() }
document.getElementById('prev').onclick = () => step(-1)
document.getElementById('next').onclick = () => step(1)
addEventListener('keydown', (e) => {
  if (e.target.closest('input, textarea, [contenteditable]')) return
  if (e.key === 'ArrowLeft') step(-1)
  if (e.key === 'ArrowRight') step(1)
})
show()
</script>
</body>
</html>
`

await fs.mkdir(resolve(distDir, 'prototype-home'), { recursive: true })
await fs.writeFile(resolve(distDir, 'prototype-home', 'index.html'), html, 'utf-8')
console.log(`prototype-home: ${talks.length} talks → dist/prototype-home/index.html`)
