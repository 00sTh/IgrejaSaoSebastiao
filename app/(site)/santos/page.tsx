import type { Metadata } from 'next'
import Link from 'next/link'
import PublicPageHero from '@/components/PublicPageHero'
import { prisma } from '@/lib/db'

export const metadata: Metadata = {
  title: 'Nossos Santos',
  description: 'Conheça os santos padroeiros e santos jovens venerados na Paróquia São Sebastião de Ponte Nova, MG.',
  alternates: { canonical: '/santos' },
}

type Santo = Awaited<ReturnType<typeof getSantos>>[number]

async function getSantos() {
  return prisma.santos.findMany({ where: { ativo: true }, orderBy: [{ ordem: 'asc' }, { nome: 'asc' }] })
}

function SantosSection({ title, description, icon, santos }: { title: string; description: string; icon: string; santos: Santo[] }) {
  if (santos.length === 0) return null
  return (
    <section className="santos-section">
      <div className="container">
        <div className="section-title"><i className={`${icon} section-icon`} /><h2>{title}</h2><p>{description}</p></div>
        <div className="santos-grid">
          {santos.map((santo) => (
            <article className="santo-card" key={santo.id}>
              <div className="santo-foto">
                {santo.imagem_url ? <img src={santo.imagem_url} alt={santo.nome} loading="lazy" /> : <div className="media-placeholder"><i className="fas fa-cross" /><span>Sem foto</span></div>}
              </div>
              <div className="santo-info">
                <h3>{santo.nome}</h3>
                {santo.descricao && <p className="santo-descricao">{santo.descricao}</p>}
                {santo.dia_festa && <span className="santo-festa"><i className="fas fa-calendar-alt" /> {santo.dia_festa}</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default async function SantosPage() {
  const santos = await getSantos()
  return (
    <main>
      <PublicPageHero icon="fas fa-cross" title="Nossos Santos" description="Conheça os santos padroeiros da paróquia e os jovens santos que são exemplo de fé para todos nós." badge={`${santos.length} santos`} />
      <SantosSection title="Santos Padroeiros" description="Os santos padroeiros que protegem e guiam nossa paróquia e suas comunidades." icon="fas fa-church" santos={santos.filter((santo) => santo.categoria === 'padroeiro')} />
      <SantosSection title="Santos Jovens" description="Jovens que viveram a santidade e inspiram novas gerações." icon="fas fa-star" santos={santos.filter((santo) => santo.categoria === 'jovem')} />
      <SantosSection title="Outros Santos" description="Outros exemplos de fé venerados por nossa comunidade." icon="fas fa-cross" santos={santos.filter((santo) => santo.categoria === 'outros')} />
      {santos.length === 0 && <section className="public-section"><div className="empty-state"><i className="fas fa-cross" /><p>Nenhum santo cadastrado ainda.</p></div></section>}
      <section className="bottom-cta"><Link href="/" className="btn btn-primary"><i className="fas fa-arrow-left" /> Voltar para o início</Link></section>
    </main>
  )
}
