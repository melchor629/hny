export type Vec2<T = number> = Readonly<{ x: T; y: T }>

export const vec2 = <T = number>(x: T, y: T): Vec2<T> => Object.freeze({ x, y })

export const randomRange = (start: number, end: number) => (end - start) * Math.random() + start

export const randomRangeInt = (start: number, end: number) => Math.trunc(randomRange(start, end))

export const randomBool = () => Math.random() < 0.5

export const hitAngle = (hit: Vec2<-1 | 0 | 1>) => {
  // left side
  if (hit.x < 0) {
    // top, bottom or center
    if (hit.y < 0) return 315
    if (hit.y > 0) return 45
    return 0
  }

  // right side
  if (hit.x > 0) {
    // top, bottom or center
    if (hit.y < 0) return 225
    if (hit.y > 0) return 135
    return 180
  }

  // center: top, bottom or nothing
  if (hit.y < 0) return 270
  else if (hit.y > 0) return 90
  return NaN
}
