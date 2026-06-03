import { AdminHeader } from '@/components/admin/AdminUi'

export default function AjudaAdminPage() {
  return (
    <>
      <AdminHeader title="Ajuda" description="Referência rápida do painel administrativo." />
      <section className="admin-card">
        <h2>Publicação</h2>
        <p>Use os módulos no menu lateral para cadastrar ou editar conteúdo. Itens inativos deixam de aparecer nas páginas públicas.</p>
      </section>
      <section className="admin-card">
        <h2>Imagens</h2>
        <p>Os uploads aceitam PNG, JPG, GIF e WEBP. Para imagens avulsas, envie o arquivo em “Imagens” e use a URL retornada.</p>
      </section>
      <section className="admin-card">
        <h2>Backup</h2>
        <p>O backup do banco de dados deve ser feito pelo painel do Neon.</p>
      </section>
    </>
  )
}
