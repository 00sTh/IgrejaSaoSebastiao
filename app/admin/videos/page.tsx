import { deleteVideo, saveVideo, toggleVideo } from '@/app/admin/actions'
import {
  AdminFeedback,
  AdminHeader,
  AdminSearchParams,
  EmptyState,
  HiddenId,
} from '@/components/admin/AdminUi'
import { prisma } from '@/lib/db'

type Video = Awaited<ReturnType<typeof prisma.videos.findFirst>>

function VideoForm({ video }: { video?: Video }) {
  return (
    <form action={saveVideo} className="admin-form">
      {video ? <HiddenId id={video.id} /> : null}
      <label>Título<input name="titulo" defaultValue={video?.titulo} required /></label>
      <label>Ordem<input name="ordem" type="number" min="0" defaultValue={video?.ordem || 0} /></label>
      <label className="admin-span-2">URL do YouTube<input name="url_youtube" type="url" defaultValue={video?.url_youtube} required /></label>
      <label className="admin-span-2">Descrição<textarea name="descricao" defaultValue={video?.descricao || ''} /></label>
      <div className="admin-form-actions"><button className="admin-button">Salvar vídeo</button></div>
    </form>
  )
}

export default async function VideosAdminPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const [params, videos] = await Promise.all([
    searchParams,
    prisma.videos.findMany({ orderBy: [{ ordem: 'asc' }, { data_criacao: 'desc' }] }),
  ])

  return (
    <>
      <AdminHeader title="Vídeos" description="Gerencie os vídeos incorporados do YouTube." />
      <AdminFeedback {...params} />
      <section className="admin-card"><h2>Novo vídeo</h2><VideoForm /></section>
      <section className="admin-card">
        <h2>Vídeos cadastrados</h2>
        {videos.length ? <div className="admin-list">
          {videos.map((video) => <details className="admin-record" key={video.id}>
            <summary>{video.titulo} · {video.ativo ? 'Ativo' : 'Inativo'}</summary>
            <VideoForm video={video} />
            <div className="admin-row-actions">
              <form action={toggleVideo}><HiddenId id={video.id} /><button className="admin-button is-secondary">Alternar status</button></form>
              <form action={deleteVideo}><HiddenId id={video.id} /><button className="admin-button is-danger">Excluir vídeo</button></form>
            </div>
          </details>)}
        </div> : <EmptyState>Nenhum vídeo cadastrado.</EmptyState>}
      </section>
    </>
  )
}
