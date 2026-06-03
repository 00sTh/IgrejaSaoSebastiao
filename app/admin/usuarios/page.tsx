import { clerkClient } from '@clerk/nextjs/server'
import { setAdminRole } from '@/app/admin/actions'
import {
  AdminFeedback,
  AdminHeader,
  AdminSearchParams,
  EmptyState,
} from '@/components/admin/AdminUi'

export default async function UsuariosAdminPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const params = await searchParams
  let admins: Awaited<ReturnType<Awaited<ReturnType<typeof clerkClient>>['users']['getUserList']>>['data'] = []
  let loadError = ''

  try {
    const client = await clerkClient()
    const users = await client.users.getUserList({ limit: 100 })
    admins = users.data.filter((user) => user.publicMetadata.role === 'admin')
  } catch {
    loadError = 'Não foi possível consultar os usuários no Clerk.'
  }

  return (
    <>
      <AdminHeader title="Usuários administradores" description="Conceda ou remova acesso ao painel pelo e-mail da conta Clerk." />
      <AdminFeedback {...params} erro={params.erro || loadError} />
      <section className="admin-card">
        <h2>Alterar permissão</h2>
        <form action={setAdminRole} className="admin-inline">
          <input name="email" type="email" placeholder="usuario@exemplo.com" required />
          <select name="acao"><option value="adicionar">Adicionar admin</option><option value="remover">Remover admin</option></select>
          <button className="admin-button">Aplicar</button>
        </form>
      </section>
      <section className="admin-card">
        <h2>Administradores atuais</h2>
        {admins.length ? <ul className="admin-simple-list">{admins.map((admin) => <li key={admin.id}>
          {admin.firstName} {admin.lastName} · {admin.emailAddresses[0]?.emailAddress || admin.id}
        </li>)}</ul> : <EmptyState>Nenhum administrador retornado pelo Clerk.</EmptyState>}
      </section>
    </>
  )
}
