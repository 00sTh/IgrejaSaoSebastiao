import { saveSiteContent } from '@/app/admin/actions'
import { AdminFeedback, AdminHeader, AdminSearchParams } from '@/components/admin/AdminUi'
import { prisma } from '@/lib/db'

const GROUPS = [
  ['Topo', ['hero_titulo', 'hero_subtitulo', 'hero_botao']],
  ['Sobre', ['sobre_titulo', 'sobre_texto']],
  ['Horários', ['horarios_titulo', 'missas_titulo', 'confissoes_titulo', 'confissoes_horarios', 'secretaria_titulo', 'secretaria_horarios', 'secretaria_telefone', 'secretaria_email']],
  ['Galeria e história', ['galeria_titulo', 'historia_titulo', 'historia_texto', 'historia_marcos_titulo', 'historia_marcos']],
  ['Localização', ['localizacao_titulo', 'localizacao_endereco', 'localizacao_telefones', 'localizacao_email', 'localizacao_mapa']],
  ['Contato e rodapé', ['confissao_titulo', 'confissao_texto', 'contato_titulo', 'contato_subtitulo', 'contato_texto', 'rodape_texto', 'redes_facebook', 'redes_instagram', 'redes_whatsapp']],
] as const

function label(field: string) {
  return field.replaceAll('_', ' ').replace(/^./, (letter) => letter.toUpperCase())
}

export default async function ConteudoSiteAdminPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const [params, rows] = await Promise.all([
    searchParams,
    prisma.paroquia_info.findMany({ select: { secao: true, titulo: true } }),
  ])
  const content = new Map(rows.map((row) => [row.secao, row.titulo]))

  return (
    <>
      <AdminHeader title="Conteúdo do site" description="Edite os textos da página inicial." />
      <AdminFeedback {...params} />
      <form action={saveSiteContent}>
        {GROUPS.map(([title, fields]) => <section className="admin-card" key={title}>
          <h2>{title}</h2>
          <div className="admin-form">
            {fields.map((field) => <label className={content.get(field)?.length && content.get(field)!.length > 100 ? 'admin-span-2' : ''} key={field}>
              {label(field)}
              <textarea name={field} defaultValue={content.get(field) || ''} />
            </label>)}
          </div>
        </section>)}
        <button className="admin-button">Salvar conteúdo</button>
      </form>
    </>
  )
}
