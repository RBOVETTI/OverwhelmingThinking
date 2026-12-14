import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import './i18n/config'
import App from './App.jsx'

export function renderPage(template, path) {
  const html = renderToString(
    <html lang="it"><head /><body>
      <StaticRouter location={path}><CartProvider><App /></CartProvider></StaticRouter>
    </body></html>
  )
  const [, head, body] = html.match(/<head>([\s\S]*?)<\/head><body>([\s\S]*)<\/body>/)
  return template
    .replace('</head>', () => head + '</head>')
    .replace('<div id="root"></div>', () => '<div id="root" data-page="' + path + '">' + body + '</div>')
}
