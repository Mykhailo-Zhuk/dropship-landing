import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const root = createRoot(document.body)
flushSync(() => {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})

const base = document.baseURI
void import(/* @vite-ignore */ new URL('assets/system.js', base).href)
  .then(() => import(/* @vite-ignore */ new URL('assets/motion/motion.js', base).href))
  .then(() => import(/* @vite-ignore */ new URL('assets/layout/layout.js', base).href))
