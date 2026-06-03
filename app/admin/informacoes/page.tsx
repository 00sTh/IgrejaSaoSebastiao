import { saveInfo } from '@/app/admin/actions'
import {
  AdminFeedback,
  AdminHeader,
  AdminSearchParams,
  EmptyState,
  HiddenId,
} from '@/components/admin/AdminUi'
import { prisma } from '@/lib/db'

export default async function InformacoesAdminPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const [params, informacoes] = await Promise.all([
    searchParams,
    prisma.paroquia_info.findMany({ orderBy: [{ ordem: 'asc' }, { secao: 'asc' }] }),
  ])

  return (
    <>
      <AdminHeader title="Informações" description="Acesso avançado aos blocos textuais cadastrados." />
      <AdminFeedback {...params} />
      <section className="admin-card">
        {informacoes.length ? <div className="admin-list">
          {informacoes.map((info) => <details className="admin-record" key={info.id}>
            <summary>{info.secao}</summary>
            <form action={saveInfo} className="admin-form">
              <HiddenId id={info.id} />
              <label>Título<textarea name="titulo" defaultValue={info.titulo} required /></label>
              <label>Ordem<input name="ordem" type="number" defaultValue={info.ordem || 0} /></label>
              <label className="admin-span-2">Conteúdo<textarea name="conteudo" defaultValue={info.conteudo} required /></label>
              <div className="admin-form-actions"><button className="admin-button">Salvar informação</button></div>
            </form>
          </details>)}
        </div> : <EmptyState>Nenhuma informação cadastrada.</EmptyState>}
      </section>
    </>
  )
}
