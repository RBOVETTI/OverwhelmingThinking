import { useLocation } from 'react-router-dom'

const origin = 'https://art.rbovetti.com'
const pages = {
  '/': ['Opere di Riccardo Bovetti | OverwhelmingThinking', 'Galleria di dipinti, fotografie e opere su materiali di recupero di Riccardo Bovetti. Esplora la raccolta per soggetto e tecnica.'],
  '/about': ['Riccardo Bovetti e la pittura materica', 'Come nascono i lavori su tele riciclate, legno di recupero e altri materiali.'],
  '/contact': ['Contatti | OverwhelmingThinking', 'Contatti per informazioni sulle opere di Riccardo Bovetti.'],
}

export default function GalleryMetadata({ artworks }) {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '') || '/'
  const artwork = artworks.find(item => path === '/artwork/' + item.id)
  if (!artwork && !Object.hasOwn(pages, path)) return <meta name="robots" content="noindex" />

  const url = origin + path
  const [title, summary] = artwork ? [
    artwork.title.it + ' | Riccardo Bovetti',
    [artwork.title.it, artwork.technique.it, artwork.dimensions, artwork.description.it]
      .filter(Boolean).join(' · '),
  ] : pages[path]
  const description = summary.length > 160 ? summary.slice(0, 159).replace(/\s+\S*$/, '') + '…' : summary
  const image = new URL('/' + (artwork || artworks[0]).image, origin).href
  const data = artwork && {
    '@context': 'https://schema.org',
    '@type': 'VisualArtwork',
    name: artwork.title.it,
    creator: { '@type': 'Person', '@id': 'https://rbovetti.com/#riccardo-bovetti', name: 'Riccardo Bovetti' },
    url, image,
    description: artwork.description.it || undefined,
    artMedium: artwork.technique.it || undefined,
  }
  return (
    <>
      <title>{title}</title>
      <link rel="canonical" href={url} />
      <meta name="description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="website" />
      {data && <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replaceAll('<', '\\u003c'),
      }} />}
    </>
  )
}
