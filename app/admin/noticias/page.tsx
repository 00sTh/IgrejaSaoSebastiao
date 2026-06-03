import {
  deleteNoticia,
  saveNoticia,
} from '@/app/admin/actions'
import {
  AdminFeedback,
  AdminHeader,
  AdminImage,
  AdminSearchParams,
  EmptyState,
  HiddenId,
} from '@/components/admin/AdminUi'
import { prisma } from '@/lib/db'

function NoticiaForm({ noticia }: { noticia?: Awaited<ReturnType<typeof prisma.noticias.findFirst>> }) {
  return (
    <form action={saveNoticia} className="admin-form">
      {noticia ? <HiddenId id={noticia.id} /> : null}
      <label>Título<input name="titulo" defaultValue={noticia?.titulo} required /></label>
      <label>Tipo<input name="tipo" defaultValue={noticia?.tipo || 'Notícia'} /></label>
      <label className="admin-span-2">Subtítulo<input name="subtitulo" defaultValue={noticia?.subtitulo || ''} /></label>
      <label className="admin-span-2">Conteúdo<textarea name="conteudo" defaultValue={noticia?.conteudo} required /></label>
      <label className="admin-span-2">Imagem<input name="imagem" type="file" accept="image/png,image/jpeg,image/gif,image/webp" /></label>
      <div className="admin-form-actions"><button className="admin-button">Salvar notícia</button></div>
    </form>
  )
}

export default async function NoticiasAdminPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const [params, noticias] = await Promise.all([
    searchParams,
    prisma.noticias.findMany({ orderBy: { data_criacao: 'desc' } }),
  ])

  return (
    <>
      <AdminHeader title="Notícias" description="Cadastre comunicados, avisos e eventos." />
      <AdminFeedback {...params} />
      <section className="admin-card">
        <h2>Nova notícia</h2>
        <NoticiaForm />
      </section>
      <section className="admin-card">
        <h2>Notícias cadastradas</h2>
        {noticias.length ? (
          <div className="admin-list">
            {noticias.map((noticia) => (
              <details className="admin-record" key={noticia.id}>
                <summary><AdminImage src={noticia.imagem_url} alt="" />{noticia.titulo}</summary>
                <NoticiaForm noticia={noticia} />
                <form action={deleteNoticia} className="admin-row-actions">
                  <HiddenId id={noticia.id} />
                  <button className="admin-button is-danger">Excluir notícia</button>
                </form>
              </details>
            ))}
          </div>
        ) : <EmptyState>Nenhuma notícia cadastrada.</EmptyState>}
      </section>
    </>
  )
}
