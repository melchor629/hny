import { BufferGeometry, DynamicDrawUsage, Float32BufferAttribute } from 'three'
import { generateRandomInitialAcceleration, generateRandomPos, generateRandomSize } from './utils'
export { generateRandomInitialAcceleration, generateRandomPos, generateRandomSize } from './utils'

class ParticleGeometry extends BufferGeometry {
  accumSpeed: number[]

  constructor() {
    super()

    const numParticles = 1500
    const positions = []
    const sizes = []
    const speeds = []
    for (let i = 0; i < numParticles; i++) {
      positions.push(generateRandomPos())
      sizes.push(generateRandomSize())
      speeds.push(generateRandomInitialAcceleration())
    }

    this.setAttribute(
      'position',
      new Float32BufferAttribute(positions.flat(), 3).setUsage(DynamicDrawUsage),
    )
    this.setAttribute('size', new Float32BufferAttribute(sizes, 1))
    this.accumSpeed = speeds.flat()
  }
}

const geometry = new ParticleGeometry()

export default geometry
