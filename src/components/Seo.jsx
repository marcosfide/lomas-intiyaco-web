import { useEffect } from 'react'

import { absoluteUrl, buildLocalBusinessSchema } from '../seo/schema'

function setMeta(selector, attributes) {
  let element = document.head.querySelector(selector)

  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value)
  })
}

function setLink(selector, attributes) {
  let element = document.head.querySelector(selector)

  if (!element) {
    element = document.createElement('link')
    document.head.appendChild(element)
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value)
  })
}

export function Seo({ data }) {
  useEffect(() => {
    const imageUrl = absoluteUrl(data.canonicalUrl, data.images.openGraph)

    document.documentElement.lang = 'es-AR'
    document.title = data.seoTitle

    setMeta('meta[name="description"]', {
      name: 'description',
      content: data.description,
    })
    setMeta('meta[name="keywords"]', {
      name: 'keywords',
      content: data.keywords.join(', '),
    })
    setLink('link[rel="canonical"]', {
      rel: 'canonical',
      href: data.canonicalUrl,
    })
    setMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: data.seoTitle,
    })
    setMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: data.description,
    })
    setMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: data.canonicalUrl,
    })
    setMeta('meta[property="og:image"]', {
      property: 'og:image',
      content: imageUrl,
    })
    setMeta('meta[property="og:locale"]', {
      property: 'og:locale',
      content: 'es_AR',
    })
    setMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    })
    setMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: data.seoTitle,
    })
    setMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: data.description,
    })
    setMeta('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: imageUrl,
    })

    const schemaId = 'lodging-business-schema'
    let schemaElement = document.getElementById(schemaId)

    if (!schemaElement) {
      schemaElement = document.createElement('script')
      schemaElement.id = schemaId
      schemaElement.type = 'application/ld+json'
      document.head.appendChild(schemaElement)
    }

    schemaElement.textContent = JSON.stringify(buildLocalBusinessSchema(data))
  }, [data])

  return null
}
