import Link from 'next/link'
import { requireAdmin } from '@/lib/admin-auth'

const LINKS = [
  ['/admin/dashboard', 'Dashboard', 'fa-chart-line'],
  ['/admin/noticias', 'Notícias', 'fa-newspaper'],
  ['/admin/horarios', 'Missas', 'fa-clock'],
  ['/admin/horarios-confissao', 'Confissões', 'fa-hands-praying'],
  ['/admin/galeria', 'Galeria', 'fa-images'],
  ['/admin/comunidades', 'Comunidades', 'fa-church'],
  ['/admin/santos', 'Santos', 'fa-cross'],
  ['/admin/videos', 'Vídeos', 'fa-video'],
  ['/admin/mensagens', 'Mensagens', 'fa-envelope'],
  ['/admin/conteudo-site', 'Conteúdo do site', 'fa-pen-to-square'],
  ['/admin/informacoes', 'Informações', 'fa-circle-info'],
  ['/admin/configuracoes', 'Configurações', 'fa-gear'],
  ['/admin/imagens-site', 'Imagens', 'fa-cloud-arrow-up'],
  ['/admin/usuarios', 'Usuários', 'fa-user-shield'],
  ['/admin/ajuda', 'Ajuda', 'fa-circle-question'],
] as const

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user } = await requireAdmin()

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/admin/dashboard" className="admin-brand">
          <i className="fas fa-church" />
          <span>São Sebastião</span>
        </Link>
        <nav aria-label="Navegação administrativa">
          {LINKS.map(([href, label, icon]) => (
            <Link href={href} key={href}>
              <i className={`fas ${icon}`} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <span>{user?.primaryEmailAddress?.emailAddress || 'Administrador'}</span>
          <Link href="/">Ver site</Link>
        </div>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  )
}
