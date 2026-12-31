import confetti from 'canvas-confetti'
import { hitAngle, randomBool, randomRange, randomRangeInt, vec2, type Vec2 } from './math'

// https://tailwindcss.com/docs/colors
const fillColours = Object.freeze([
  'text-white',
  'text-red-500',
  'text-orange-500',
  'text-amber-500',
  'text-yellow-500',
  'text-lime-500',
  'text-green-500',
  'text-emerald-500',
  'text-teal-500',
  'text-cyan-500',
  'text-sky-500',
  'text-blue-500',
  'text-indigo-500',
  'text-violet-500',
  'text-purple-500',
  'text-fuchsia-500',
  'text-pink-500',
  'text-rose-500',
  'text-slate-400',
  // 'text-gray-400',
  'text-zinc-400',
  // 'text-neutral-400',
  'text-stone-400',
  'text-taupe-400',
  'text-mauve-400',
  'text-mist-400',
  'text-olive-400',
] as const)

type MoveState = {
  readonly svg: SVGSVGElement
  pos: Vec2
  dir: Vec2<1 | -1>
  textIt: 0 | 1 | 2
  fillColor: number
  prevTime: number
  sizes: ReturnType<typeof sizing>
  handle: number | null
}

/**
 * Calculates the size of the logo, the scale, the minimum and maximum valid values for the logo to
 * be placed and the screen size.
 *
 * @param svg The SVG of the logo.
 * @returns Calculate sizes for certain operations.
 */
function sizing(svg: SVGSVGElement) {
  // set initial scale to get accurate size
  svg.style.transform = svg.style.transform.replace(/scale\([\d\.]+\)/, 'scale(1)')
  const ws = vec2(document.body.clientWidth, document.body.clientHeight)
  const scale = Math.min(ws.x, ws.y) < 700 ? Math.min(ws.x, ws.y) / 700 : 1
  const { width, height } = svg.getBoundingClientRect()
  // restore scale after measurement
  svg.style.transform = svg.style.transform.replace('scale(1)', `scale(${scale})`)
  return Object.freeze({
    min: vec2(0, 0),
    max: vec2(ws.x - width * scale, ws.y - height * scale),
    total: ws,
    size: vec2(width * scale, height * scale),
    scale,
  })
}

/**
 * Throws confetti from the `origin` in `angle` direction.
 *
 * @param origin Origin of the confetti cannon.
 * @param angle Angle in degrees of the shot.
 * @param scalar Scale of the confetti (1 for no scaled).
 */
function throwerino(origin: Vec2, angle: number, scalar: number) {
  confetti({
    particleCount: randomRangeInt(70, 150),
    spread: randomRangeInt(50, 90),
    origin,
    angle,
    scalar,
    decay: randomRange(0.85, 0.92),
  })
}

/**
 * Moves the logo in the direction of the movement, and then checks for hits on the sides and
 * corners. Takes notes of the hits and returns it.
 *
 * @param state Logic state.
 * @param delta Difference in seconds between previous frame and current frame.
 * @returns The position of the hit, if any, and the side.
 */
function moveAndCheckHit(
  state: MoveState,
  delta: number,
): readonly [pos: Vec2 | null, hit: Vec2<-1 | 0 | 1>] {
  const speed = 250 * delta * state.sizes.scale
  state.pos = vec2(state.pos.x + speed * state.dir.x, state.pos.y + speed * state.dir.y)

  // handle logo hitting sides
  let sideHitPos: Vec2 | null = null
  let sideHit = vec2<-1 | 0 | 1>(0, 0)
  const { sizes } = state
  if (state.pos.x <= sizes.min.x) {
    state.pos = vec2(sizes.min.x, state.pos.y)
    state.dir = vec2(1, state.dir.y)
    sideHitPos = vec2(sizes.min.x, state.pos.y + sizes.size.y / 2)
    sideHit = vec2(-1, 0)
  } else if (state.pos.x >= sizes.max.x) {
    state.pos = vec2(sizes.max.x, state.pos.y)
    state.dir = vec2(-1, state.dir.y)
    sideHitPos = vec2(sizes.total.x, state.pos.y + sizes.size.y / 2)
    sideHit = vec2(1, 0)
  }
  if (state.pos.y <= sizes.min.y) {
    state.pos = vec2(state.pos.x, sizes.min.y)
    state.dir = vec2(state.dir.x, 1)
    sideHitPos = vec2(sideHitPos?.x ?? state.pos.x + sizes.size.x / 2, sizes.min.y)
    sideHit = vec2(sideHit.x, -1)
  } else if (state.pos.y >= sizes.max.y) {
    state.pos = vec2(state.pos.x, sizes.max.y)
    state.dir = vec2(state.dir.x, -1)
    sideHitPos = vec2(sideHitPos?.x ?? state.pos.x + sizes.size.x / 2, sizes.total.y)
    sideHit = vec2(sideHit.x, 1)
  }

  return [sideHitPos, sideHit]
}

/**
 * Changes the text and colour of the logo after the hit. Also throws some confetti where the hit
 * happened. If the hit is a corner, then all four corners will throw confetti.
 *
 * @param state Logic state.
 * @param sideHitPos Position of the side hit.
 * @param sideHit Indicates the side of the hit.
 */
function applyHitChanges(state: MoveState, sideHitPos: Vec2, sideHit: Vec2<-1 | 0 | 1>) {
  const { svg } = state
  const text = svg.querySelector('text')!
  if (state.textIt == 0) {
    state.textIt = 1
    text.innerHTML = 'AÑO'
  } else if (state.textIt == 1) {
    state.textIt = 2
    text.innerHTML = '2027'
  } else if (state.textIt == 2) {
    state.textIt = 0
    text.innerHTML = 'FELIZ'
  }

  // find new colour and swap it
  let newColor
  while ((newColor = randomRangeInt(0, fillColours.length)) === state.fillColor);
  svg.classList.remove(fillColours[state.fillColor])
  svg.classList.add(fillColours[newColor])
  state.fillColor = newColor

  if (sideHit.x && sideHit.y) {
    // corner hit, throw confetti from the corners
    throwerino(vec2(0, 0), 315, state.sizes.scale)
    throwerino(vec2(1, 0), 225, state.sizes.scale)
    throwerino(vec2(1, 1), 135, state.sizes.scale)
    throwerino(vec2(0, 1), 45, state.sizes.scale)
  } else {
    // side hit, throw confetti from the side
    throwerino(
      vec2(sideHitPos.x / state.sizes.total.x, sideHitPos.y / state.sizes.total.y),
      hitAngle(sideHit),
      state.sizes.scale,
    )
  }
}

/**
 * Updates position of the logo, the colour and text if a side is hit. When a side is hit, confetti
 * is thrown. If the side is a corner, confetti is thrown from the four corners.
 *
 * @param state Logic state.
 * @param time Monothonic time in milliseconds.
 */
export function update(state: MoveState, time: number) {
  const delta = (time - state.prevTime) / 1000.0
  state.prevTime = time

  const [sideHitPos, sideHit] = moveAndCheckHit(state, delta)
  if (sideHitPos) {
    applyHitChanges(state, sideHitPos, sideHit)
  }

  applyStyles(state)
  state.handle = requestAnimationFrame(update.bind(null, state))
}

/**
 * Applies scale and position to the logo.
 *
 * @param param0 Logic state.
 */
function applyStyles({ svg, pos, sizes: { scale } }: Readonly<MoveState>) {
  svg.style.transform = `translate(${pos.x}px, ${pos.y}px) scale(${scale})`
}

/**
 * Plays the animation logic, with delay of one frame to get proper frame timing. If the logic is
 * already running, does nothing.
 *
 * @param state Logic state.
 * @param fn Optional callback to run when starts playing.
 */
export function play(state: MoveState, fn?: () => void) {
  if (state.handle) return

  state.handle = requestAnimationFrame((time) => {
    state.prevTime = time
    state.handle = requestAnimationFrame(update.bind(null, state))
    fn?.()
  })
}

/**
 * Pauses the animation logic if it is playing.
 *
 * @param state Logic state.
 */
export function pause(state: MoveState) {
  if (state.handle) {
    cancelAnimationFrame(state.handle)
    state.handle = null
    confetti.reset()
  }
}

/**
 * Recalculates sizes and repositions logo if it is out of bounds.
 *
 * @param state Logic state.
 */
export function resize(state: MoveState) {
  state.sizes = sizing(state.svg)

  state.pos = vec2(
    Math.min(state.pos.x, state.sizes.max.x),
    Math.min(state.pos.y, state.sizes.max.y),
  )

  applyStyles(state)
}

/**
 * Initializes the logic state and schedules the update loop.
 *
 * @param svg The logo SVG
 * @returns Logic state.
 */
export function init(svg: SVGSVGElement): MoveState {
  const sizes = sizing(svg)
  const state: MoveState = {
    svg,
    pos: vec2(randomRange(sizes.min.x, sizes.max.x), randomRange(sizes.min.y, sizes.max.y)),
    dir: vec2(randomBool() ? 1 : -1, randomBool() ? 1 : -1),
    // pos: vec2(100, 100),
    // dir: vec2(-1, -1),
    prevTime: 0,
    textIt: 0,
    sizes,
    fillColor: randomRangeInt(0, fillColours.length),
    handle: null,
  }

  play(state, () => {
    applyStyles(state)
    svg.classList.add(fillColours[state.fillColor])
    svg.dataset.show = 'true'
  })

  return state
}
