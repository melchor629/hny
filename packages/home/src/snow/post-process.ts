import { type Camera, type Scene, Vector2, type WebGLRenderer } from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'
import { SSAARenderPass } from 'three/examples/jsm/postprocessing/SSAARenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { CopyShader } from 'three/examples/jsm/shaders/CopyShader.js'

export default (renderer: WebGLRenderer, scene: Scene, camera: Camera) => {
  const composer = new EffectComposer(renderer)

  const ssaaRenderPass = new SSAARenderPass(scene, camera, 'rgb(25, 25, 25)', 1)
  ssaaRenderPass.unbiased = false
  ssaaRenderPass.sampleLevel = 2
  composer.addPass(ssaaRenderPass)

  const unrealBloomPass = new UnrealBloomPass(
    new Vector2(window.innerWidth, window.innerHeight),
    1.0,
    0.4,
    0.1,
  )
  composer.addPass(unrealBloomPass)

  const copyPass = new ShaderPass(CopyShader)
  composer.addPass(copyPass)

  return Object.freeze({
    setPixelRatio: (pixelRatio: number) => {
      composer.setPixelRatio(pixelRatio)
    },
    setSize: (width: number, height: number) => {
      composer.setSize(width, height)
      unrealBloomPass.resolution = new Vector2(width, height)
    },
    render: (delta: number) => composer.render(delta),
  })
}
