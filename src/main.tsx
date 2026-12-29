import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Public pages arrive with their text already in the HTML (scripts/prerender.mjs).
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
