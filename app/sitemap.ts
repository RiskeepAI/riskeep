import type { MetadataRoute } from 'next'

const SITE = 'https://www.riskeep.com'
const IDIOMAS = { es: SITE, en: `${SITE}/en` }

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE,               changeFrequency: 'weekly',  priority: 1, alternates: { languages: IDIOMAS } },
    { url: `${SITE}/en`,       changeFrequency: 'weekly',  priority: 0.9, alternates: { languages: IDIOMAS } },
    { url: `${SITE}/aria`,      changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/novedades`, changeFrequency: 'weekly',  priority: 0.6 },
    { url: `${SITE}/legal`,    changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE}/register`, changeFrequency: 'yearly',  priority: 0.6 },
  ]
}
