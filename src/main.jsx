import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './i18n/config'
import App from './App.jsx'
import { CartProvider } from './context/CartContext'

const app = (
  <StrictMode>
    <BrowserRouter><CartProvider><App /></CartProvider></BrowserRouter>
  </StrictMode>
)
const root = document.getElementById('root')
const path = window.location.pathname.replace(/\/+$/, '') || '/'
if (root.dataset.page === path && !new URLSearchParams(location.search).has('category')) {
  hydrateRoot(root, app)
} else {
  // A filtered gallery or SPA fallback has different content from the static home.
  document.head.querySelectorAll('title,link[rel="canonical"],meta[name="description"],meta[property^="og:"]')
    .forEach(node => node.remove())
  createRoot(root).render(app)
}
