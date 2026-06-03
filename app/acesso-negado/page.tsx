import Link from 'next/link'

export default function AccessDeniedPage() {
  return (
    <main className="auth-message">
      <h1>Acesso negado</h1>
      <p>Sua conta não tem permissão de administrador.</p>
      <Link href="/">Voltar ao site</Link>
    </main>
  )
}
