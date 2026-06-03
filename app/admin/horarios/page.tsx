import { deleteHorario, saveHorario } from '@/app/admin/actions'
import {
  AdminFeedback,
  AdminHeader,
  AdminSearchParams,
  EmptyState,
  HiddenId,
  WEEKDAYS,
} from '@/components/admin/AdminUi'
import { prisma } from '@/lib/db'

type Horario = Awaited<ReturnType<typeof prisma.horarios_missas.findFirst>>

function HorarioForm({ horario }: { horario?: Horario }) {
  return (
    <form action={saveHorario} className="admin-form">
      {horario ? <HiddenId id={horario.id} /> : null}
      <label>Dia<select name="dia_semana" defaultValue={horario?.dia_semana || 'Domingo'}>
        {WEEKDAYS.map((day) => <option key={day}>{day}</option>)}
      </select></label>
      <label>Horário<input name="horario" defaultValue={horario?.horario} placeholder="08:00" required /></label>
      <label>Tipo<input name="tipo" defaultValue={horario?.tipo || 'Missa'} /></label>
      <label>Nome opcional<input name="nome" defaultValue={horario?.nome || ''} /></label>
      <label className="admin-check"><input name="ativo" type="checkbox" defaultChecked={horario?.ativo ?? true} /> Ativo</label>
      <div className="admin-form-actions"><button className="admin-button">Salvar horário</button></div>
    </form>
  )
}

export default async function HorariosAdminPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const [params, horarios] = await Promise.all([
    searchParams,
    prisma.horarios_missas.findMany({ orderBy: { id: 'asc' } }),
  ])

  return (
    <>
      <AdminHeader title="Horários de missa" description="Gerencie a programação exibida no site." />
      <AdminFeedback {...params} />
      <section className="admin-card"><h2>Novo horário</h2><HorarioForm /></section>
      <section className="admin-card">
        <h2>Horários cadastrados</h2>
        {horarios.length ? <div className="admin-list">
          {horarios.map((horario) => <details className="admin-record" key={horario.id}>
            <summary>{horario.dia_semana} · {horario.horario} · {horario.tipo}</summary>
            <HorarioForm horario={horario} />
            <form action={deleteHorario} className="admin-row-actions">
              <HiddenId id={horario.id} /><button className="admin-button is-danger">Excluir horário</button>
            </form>
          </details>)}
        </div> : <EmptyState>Nenhum horário cadastrado.</EmptyState>}
      </section>
    </>
  )
}
