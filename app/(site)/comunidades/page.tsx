import type { Metadata } from 'next'
import Link from 'next/link'
import PublicPageHero from '@/components/PublicPageHero'
import { sanitizeRichText } from '@/lib/content'
import { prisma } from '@/lib/db'

export const metadata: Metadata = {
  title: 'Comunidades',
  description: 'Conheça as comunidades vinculadas à Paróquia São Sebastião de Ponte Nova, MG.',
  alternates: { canonical: '/comunidades' },
}

const horarioIcons: Record<string, string> = { missa: 'church', reuniao: 'users', novena: 'praying-hands' }

export default async function ComunidadesPage() {
  const comunidades = await prisma.comunidades.findMany({
    where: { ativo: true },
    orderBy: [{ ordem: 'asc' }, { nome: 'asc' }],
    include: { horarios: { where: { ativo: true }, orderBy: { id: 'asc' } } },
  })

  return (
    <main>
      <PublicPageHero icon="fas fa-users" title="Nossas Comunidades" description="Conheça as comunidades que formam a Paróquia São Sebastião em Ponte Nova." badge={`${comunidades.length} comunidades ativas`} />
      <section className="public-section">
        <div className="container">
          {comunidades.length > 0 ? (
            <div className="comunidades-grid">
              {comunidades.map((comunidade) => (
                <article className="comunidade-card" key={comunidade.id}>
                  <div className="comunidade-foto">
                    {comunidade.imagem_url ? <img src={comunidade.imagem_url} alt={comunidade.nome} loading="lazy" /> : <div className="media-placeholder"><i className="fas fa-church" /><span>Sem foto</span></div>}
                  </div>
                  <div className="comunidade-info">
                    <h2>{comunidade.nome}</h2>
                    <p className="comunidade-bairro"><i className="fas fa-map-marker-alt" /> {comunidade.mapa_url ? <a href={comunidade.mapa_url} target="_blank" rel="noopener noreferrer">{comunidade.bairro}</a> : comunidade.bairro}</p>
                    {comunidade.endereco && <p className="comunidade-endereco">{comunidade.endereco}</p>}
                    {comunidade.descricao && <p className="comunidade-descricao">{comunidade.descricao}</p>}
                    {comunidade.horarios.length > 0 && (
                      <div className="comunidade-horarios">
                        <h3><i className="fas fa-calendar-alt" /> Celebrações</h3>
                        {comunidade.horarios.map((horario) => (
                          <p className="comunidade-horario-item" key={horario.id}>
                            <span className={`horario-tipo horario-tipo-${horario.tipo}`}><i className={`fas fa-${horarioIcons[horario.tipo] || 'calendar'}`} /> {horario.tipo}</span>
                            <span>{horario.dia_semana && `${horario.dia_semana}, `}{horario.horario}{horario.titulo && ` - ${horario.titulo}`}</span>
                          </p>
                        ))}
                      </div>
                    )}
                    {comunidade.conteudo_extra && <div className="comunidade-conteudo-extra" dangerouslySetInnerHTML={{ __html: sanitizeRichText(comunidade.conteudo_extra) }} />}
                  </div>
                </article>
              ))}
            </div>
          ) : <div className="empty-state"><i className="fas fa-church" /><p>Nenhuma comunidade cadastrada ainda.</p></div>}
          <div className="section-cta"><Link href="/" className="btn btn-primary"><i className="fas fa-arrow-left" /> Voltar para o início</Link></div>
        </div>
      </section>
    </main>
  )
}
