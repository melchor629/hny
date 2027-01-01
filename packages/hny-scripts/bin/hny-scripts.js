#!/usr/bin/env node
const args = process.argv.slice(2)
const scripts = ['build', 'start', 'clean', 'lint']
const script = args.find((x) => scripts.includes(x))

if (script) {
  await import(`../scripts/${script}.js`)
} else {
  console.log(`Supported scripts: ${scripts.join(', ')}`)
  process.exit(1)
}
