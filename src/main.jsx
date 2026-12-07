import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Preserve old HashRouter bookmarks: /#/about → /about
if (typeof window !== 'undefined' && window.location.hash.startsWith('#/')) {
  const path = window.location.hash.slice(1) || '/'
  window.history.replaceState(null, '', path + window.location.search)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
