import type { Metadata } from 'next'
import Link from 'next/link'
import PublicPageHero from '@/components/PublicPageHero'
import { prisma } from '@/lib/db'
import { formatDate } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Notícias e Eventos',
  description: 'Acompanhe as últimas notícias, eventos e avisos da Paróquia São Sebastião de Ponte Nova, MG.',
  alternates: { canonical: '/noticias' },
}

export default async function NoticiasPage() {
  const noticias = await prisma.noticias.findMany({ orderBy: { data_criacao: 'desc' } })

  return (
    <main>
      <PublicPageHero icon="fas fa-newspaper" title="Notícias e Eventos" description="Fique por dentro de tudo que acontece na Paróquia São Sebastião de Ponte Nova." />
      <section className="public-section">
        <div className="container">
          {noticias.length > 0 ? (
            <div className="noticias-grid">
              {noticias.map((noticia) => (
                <article className="noticia-card" key={noticia.id}>
                  {noticia.imagem_url ? (
                    <img src={noticia.imagem_url} alt={noticia.titulo} className="noticia-imagem" loading="lazy" />
                  ) : (
                    <div className="media-placeholder"><i className="fas fa-church" /></div>
                  )}
                  <div className="noticia-body">
                    <span className="noticia-tipo">{noticia.tipo}</span>
                    <h2>{noticia.titulo}</h2>
                    {noticia.subtitulo && <p className="subtitulo">{noticia.subtitulo}</p>}
                    <Link href={`/noticias/${noticia.id}`} className="noticia-link">Leia mais <i className="fas fa-arrow-right" /></Link>
                    <p className="noticia-data"><i className="fas fa-calendar-alt" /> {formatDate(noticia.data_criacao)}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><i className="fas fa-newspaper" /><p>Nenhuma notícia publicada ainda.</p></div>
          )}
          <div className="section-cta"><Link href="/" className="btn btn-primary"><i className="fas fa-arrow-left" /> Voltar para o início</Link></div>
        </div>
      </section>
    </main>
  )
}
