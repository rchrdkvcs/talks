<script setup lang="ts">
import { useNav } from '@slidev/client'
import { onBeforeUnmount, onMounted } from 'vue'

// Default motion shared by every talk. Mounted once from `global-bottom.vue`.
//
// 1. Icons: any element carrying a UnoCSS icon (`i-*` attribute or class) gets
//    `data-icon`, which `shared/style.css` uses to pop icons in on reveal.
// 2. Scramble text: `<div data-scramble="first|second|third" />` cycles through
//    the texts with a decrypting effect. Optional `data-scramble-hold` (ms).

const CHARS = '!-_\\/[]{}=+*^?#0123456789abcdef'
const DEFAULT_HOLD_MS = 2200

const { isPrintMode } = useNav()

const active = new Map<HTMLElement, () => void>()
let observer: MutationObserver | undefined
let scheduled = false

function escapeHtml(text: string) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function tagIcons() {
  for (const el of document.querySelectorAll<HTMLElement>('.slidev-page *')) {
    if (el.hasAttribute('data-icon'))
      continue
    const byAttribute = Array.from(el.attributes).some(attribute => attribute.name.startsWith('i-'))
    const byClass = typeof el.className === 'string' && /(?:^|\s)i-/.test(el.className)
    if (byAttribute || byClass)
      el.setAttribute('data-icon', '')
  }
}

function startScramble(el: HTMLElement) {
  const texts = (el.dataset.scramble ?? '').split('|').filter(Boolean)
  if (texts.length === 0)
    return

  if (reducedMotion() || isPrintMode.value) {
    el.textContent = texts[texts.length - 1]
    active.set(el, () => {})
    return
  }

  const hold = Number(el.dataset.scrambleHold) || DEFAULT_HOLD_MS
  const state = { stopped: false }
  let frameId = 0
  let timerId = 0
  let index = 0

  el.textContent = texts[0]
  el.dataset.index = '0'

  const run = (to: string) => new Promise<void>((resolve) => {
    const from = el.textContent ?? ''
    const queue = Array.from({
      length: Math.max(from.length, to.length),
    }, (_, i) => {
      const start = Math.floor(Math.random() * 12)
      return {
        from: from[i] ?? '',
        to: to[i] ?? '',
        start,
        end: start + 8 + Math.floor(Math.random() * 14),
        char: '',
      }
    })
    let frame = 0

    const tick = () => {
      if (state.stopped || !el.isConnected) {
        resolve()
        return
      }
      let html = ''
      let done = 0
      for (const item of queue) {
        if (frame >= item.end) {
          done++
          html += escapeHtml(item.to)
        }
        else if (frame >= item.start) {
          if (!item.char || Math.random() < 0.28)
            item.char = CHARS[Math.floor(Math.random() * CHARS.length)]
          html += `<span class="scramble-dud">${item.char}</span>`
        }
        else {
          html += escapeHtml(item.from)
        }
      }
      el.innerHTML = html
      if (done === queue.length) {
        resolve()
        return
      }
      frame++
      frameId = requestAnimationFrame(tick)
    }
    tick()
  })

  const loop = async () => {
    while (!state.stopped && el.isConnected) {
      await new Promise<void>((resolve) => {
        timerId = window.setTimeout(resolve, hold)
      })
      if (state.stopped)
        return
      index = (index + 1) % texts.length
      el.dataset.index = String(index)
      await run(texts[index])
    }
  }
  loop()

  active.set(el, () => {
    state.stopped = true
    cancelAnimationFrame(frameId)
    clearTimeout(timerId)
  })
}

function scan() {
  scheduled = false
  tagIcons()
  for (const [el, stop] of active) {
    if (!el.isConnected) {
      stop()
      active.delete(el)
    }
  }
  for (const el of document.querySelectorAll<HTMLElement>('[data-scramble]')) {
    if (!active.has(el))
      startScramble(el)
  }
}

function schedule() {
  if (scheduled)
    return
  scheduled = true
  requestAnimationFrame(scan)
}

onMounted(() => {
  scan()
  observer = new MutationObserver(schedule)
  observer.observe(document.body, { childList: true, subtree: true })
})

onBeforeUnmount(() => {
  observer?.disconnect()
  for (const stop of active.values())
    stop()
  active.clear()
})
</script>

<template>
  <div hidden aria-hidden="true" />
</template>
