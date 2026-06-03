import type { Metadata } from 'next'
import Link from 'next/link'
import PublicPageHero from '@/components/PublicPageHero'
import VideoGallery from '@/components/VideoGallery'
import { prisma } from '@/lib/db'

export const metadata: Metadata = {
  title: 'Vídeos',
  description: 'Vídeos e transmissões da Paróquia São Sebastião de Ponte Nova, MG.',
  alternates: { canonical: '/videos' },
}

export default async function VideosPage() {
  const videos = await prisma.videos.findMany({ where: { ativo: true }, orderBy: [{ ordem: 'asc' }, { data_criacao: 'desc' }] })
  return (
    <main>
      <PublicPageHero icon="fas fa-video" title="Vídeos" description="Missas, eventos e momentos especiais da nossa comunidade." />
      <section className="public-section">
        <div className="container">
          {videos.length > 0 ? <VideoGallery videos={videos} /> : <div className="empty-state"><i className="fas fa-video" /><p>Nenhum vídeo publicado ainda.</p></div>}
          <div className="section-cta"><Link href="/" className="btn btn-primary"><i className="fas fa-arrow-left" /> Voltar para o início</Link></div>
        </div>
      </section>
    </main>
  )
}
