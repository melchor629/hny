import { Points } from 'three'
import geometry from './geometry'
import material from './material'

class Particles extends Points {
  constructor() {
    super(geometry, material)
  }

  changeDevicePixelRatio(pixelRatio?: number | null) {
    material.uniforms.devicePixelRatio.value = pixelRatio || window.devicePixelRatio
  }
}

const particles = new Particles()

export default particles
