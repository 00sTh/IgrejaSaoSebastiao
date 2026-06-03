import { addConfissao, deleteConfissao, toggleConfissao } from '@/app/admin/actions'
import {
  AdminFeedback,
  AdminHeader,
  AdminSearchParams,
  EmptyState,
  HiddenId,
  WEEKDAYS,
} from '@/components/admin/AdminUi'
import { prisma } from '@/lib/db'

export default async function ConfissoesAdminPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const [params, horarios] = await Promise.all([
    searchParams,
    prisma.horarios_confissao.findMany({ orderBy: [{ dia_semana: 'asc' }, { horario: 'asc' }] }),
  ])

  return (
    <>
      <AdminHeader title="Horários de confissão" description="Adicione horários regulares de atendimento." />
      <AdminFeedback {...params} />
      <section className="admin-card">
        <h2>Novo horário</h2>
        <form action={addConfissao} className="admin-inline">
          <select name="dia_semana">{WEEKDAYS.map((day) => <option key={day}>{day}</option>)}</select>
          <input name="horario" placeholder="14:00" pattern="\d{2}:\d{2}" required />
          <button className="admin-button">Adicionar</button>
        </form>
      </section>
      <section className="admin-card">
        <h2>Horários cadastrados</h2>
        {horarios.length ? <div className="admin-list">
          {horarios.map((horario) => <article className="admin-record" key={horario.id}>
            <strong>{horario.dia_semana} · {horario.horario}</strong>
            <span> · {horario.ativo ? 'Ativo' : 'Inativo'}</span>
            <div className="admin-row-actions">
              <form action={toggleConfissao}><HiddenId id={horario.id} /><button className="admin-button is-secondary">Alternar status</button></form>
              <form action={deleteConfissao}><HiddenId id={horario.id} /><button className="admin-button is-danger">Excluir</button></form>
            </div>
          </article>)}
        </div> : <EmptyState>Nenhum horário cadastrado.</EmptyState>}
      </section>
    </>
  )
}
