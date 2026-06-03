import { deleteGaleria, saveGaleria } from '@/app/admin/actions'
import {
  AdminFeedback,
  AdminHeader,
  AdminImage,
  AdminSearchParams,
  EmptyState,
  HiddenId,
} from '@/components/admin/AdminUi'
import { prisma } from '@/lib/db'

type Foto = Awaited<ReturnType<typeof prisma.galeria.findFirst>>

function FotoForm({ foto }: { foto?: Foto }) {
  return (
    <form action={saveGaleria} className="admin-form">
      {foto ? <HiddenId id={foto.id} /> : null}
      <label>Título<input name="titulo" defaultValue={foto?.titulo} required /></label>
      <label>Categoria<input name="categoria" defaultValue={foto?.categoria || ''} /></label>
      <label className="admin-span-2">Descrição<textarea name="descricao" defaultValue={foto?.descricao || ''} /></label>
      <label className="admin-span-2">Imagem<input name="imagem" type="file" accept="image/png,image/jpeg,image/gif,image/webp" required={!foto} /></label>
      <div className="admin-form-actions"><button className="admin-button">Salvar foto</button></div>
    </form>
  )
}

export default async function GaleriaAdminPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const [params, fotos] = await Promise.all([
    searchParams,
    prisma.galeria.findMany({ orderBy: { data_upload: 'desc' } }),
  ])

  return (
    <>
      <AdminHeader title="Galeria" description="Envie e organize fotos publicadas." />
      <AdminFeedback {...params} />
      <section className="admin-card"><h2>Nova foto</h2><FotoForm /></section>
      <section className="admin-card">
        <h2>Fotos cadastradas</h2>
        {fotos.length ? <div className="admin-list">
          {fotos.map((foto) => <details className="admin-record" key={foto.id}>
            <summary><AdminImage src={foto.imagem_url} alt="" />{foto.titulo}</summary>
            <FotoForm foto={foto} />
            <form action={deleteGaleria} className="admin-row-actions">
              <HiddenId id={foto.id} /><button className="admin-button is-danger">Excluir foto</button>
            </form>
          </details>)}
        </div> : <EmptyState>Nenhuma foto cadastrada.</EmptyState>}
      </section>
    </>
  )
}
