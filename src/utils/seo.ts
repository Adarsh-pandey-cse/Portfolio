import { useEffect } from 'react'

const BASE_URL = 'https://pandeyadarsh.in'
const DEFAULT_TITLE = 'Adarsh Pandey — Creative Developer, UI/UX & Brand Designer'
const DEFAULT_DESCRIPTION =
  'Portfolio of Adarsh Pandey — B.Tech CSE student at AKTU, Full-Stack Web Developer, UI/UX Designer, Applied AI/ML Builder & Luxury Brand Designer. Connect via email or LinkedIn.'
const DEFAULT_IMAGE = `${BASE_URL}/pic.png`

interface PageMetaOptions {
  title: string
  description: string
  path?: string
  imagePath?: string
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  const el = document.querySelector(`meta[${attr}="${key}"]`)
  if (el) {
    el.setAttribute('content', content)
  }
}

export function usePageMeta({ title, description, path = '/', imagePath }: PageMetaOptions) {
  useEffect(() => {
    const canonicalUrl = `${BASE_URL}${path.startsWith('/') ? path : `/${path}`}`
    const imageUrl = imagePath
      ? imagePath.startsWith('http')
        ? imagePath
        : `${BASE_URL}${imagePath.startsWith('/') ? imagePath : `/${imagePath}`}`
      : DEFAULT_IMAGE

    document.title = title
    setMetaTag('name', 'description', description)
    setMetaTag('property', 'og:title', title)
    setMetaTag('property', 'og:description', description)
    setMetaTag('property', 'og:url', canonicalUrl)
    setMetaTag('property', 'og:image', imageUrl)
    setMetaTag('property', 'og:image:secure_url', imageUrl)
    setMetaTag('name', 'twitter:title', title)
    setMetaTag('name', 'twitter:description', description)
    setMetaTag('name', 'twitter:url', canonicalUrl)
    setMetaTag('name', 'twitter:image', imageUrl)

    const canonicalEl = document.querySelector('link[rel="canonical"]')
    if (canonicalEl) {
      canonicalEl.setAttribute('href', canonicalUrl)
    }

    return () => {
      document.title = DEFAULT_TITLE
      setMetaTag('name', 'description', DEFAULT_DESCRIPTION)
      setMetaTag('property', 'og:title', DEFAULT_TITLE)
      setMetaTag('property', 'og:description', DEFAULT_DESCRIPTION)
      setMetaTag('property', 'og:url', `${BASE_URL}/`)
      setMetaTag('property', 'og:image', DEFAULT_IMAGE)
      setMetaTag('property', 'og:image:secure_url', DEFAULT_IMAGE)
      setMetaTag('name', 'twitter:title', DEFAULT_TITLE)
      setMetaTag('name', 'twitter:description', DEFAULT_DESCRIPTION)
      setMetaTag('name', 'twitter:url', `${BASE_URL}/`)
      setMetaTag('name', 'twitter:image', DEFAULT_IMAGE)
      if (canonicalEl) {
        canonicalEl.setAttribute('href', `${BASE_URL}/`)
      }
    }
  }, [title, description, path, imagePath])
}
