import {
  deleteMessage,
  markAllMessagesRead,
  markMessageRead,
  replyMessage,
} from '@/app/admin/actions'
import {
  AdminFeedback,
  AdminHeader,
  AdminSearchParams,
  EmptyState,
  HiddenId,
} from '@/components/admin/AdminUi'
import { formatDate } from '@/lib/content'
import { prisma } from '@/lib/db'

export default async function MensagensAdminPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const [params, mensagens] = await Promise.all([
    searchParams,
    prisma.mensagens_contato.findMany({ orderBy: { data_criacao: 'desc' } }),
  ])

  return (
    <>
      <AdminHeader title="Mensagens" description="Leia e responda os contatos recebidos pelo site." />
      <AdminFeedback {...params} />
      <section className="admin-card">
        <form action={markAllMessagesRead}><button className="admin-button is-secondary">Marcar todas como lidas</button></form>
      </section>
      <section className="admin-card">
        <h2>Mensagens recebidas</h2>
        {mensagens.length ? <div className="admin-list">
          {mensagens.map((mensagem) => <details className="admin-record" key={mensagem.id}>
            <summary>{mensagem.lida ? '' : 'Nova · '}{mensagem.nome} · {mensagem.email} · {formatDate(mensagem.data_criacao)}</summary>
            <p>{mensagem.mensagem}</p>
            {mensagem.resposta ? <p><strong>Resposta salva:</strong> {mensagem.resposta}</p> : null}
            <form action={replyMessage} className="admin-form">
              <HiddenId id={mensagem.id} />
              <label className="admin-span-2">Resposta<textarea name="resposta" defaultValue={mensagem.resposta || ''} required /></label>
              <div className="admin-form-actions"><button className="admin-button">Salvar e enviar resposta</button></div>
            </form>
            <div className="admin-row-actions">
              {!mensagem.lida ? <form action={markMessageRead}><HiddenId id={mensagem.id} /><button className="admin-button is-secondary">Marcar como lida</button></form> : null}
              <form action={deleteMessage}><HiddenId id={mensagem.id} /><button className="admin-button is-danger">Excluir mensagem</button></form>
            </div>
          </details>)}
        </div> : <EmptyState>Nenhuma mensagem recebida.</EmptyState>}
      </section>
    </>
  )
}
