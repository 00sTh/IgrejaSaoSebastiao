import { deleteSanto, saveSanto } from '@/app/admin/actions'
import {
  AdminFeedback,
  AdminHeader,
  AdminImage,
  AdminSearchParams,
  EmptyState,
  HiddenId,
} from '@/components/admin/AdminUi'
import { prisma } from '@/lib/db'

type Santo = Awaited<ReturnType<typeof prisma.santos.findFirst>>

function SantoForm({ santo }: { santo?: Santo }) {
  return (
    <form action={saveSanto} className="admin-form">
      {santo ? <HiddenId id={santo.id} /> : null}
      <label>Nome<input name="nome" defaultValue={santo?.nome} required /></label>
      <label>Categoria<select name="categoria" defaultValue={santo?.categoria || 'outros'}>
        <option value="jovem">Jovem</option><option value="padroeiro">Padroeiro</option><option value="outros">Outros</option>
      </select></label>
      <label>Dia da festa<input name="dia_festa" defaultValue={santo?.dia_festa || ''} /></label>
      <label>Ordem<input name="ordem" type="number" min="0" defaultValue={santo?.ordem || 0} /></label>
      <label className="admin-span-2">Descrição<textarea name="descricao" defaultValue={santo?.descricao || ''} /></label>
      <label className="admin-span-2">Imagem<input name="imagem" type="file" accept="image/png,image/jpeg,image/gif,image/webp" /></label>
      <label className="admin-check"><input name="ativo" type="checkbox" defaultChecked={santo?.ativo ?? true} /> Ativo</label>
      <div className="admin-form-actions"><button className="admin-button">Salvar santo</button></div>
    </form>
  )
}

export default async function SantosAdminPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const [params, santos] = await Promise.all([
    searchParams,
    prisma.santos.findMany({ orderBy: [{ categoria: 'asc' }, { ordem: 'asc' }, { nome: 'asc' }] }),
  ])

  return (
    <>
      <AdminHeader title="Santos" description="Atualize a seleção de santos exibida no site." />
      <AdminFeedback {...params} />
      <section className="admin-card"><h2>Novo santo</h2><SantoForm /></section>
      <section className="admin-card">
        <h2>Santos cadastrados</h2>
        {santos.length ? <div className="admin-list">
          {santos.map((santo) => <details className="admin-record" key={santo.id}>
            <summary><AdminImage src={santo.imagem_url} alt="" />{santo.nome} · {santo.categoria}</summary>
            <SantoForm santo={santo} />
            <form action={deleteSanto} className="admin-row-actions"><HiddenId id={santo.id} /><button className="admin-button is-danger">Excluir santo</button></form>
          </details>)}
        </div> : <EmptyState>Nenhum santo cadastrado.</EmptyState>}
      </section>
    </>
  )
}
