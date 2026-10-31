// Inserts the server-rendered HTML and the structured data into dist/index.html.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const indexPath = path.join(root, 'dist', 'index.html')
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js')

const { render, schemaJson } = await import(pathToFileURL(serverEntry).href)

let html = fs.readFileSync(indexPath, 'utf8')
const appHtml = render()
const schema = `<script id="lodging-business-schema" type="application/ld+json">${schemaJson().replace(/</g, '\\u003c')}</script>`

if (!html.includes('<div id="root"></div>')) {
  throw new Error('No se encontró <div id="root"></div> en dist/index.html')
}

html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
html = html.replace('</head>', `    ${schema}\n  </head>`)

fs.writeFileSync(indexPath, html)
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`Prerender OK: ${Math.round(appHtml.length / 1024)} KB de HTML con contenido`)
