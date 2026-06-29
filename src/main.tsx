import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Design-system: tokens (color/type/spacing/effects) + Google Fonts
import './design-system/Neon Cha Stall Design System/styles.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
