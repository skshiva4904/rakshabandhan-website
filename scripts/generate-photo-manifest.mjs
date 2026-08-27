import { mkdir, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const sourceRoot = path.join(root, 'public', 'images')
const categories = ['sister', 'sister2', 'me-and-sister', 'siblings', 'family', 'memories', 'rakhi']
const extensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif'])
const manifest = {}
const backgrounds = {}

for (const category of categories) {
  const folder = path.join(sourceRoot, category)
  manifest[category] = []
  try {
    const files = await readdir(folder, { withFileTypes: true })
    manifest[category] = files
      .filter((file) => file.isFile() && extensions.has(path.extname(file.name).toLowerCase()) && !/^bck[1-7]\./i.test(file.name))
      .sort(() => Math.random() - 0.5)
      .map((file) => ({ src: `/images/${category}/${encodeURIComponent(file.name)}`, caption: path.parse(file.name).name.replace(/[-_]/g, ' ') }))
  } catch {
    // Missing category folders are created below and simply remain empty.
  }
}

try {
  const folders = ['decorations', 'rakhi']
  for (const folder of folders) {
    const files = await readdir(path.join(sourceRoot, folder), { withFileTypes: true })
    for (const file of files) {
      if (!file.isFile() || !extensions.has(path.extname(file.name).toLowerCase())) continue
      const match = file.name.match(/^bck([1-7])\./i)
      if (match && !backgrounds[match[1]]) backgrounds[match[1]] = `/images/${folder}/${encodeURIComponent(file.name)}`
    }
  }
} catch {
  // Page backgrounds are optional until the user adds them.
}

await mkdir(path.join(root, 'src', 'generated'), { recursive: true })
await writeFile(path.join(root, 'src', 'generated', 'photoManifest.js'), `export const photoManifest = ${JSON.stringify(manifest, null, 2)}\nexport const backgroundManifest = ${JSON.stringify(backgrounds, null, 2)}\n`)
