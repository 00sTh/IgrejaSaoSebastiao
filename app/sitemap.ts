import type { MetadataRoute } from 'next'
import { prisma } from '@/lib/db'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.SITE_URL || 'http://localhost:3000'
  const noticias = await prisma.noticias.findMany({ select: { id: true, data_criacao: true }, orderBy: { data_criacao: 'desc' } })
  const pages = [
    ['', 'weekly', 1],
    ['/noticias', 'daily', 0.9],
    ['/comunidades', 'monthly', 0.8],
    ['/santos', 'monthly', 0.8],
    ['/galeria', 'weekly', 0.8],
    ['/horarios', 'weekly', 0.8],
    ['/videos', 'weekly', 0.7],
    ['/termos-de-uso', 'yearly', 0.3],
    ['/politica-de-privacidade', 'yearly', 0.3],
  ] as const

  return [
    ...pages.map(([path, changeFrequency, priority]) => ({ url: `${siteUrl}${path}`, changeFrequency, priority })),
    ...noticias.map((noticia) => ({ url: `${siteUrl}/noticias/${noticia.id}`, lastModified: noticia.data_criacao || undefined, changeFrequency: 'never' as const, priority: 0.7 })),
  ]
}
