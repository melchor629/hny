import tailwind from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import checker from 'vite-plugin-checker'
import * as paths from './paths.js'

const host = process.env.HOST || '0.0.0.0'
const port = parseInt(process.env.PORT || '3000', 10)
const hasTailwind =
  'tailwindcss' in paths.packageJson.dependencies
  || 'tailwindcss' in paths.packageJson.devDependencies
const hasReact = 'react' in paths.packageJson.dependencies

export default defineConfig({
  plugins: [
    ...(hasReact ? [react()] : []),
    ...(paths.useTypeScript ? [checker({ typescript: true })] : []),
    ...(hasTailwind ? [tailwind()] : []),
  ],
  root: paths.projectPath,
  base: paths.publicPath,
  build: {
    emptyOutDir: true,
    assetsDir: 'static',
    outDir: paths.buildPath,
    rolldownOptions: {
      output: {
        codeSplitting: {
          includeDependenciesRecursively: false,
          groups: [
            {
              test: /node_modules\/three/,
              name: 't',
            },
            {
              test: /node_modules\/(?:@react-three|@react-spring\/three)/,
              name: 'rt',
            },
            {
              test: /node_modules\/react(?:-dom)?/,
              name: 'r',
            },
            {
              test: /node_modules/,
              name: 's',
              minSize: 64_000,
            },
          ],
        },
      },
    },
  },
  server: {
    host,
    port,
    strictPort: true,
  },
})
