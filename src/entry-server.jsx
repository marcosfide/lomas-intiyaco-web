// Used only at build time (scripts/prerender.mjs) to generate the full HTML,
// so Google and link previews see all the content without running JavaScript.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'

import App from './App.jsx'
import { siteData } from './data/siteData'
import { buildLocalBusinessSchema } from './seo/schema'

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

export function schemaJson() {
  return JSON.stringify(buildLocalBusinessSchema(siteData))
}
