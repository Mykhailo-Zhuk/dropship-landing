import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const container = document.getElementById('root') ?? document.body
createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

const base = document.baseURI
requestAnimationFrame(() => {
  void import(/* @vite-ignore */ new URL('assets/system.js', base).href)
    .then(() => import(/* @vite-ignore */ new URL('assets/motion/motion.js', base).href))
    .then(() => import(/* @vite-ignore */ new URL('assets/layout/layout.js', base).href))
})
