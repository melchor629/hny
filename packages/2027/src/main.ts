import type {} from '@melchor629/hny-scripts'
import { init, pause, play, resize } from './logic'

// Human code made with <3
// Feel free to read it!!

const svg = document.querySelector<SVGSVGElement>('svg#logo')
if (!svg) throw new Error('SVG missing')

const state = init(svg)

new ResizeObserver(() => resize(state)).observe(document.body)

window.addEventListener('blur', () => pause(state))
window.addEventListener('focus', () => play(state))

document.body.addEventListener('click', () => {
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {})
  } else {
    document.body.requestFullscreen({ navigationUI: 'hide' }).catch(() => {})
  }
})
