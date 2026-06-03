import { uploadStandaloneImage } from '@/app/admin/actions'
import { AdminFeedback, AdminHeader } from '@/components/admin/AdminUi'

export default async function ImagensSiteAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ sucesso?: string; erro?: string; url?: string }>
}) {
  const params = await searchParams
  return (
    <>
      <AdminHeader title="Upload de imagens" description="Envie uma imagem avulsa para o Cloudinary e use a URL retornada." />
      <AdminFeedback {...params} />
      <section className="admin-card">
        <form action={uploadStandaloneImage} className="admin-form">
          <label className="admin-span-2">Imagem<input name="imagem" type="file" accept="image/png,image/jpeg,image/gif,image/webp" required /></label>
          <div className="admin-form-actions"><button className="admin-button">Enviar imagem</button></div>
        </form>
        {params.url ? <p><strong>URL:</strong> <a href={params.url} target="_blank" rel="noreferrer">{params.url}</a></p> : null}
      </section>
    </>
  )
}
