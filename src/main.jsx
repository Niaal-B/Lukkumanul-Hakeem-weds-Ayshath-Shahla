import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { invitation } from './invitation.js'

// apply the colour theme before first paint
document.documentElement.dataset.theme = invitation.theme
document.querySelector('meta[name="theme-color"]')
  ?.setAttribute('content', invitation.theme === 'dark' ? '#000000' : '#f6f3ec')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
