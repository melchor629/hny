import { debounce } from 'lodash-es'

const opacityClass = 'opacity-0'

/**
 * Starts event listeners for the container.
 *
 * @param container Container
 */
const init = (container: HTMLDivElement) => {
  let disappearHandle: number | null = null

  const disappear = () => {
    container.classList.add(opacityClass)
    disappearHandle = null
  }

  const cancelDisappear = debounce(
    () => {
      if (disappearHandle) clearTimeout(disappearHandle)
      container.classList.remove(opacityClass)
      disappearHandle = setTimeout(disappear, 15_000)
    },
    100,
    { leading: true },
  )

  document.addEventListener('mousemove', cancelDisappear, { passive: true })
  document.addEventListener('mousedown', cancelDisappear, { passive: true })
  document.addEventListener('touchstart', cancelDisappear, { passive: true })
  document.addEventListener('keydown', cancelDisappear, { passive: true })

  const yearsList = container.querySelector('#years-list')!
  const before = yearsList.querySelector('.scroll-button--start')!
  const scrollDistance = 66 * 1.5
  before.addEventListener(
    'pointerup',
    () => {
      yearsList.scroll({
        left: Math.max(0, yearsList.scrollLeft - scrollDistance),
        behavior: 'smooth',
      })
    },
    { passive: true },
  )

  const after = yearsList.querySelector('.scroll-button--end')!
  after.addEventListener(
    'pointerup',
    () => {
      yearsList.scroll({
        left: yearsList.scrollLeft + scrollDistance,
        behavior: 'smooth',
      })
    },
    { passive: true },
  )

  cancelDisappear()
}

export default init
