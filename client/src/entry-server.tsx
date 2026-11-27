import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { Analytics } from '@vercel/analytics/react'
import App from './App.tsx'

// Used at build time only: scripts/prerender.mjs renders the page to static HTML.
export function render() {
  return renderToString(
    <StrictMode>
      <App />
      <Analytics />
    </StrictMode>,
  )
}
