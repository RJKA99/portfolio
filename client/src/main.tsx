import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
// Fonts are self-hosted (same families and weights as the old Google Fonts link).
import '@fontsource/space-grotesk/300.css'
import '@fontsource/space-grotesk/400.css'
import '@fontsource/space-grotesk/500.css'
import '@fontsource/space-grotesk/600.css'
import '@fontsource/space-grotesk/700.css'
import '@fontsource/inter/300.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/playfair-display/400.css'
import '@fontsource/playfair-display/700.css'
import '@fontsource/playfair-display/400-italic.css'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const tree = (
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>
)

// The production build prerenders the page into #root (scripts/prerender.mjs),
// so hydrate it there. In dev #root is empty and the app renders from scratch.
if (root.firstElementChild) hydrateRoot(root, tree)
else createRoot(root).render(tree)
