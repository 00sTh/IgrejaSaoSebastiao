import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { formatDate, sanitizeRichText } from '@/lib/content'
import { prisma } from '@/lib/db'

type Props = { params: Promise<{ id: string }> }

async function getNoticia(id: string) {
  const numericId = Number(id)
  if (!Number.isInteger(numericId) || numericId <= 0) return null
  return prisma.noticias.findUnique({ where: { id: numericId } })
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const noticia = await getNoticia(id)
  if (!noticia) return { title: 'Notícia não encontrada' }
  const description = noticia.subtitulo || noticia.titulo
  return {
    title: noticia.titulo,
    description,
    alternates: { canonical: `/noticias/${noticia.id}` },
    openGraph: {
      type: 'article',
      url: `/noticias/${noticia.id}`,
      title: noticia.titulo,
      description,
      images: noticia.imagem_url ? [noticia.imagem_url] : ['/img/logo.png'],
    },
  }
}

export default async function NoticiaPage({ params }: Props) {
  const { id } = await params
  const noticia = await getNoticia(id)
  if (!noticia) notFound()
  const recentes = await prisma.noticias.findMany({
    where: { id: { not: noticia.id } },
    orderBy: { data_criacao: 'desc' },
    take: 5,
  })
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: noticia.titulo,
    datePublished: noticia.data_criacao?.toISOString(),
    publisher: { '@type': 'Organization', name: 'Paróquia São Sebastião', url: process.env.SITE_URL || 'http://localhost:3000' },
    ...(noticia.imagem_url ? { image: noticia.imagem_url } : {}),
  }

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <section className="noticia-detail-hero" id="main-content">
        <div className="container">
          <span className="noticia-tipo-badge">{noticia.tipo}</span>
          <h1>{noticia.titulo}</h1>
          {noticia.subtitulo && <p className="subtitulo">{noticia.subtitulo}</p>}
          <p className="meta"><i className="fas fa-calendar-alt" /> Publicado em {formatDate(noticia.data_criacao)}</p>
        </div>
      </section>
      <section className="public-section">
        <div className="container detail-layout">
          <article className="noticia-content-box">
            {noticia.imagem_url && <img src={noticia.imagem_url} alt={noticia.titulo} className="noticia-capa" loading="lazy" />}
            <div className="noticia-texto" dangerouslySetInnerHTML={{ __html: sanitizeRichText(noticia.conteudo) }} />
            <div className="noticia-voltar">
              <Link href="/noticias" className="btn btn-primary btn-sm"><i className="fas fa-arrow-left" /> Todas as notícias</Link>{' '}
              <Link href="/" className="btn btn-outline btn-sm"><i className="fas fa-home" /> Início</Link>
            </div>
          </article>
          {recentes.length > 0 && (
            <aside className="sidebar">
              <div className="sidebar-box">
                <h3><i className="fas fa-clock" /> Publicações recentes</h3>
                <ul className="sidebar-recentes">
                  {recentes.map((item) => <li key={item.id}><Link href={`/noticias/${item.id}`}>{item.titulo}</Link><span className="data"><i className="fas fa-calendar-alt" /> {formatDate(item.data_criacao)}</span></li>)}
                </ul>
              </div>
            </aside>
          )}
        </div>
      </section>
    </main>
  )
}
