import { mkdir, readFile, writeFile, access } from 'node:fs/promises'
import { join } from 'node:path'
import { renderPage } from '../dist-ssr/entry-server.js'

const artworks = JSON.parse(await readFile('src/data/Paintings.json', 'utf8'))
const template = await readFile('dist/index.html', 'utf8')
const paths = new Set(['/'])
for (const work of artworks) {
  const path = '/artwork/' + work.id
  if (!Number.isInteger(work.id) || !work.title.it || paths.has(path)) {
    throw new Error('Invalid artwork: ' + path)
  }
  await access(join('dist', work.image))
  paths.add(path)
}
for (const path of paths) {
  const dir = join('dist', path)
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, 'index.html'), renderPage(template, path))
}
await writeFile('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...Array.from(paths, path => '  <url><loc>https://art.rbovetti.com' + path + '</loc></url>'),
  '</urlset>',
  '',
].join('\n'))
console.log('Pagine HTML generate:', paths.size)
