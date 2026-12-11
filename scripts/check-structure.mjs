import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve('src')
const errors = []
const files = []
const allowed = new Set(['app', 'assets', 'components', 'config', 'features', 'styles'])

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name)
    if (entry.isDirectory()) walk(full)
    else files.push(full)
  }
}

for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (entry.isDirectory() && !allowed.has(entry.name)) errors.push(`Carpeta sin responsabilidad definida: src/${entry.name}`)
}
walk(root)
for (const file of files.filter((item) => /\.(jsx?|css)$/.test(item))) {
  const content = fs.readFileSync(file, 'utf8')
  const imports = [...content.matchAll(/(?:from\s+|import\s+|@import\s*)['"]([^'"]+)['"]/g)]
  for (const [, target] of imports) {
    if (target.startsWith('.') && !fs.existsSync(path.resolve(path.dirname(file), target))) errors.push(`${path.relative(root, file)} importa un archivo inexistente: ${target}`)
  }
  if (file.endsWith('.css')) for (const [, target] of content.matchAll(/url\(['"]?([^'")]+)['"]?\)/g)) {
    if (target.startsWith('.') && !fs.existsSync(path.resolve(path.dirname(file), target))) errors.push(`Recurso CSS inexistente: ${target}`)
  }
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exitCode = 1
} else console.log(`Estructura correcta: ${files.length} archivos, imports y recursos locales comprobados.`)
