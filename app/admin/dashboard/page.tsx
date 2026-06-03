import Link from 'next/link'
import { AdminHeader } from '@/components/admin/AdminUi'
import { prisma } from '@/lib/db'

const MODULES = [
  ['/admin/noticias', 'Notícias', 'fa-newspaper'],
  ['/admin/horarios', 'Horários de missa', 'fa-clock'],
  ['/admin/comunidades', 'Comunidades', 'fa-church'],
  ['/admin/mensagens', 'Mensagens', 'fa-envelope'],
] as const

export default async function DashboardPage() {
  const [noticias, missas, comunidades, mensagensNaoLidas, recentes] = await Promise.all([
    prisma.noticias.count(),
    prisma.horarios_missas.count(),
    prisma.comunidades.count(),
    prisma.mensagens_contato.count({ where: { lida: false } }),
    prisma.noticias.findMany({ orderBy: { data_criacao: 'desc' }, take: 5 }),
  ])
  const cards = [
    ['Notícias', noticias],
    ['Horários de missa', missas],
    ['Comunidades', comunidades],
    ['Mensagens não lidas', mensagensNaoLidas],
  ]

  return (
    <>
      <AdminHeader title="Dashboard" description="Visão geral do conteúdo publicado." />
      <div className="admin-stats">
        {cards.map(([label, count]) => (
          <article className="admin-stat" key={label}>
            <strong>{count}</strong>
            <span>{label}</span>
          </article>
        ))}
      </div>
      <section className="admin-card">
        <h2>Acesso rápido</h2>
        <div className="admin-quick-links">
          {MODULES.map(([href, label, icon]) => (
            <Link href={href} key={href}><i className={`fas ${icon}`} /> {label}</Link>
          ))}
        </div>
      </section>
      <section className="admin-card">
        <h2>Notícias recentes</h2>
        {recentes.length ? (
          <ul className="admin-simple-list">
            {recentes.map((noticia) => <li key={noticia.id}>{noticia.titulo}</li>)}
          </ul>
        ) : <p>Nenhuma notícia cadastrada.</p>}
      </section>
    </>
  )
}
