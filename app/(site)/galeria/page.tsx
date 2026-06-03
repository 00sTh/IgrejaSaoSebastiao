import type { Metadata } from 'next'
import Link from 'next/link'
import GalleryGrid from '@/components/GalleryGrid'
import PublicPageHero from '@/components/PublicPageHero'
import { prisma } from '@/lib/db'

export const metadata: Metadata = {
  title: 'Galeria de Fotos',
  description: 'Galeria de fotos da Paróquia São Sebastião de Ponte Nova, MG.',
  alternates: { canonical: '/galeria' },
}

type Props = { searchParams: Promise<{ page?: string; categoria?: string }> }

export default async function GaleriaPage({ searchParams }: Props) {
  const query = await searchParams
  const page = Math.max(1, Number.parseInt(query.page || '1', 10) || 1)
  const categoria = query.categoria?.trim() || undefined
  const perPage = 20
  const where = { ativo: true, ...(categoria ? { categoria } : {}) }
  const [photos, total, categoryRows] = await Promise.all([
    prisma.galeria.findMany({ where, orderBy: { data_upload: 'desc' }, skip: (page - 1) * perPage, take: perPage }),
    prisma.galeria.count({ where }),
    prisma.galeria.findMany({ where: { ativo: true, categoria: { not: null } }, select: { categoria: true }, distinct: ['categoria'], orderBy: { categoria: 'asc' } }),
  ])
  const totalPages = Math.ceil(total / perPage)

  return (
    <main>
      <PublicPageHero icon="fas fa-images" title="Galeria de Fotos" description="Momentos especiais da nossa comunidade em Ponte Nova." />
      <section className="public-section">
        <div className="container">
          {categoryRows.length > 0 && (
            <div className="filtros">
              <Link href="/galeria" className={`filtro-btn${!categoria ? ' active' : ''}`}>Todas</Link>
              {categoryRows.map(({ categoria: item }) => item && <Link href={`/galeria?categoria=${encodeURIComponent(item)}`} className={`filtro-btn${item === categoria ? ' active' : ''}`} key={item}>{item}</Link>)}
            </div>
          )}
          {photos.length > 0 ? <GalleryGrid photos={photos} /> : <div className="empty-state"><i className="fas fa-images" /><p>Nenhuma foto encontrada.</p></div>}
          {totalPages > 1 && <div className="paginacao">{Array.from({ length: totalPages }, (_, index) => index + 1).map((item) => <Link href={`/galeria?page=${item}${categoria ? `&categoria=${encodeURIComponent(categoria)}` : ''}`} className={`pag-btn${item === page ? ' active' : ''}`} key={item}>{item}</Link>)}</div>}
          <div className="section-cta"><Link href="/" className="btn btn-primary"><i className="fas fa-arrow-left" /> Voltar para o início</Link></div>
        </div>
      </section>
    </main>
  )
}
