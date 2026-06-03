import type { Metadata } from 'next'
import Link from 'next/link'
import PublicPageHero from '@/components/PublicPageHero'
import { prisma } from '@/lib/db'

export const metadata: Metadata = {
  title: 'Horários',
  description: 'Horários de missas e confissões da Paróquia São Sebastião de Ponte Nova, MG.',
  alternates: { canonical: '/horarios' },
}

const dias = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado']

export default async function HorariosPage() {
  const [missas, confissoes] = await Promise.all([
    prisma.horarios_missas.findMany({ where: { ativo: true }, orderBy: { id: 'asc' } }),
    prisma.horarios_confissao.findMany({ where: { ativo: true }, orderBy: { id: 'asc' } }),
  ])

  return (
    <main>
      <PublicPageHero icon="fas fa-church" title="Horários" description="Missas e confissões da Paróquia São Sebastião de Ponte Nova, MG." />
      <section className="public-section">
        <div className="container">
          <div className="aviso-box"><i className="fas fa-info-circle" /><span>Em datas festivas e períodos litúrgicos especiais, os horários podem sofrer alterações. Confirme pelos nossos canais de contato.</span></div>
          <h2 className="block-title"><i className="fas fa-church" /> Missas Semanais</h2>
          {missas.length > 0 ? <div className="dias-grid">{dias.map((dia) => {
            const items = missas.filter((missa) => missa.dia_semana === dia)
            return items.length > 0 && <article className="dia-card" key={dia}><header><strong>{dia}</strong><span>{items.length} missa{items.length !== 1 && 's'}</span></header>{items.map((missa) => <div className="horario-item" key={missa.id}><strong>{missa.horario}</strong><div><span>{missa.tipo || 'Missa'}</span>{missa.nome && <p>{missa.nome}</p>}</div></div>)}</article>
          })}</div> : <div className="empty-state"><p>Nenhum horário de missa cadastrado no momento.</p></div>}
          {confissoes.length > 0 && <><h2 className="block-title"><i className="fas fa-hands-praying" /> Confissões</h2><div className="confissao-grid">{confissoes.map((item) => <article className="confissao-card" key={item.id}><i className="fas fa-cross" /><div><strong>{item.dia_semana}</strong><p>{item.horario}</p></div></article>)}</div></>}
          <div className="section-cta"><Link href="/" className="btn btn-primary"><i className="fas fa-arrow-left" /> Voltar para o início</Link></div>
        </div>
      </section>
    </main>
  )
}
