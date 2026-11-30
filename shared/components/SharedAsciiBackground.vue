<script setup lang="ts">
import { useNav } from '@slidev/client'
import seedrandom from 'seedrandom'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

type Range = [number, number]

type Distribution
  = | 'full'
    | 'top'
    | 'bottom'
    | 'left'
    | 'right'
    | 'top-left'
    | 'top-right'
    | 'bottom-left'
    | 'bottom-right'
    | 'center'

// Ink ramp, from bare paper to dense ink.
const RAMP = ' .:-=+*#%@'
const CELL = 9 // slide px per character cell
const RESOLUTION = 2.5 // canvas pixels per slide px, stays sharp on a projector
const TICK_MS = 110 // flicker cadence
const TRANSITION_MS = 1400
const FLICKER_CHANCE = 0.07
const LIGHT = {
  x: 0.065,
  y: 0.09,
  radius: 0.39,
  intensity: 0.33,
}
const INK = '#2a241d'

const { currentSlideRoute, isPrintMode } = useNav()
const frontmatter = computed(() => (currentSlideRoute.value.meta?.slide as any)?.frontmatter || {})
const featuredLayouts = new Set(['cover', 'intro', 'section'])

// `glow` keeps its historical meaning: where the texture gathers on the slide.
const distribution = computed(() => (frontmatter.value.glow || 'full') as Distribution)
const enabled = computed(() => frontmatter.value.ascii !== false && frontmatter.value.glow !== false)
const opacity = computed(() => {
  if (frontmatter.value.glowOpacity !== undefined)
    return +frontmatter.value.glowOpacity
  return featuredLayouts.has(frontmatter.value.layout)
    ? 0.55
    : 0.34
})
const deckSeed = computed(() => String(frontmatter.value.glowSeed || 'default'))

const canvas = ref<HTMLCanvasElement>()

let cols = 0
let rows = 0
let aspect = 9 / 16
let rocks = new Float32Array(0) // deck-wide stone texture, stable across slides
let shown = new Float32Array(0) // what is currently on screen
let from = new Float32Array(0)
let target = new Float32Array(0)
let flicker = new Int8Array(0)
let transitionStart = 0
let lastTick = 0
let frame = 0
let observer: ResizeObserver | undefined
let rocksSeed = ''

const reducedMotion = typeof window !== 'undefined'
  && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

function hashString(value: string) {
  let h = 1779033703 ^ value.length
  for (let i = 0; i < value.length; i++) {
    h = Math.imul(h ^ value.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  return h >>> 0
}

function hash2(i: number, j: number, seed: number) {
  let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(seed, 2246822519)) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}

const smooth = (t: number) => t * t * (3 - 2 * t)
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))
const smoothstep = (a: number, b: number, t: number) => smooth(clamp01((t - a) / (b - a)))

function valueNoise(x: number, y: number, seed: number) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const xf = smooth(x - xi)
  const yf = smooth(y - yi)
  const a = hash2(xi, yi, seed)
  const b = hash2(xi + 1, yi, seed)
  const c = hash2(xi, yi + 1, seed)
  const d = hash2(xi + 1, yi + 1, seed)
  return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf
}

function fbm(x: number, y: number, seed: number) {
  let sum = 0
  let amplitude = 0.5
  let frequency = 1
  for (let octave = 0; octave < 4; octave++) {
    sum += amplitude * valueNoise(x * frequency, y * frequency, seed + octave)
    amplitude *= 0.5
    frequency *= 2
  }
  return sum / 0.9375
}

// Worley noise: distance to the closest and second closest stone centre.
function worley(x: number, y: number, seed: number) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  let f1 = 9
  let f2 = 9
  let cx = 0
  let cy = 0
  for (let dj = -1; dj <= 1; dj++) {
    for (let di = -1; di <= 1; di++) {
      const i = xi + di
      const j = yi + dj
      const px = i + 0.15 + 0.7 * hash2(i, j, seed)
      const py = j + 0.15 + 0.7 * hash2(i, j, seed + 7)
      const d = Math.hypot(px - x, py - y)
      if (d < f1) {
        f2 = f1
        f1 = d
        cx = px
        cy = py
      }
      else if (d < f2) {
        f2 = d
      }
    }
  }
  return { f1, f2, dx: x - cx, dy: y - cy }
}

function intersection(a: Range, b: Range): Range {
  return [
    Math.max(a[0], b[0]),
    Math.min(a[1], b[1]),
  ]
}

function distributionToLimits(value: Distribution) {
  const min = -0.2
  const max = 1.2
  let x: Range = [min, max]
  let y: Range = [min, max]

  for (const limit of value.split('-')) {
    switch (limit) {
      case 'top':
        y = intersection(y, [min, 0.04])
        break
      case 'bottom':
        y = intersection(y, [0.96, max])
        break
      case 'left':
        x = intersection(x, [min, 0.04])
        break
      case 'right':
        x = intersection(x, [0.96, max])
        break
      case 'center':
        x = intersection(x, [0.25, 0.75])
        y = intersection(y, [0.25, 0.75])
        break
      case 'full':
        x = intersection(x, [0, 1])
        y = intersection(y, [0, 1])
        break
    }
  }

  return { x, y }
}

function buildRocks() {
  const seed = hashString(deckSeed.value)
  rocks = new Float32Array(cols * rows)
  const step = 0.11
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = (c + 0.5) / cols
      const y = ((r + 0.5) / rows) * aspect
      // Wobble the lookup so stones get irregular outlines instead of polygons.
      const wx = (fbm(x * 9, y * 9, seed + 11) - 0.5) * 0.9
      const wy = (fbm(x * 9, y * 9, seed + 17) - 0.5) * 0.9
      const { f1, f2, dx, dy } = worley(x / step + wx, y / step + wy, seed)
      // 0 at the centre of a stone, 1 on the crack between two stones.
      const radius = (f1 + f2) / 2
      const t = f1 / radius
      if (t > 0.9) {
        rocks[r * cols + c] = 0
        continue
      }
      // Each stone is a dome: shade it from its normal against a top-left light.
      const h = Math.sqrt(1 - t * t)
      const nx = dx / radius
      const ny = dy / radius
      const len = Math.hypot(nx, ny, h)
      const light = clamp01((-0.55 * nx - 0.6 * ny + 0.58 * h) / len)
      const grain = fbm(x * 22, y * 22, seed + 31)
      const shadow = clamp01(1 - light) * 0.85 + (grain - 0.5) * 0.35
      // A soft lighter area around the light point, as on the reference.
      const lx = x - LIGHT.x
      const ly = y - LIGHT.y * aspect
      const lit = 1 - LIGHT.intensity * Math.exp(-(lx * lx + ly * ly) / (LIGHT.radius * LIGHT.radius))
      rocks[r * cols + c] = clamp01((0.12 + shadow) * smoothstep(0.9, 0.72, t) * lit)
    }
  }
  rocksSeed = deckSeed.value
}

function buildTarget() {
  if (rocksSeed !== deckSeed.value || rocks.length !== cols * rows)
    buildRocks()

  const next = new Float32Array(cols * rows)
  if (!enabled.value)
    return next

  const rng = seedrandom(`${deckSeed.value}-${currentSlideRoute.value.no}`)
  const limits = distributionToLimits(distribution.value)
  const between = ([a, b]: Range) => a + rng() * (b - a)
  // Featured layouts leave most of the page empty, so the stones may spread further.
  const reach = featuredLayouts.has(frontmatter.value.layout)
    ? 1.5
    : 1
  const blobs = Array.from({ length: 4 }, () => ({
    x: between(limits.x),
    y: between(limits.y) * aspect,
    r: (0.15 + rng() * 0.09) * reach,
  }))
  const dustSeed = hashString(`${deckSeed.value}-dust-${currentSlideRoute.value.no}`)

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c
      const x = (c + 0.5) / cols
      const y = ((r + 0.5) / rows) * aspect
      let mask = 0
      for (const blob of blobs) {
        const dx = x - blob.x
        const dy = y - blob.y
        mask = Math.max(mask, Math.exp(-(dx * dx + dy * dy) / (blob.r * blob.r)))
      }
      let value = rocks[i] * smoothstep(0.18, 0.8, mask)
      // A few loose specks of ink across the whole page, like paper dust.
      const speck = hash2(c, r, dustSeed)
      if (speck < 0.006)
        value = Math.max(value, 0.14)
      // Coverage: leave a few cells blank so the texture never looks printed by a machine.
      if (speck > 0.95)
        value = 0
      next[i] = value
    }
  }
  return next
}

function resize() {
  const el = canvas.value
  if (!el)
    return
  const width = el.clientWidth
  const height = el.clientHeight
  if (!width || !height)
    return
  el.width = Math.round(width * RESOLUTION)
  el.height = Math.round(height * RESOLUTION)
  cols = Math.ceil(width / CELL)
  rows = Math.ceil(height / CELL)
  aspect = height / width
  target = buildTarget()
  shown = target.slice()
  from = target.slice()
  flicker = new Int8Array(cols * rows)
  transitionStart = 0
  draw()
}

function rollFlicker() {
  for (let i = 0; i < flicker.length; i++) {
    const roll = Math.random()
    flicker[i] = roll < FLICKER_CHANCE / 2
      ? -1
      : roll < FLICKER_CHANCE
        ? 1
        : 0
  }
}

function draw() {
  const el = canvas.value
  const ctx = el?.getContext('2d')
  if (!el || !ctx)
    return

  ctx.setTransform(RESOLUTION, 0, 0, RESOLUTION, 0, 0)
  ctx.clearRect(0, 0, el.width, el.height)
  ctx.font = `${CELL * 1.05}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = INK

  const base = opacity.value
  const last = RAMP.length - 1
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = r * cols + c
      const value = shown[i]
      if (value < 0.1)
        continue
      const index = Math.min(last, Math.max(0, Math.round(value ** 1.3 * last) + flicker[i]))
      if (index === 0)
        continue
      ctx.globalAlpha = base * (0.3 + 0.7 * value)
      ctx.fillText(RAMP[index], (c + 0.5) * CELL, (r + 0.5) * CELL)
    }
  }
  ctx.globalAlpha = 1
}

function loop(now: number) {
  frame = requestAnimationFrame(loop)
  const transitioning = transitionStart > 0
  if (transitioning) {
    const t = clamp01((now - transitionStart) / TRANSITION_MS)
    const eased = t < 0.5
      ? 2 * t * t
      : 1 - (-2 * t + 2) ** 2 / 2
    for (let i = 0; i < shown.length; i++)
      shown[i] = from[i] + (target[i] - from[i]) * eased
    if (t >= 1)
      transitionStart = 0
  }
  if (now - lastTick >= TICK_MS) {
    lastTick = now
    rollFlicker()
    draw()
  }
  else if (transitioning) {
    draw()
  }
}

watch([
  currentSlideRoute,
  distribution,
  enabled,
  deckSeed,
], () => {
  if (!cols)
    return
  target = buildTarget()
  if (isPrintMode.value || reducedMotion) {
    shown = target.slice()
    draw()
    return
  }
  from = shown.slice()
  transitionStart = performance.now()
})

watch(opacity, () => draw())

onMounted(() => {
  resize()
  observer = new ResizeObserver(resize)
  if (canvas.value)
    observer.observe(canvas.value)
  if (!isPrintMode.value && !reducedMotion)
    frame = requestAnimationFrame(loop)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  observer?.disconnect()
})
</script>

<template>
  <canvas ref="canvas" class="shared-ascii-background" aria-hidden="true" />
</template>

<style scoped>
.shared-ascii-background {
  position: absolute;
  inset: 0;
  z-index: -10;
  width: 100%;
  height: 100%;
  pointer-events: none;
  mix-blend-mode: multiply;
}
</style>
