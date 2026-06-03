import {
  addComunidadeHorario,
  deleteComunidade,
  deleteComunidadeHorario,
  saveComunidade,
} from '@/app/admin/actions'
import {
  AdminFeedback,
  AdminHeader,
  AdminImage,
  AdminSearchParams,
  EmptyState,
  HiddenId,
  WEEKDAYS,
} from '@/components/admin/AdminUi'
import { prisma } from '@/lib/db'

type Comunidade = Awaited<ReturnType<typeof prisma.comunidades.findFirst>>

function ComunidadeForm({ comunidade }: { comunidade?: Comunidade }) {
  return (
    <form action={saveComunidade} className="admin-form">
      {comunidade ? <HiddenId id={comunidade.id} /> : null}
      <label>Nome<input name="nome" defaultValue={comunidade?.nome} required /></label>
      <label>Bairro<input name="bairro" defaultValue={comunidade?.bairro} required /></label>
      <label>Endereço<input name="endereco" defaultValue={comunidade?.endereco || ''} /></label>
      <label>Ordem<input name="ordem" type="number" min="0" defaultValue={comunidade?.ordem || 0} /></label>
      <label className="admin-span-2">Descrição<textarea name="descricao" defaultValue={comunidade?.descricao || ''} /></label>
      <label className="admin-span-2">URL do mapa<input name="mapa_url" defaultValue={comunidade?.mapa_url || ''} /></label>
      <label className="admin-span-2">Conteúdo extra<textarea name="conteudo_extra" defaultValue={comunidade?.conteudo_extra || ''} /></label>
      <label className="admin-span-2">Imagem<input name="imagem" type="file" accept="image/png,image/jpeg,image/gif,image/webp" /></label>
      <label className="admin-check"><input name="ativo" type="checkbox" defaultChecked={comunidade?.ativo ?? true} /> Ativa</label>
      <div className="admin-form-actions"><button className="admin-button">Salvar comunidade</button></div>
    </form>
  )
}

export default async function ComunidadesAdminPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const [params, comunidades] = await Promise.all([
    searchParams,
    prisma.comunidades.findMany({
      include: { horarios: { orderBy: { id: 'asc' } } },
      orderBy: [{ ordem: 'asc' }, { nome: 'asc' }],
    }),
  ])

  return (
    <>
      <AdminHeader title="Comunidades" description="Gerencie capelas, endereços e horários locais." />
      <AdminFeedback {...params} />
      <section className="admin-card"><h2>Nova comunidade</h2><ComunidadeForm /></section>
      <section className="admin-card">
        <h2>Comunidades cadastradas</h2>
        {comunidades.length ? <div className="admin-list">
          {comunidades.map((comunidade) => <details className="admin-record" key={comunidade.id}>
            <summary><AdminImage src={comunidade.imagem_url} alt="" />{comunidade.nome} · {comunidade.bairro}</summary>
            <ComunidadeForm comunidade={comunidade} />
            <div className="admin-card">
              <h3>Horários da comunidade</h3>
              {comunidade.horarios.length ? <ul className="admin-simple-list">
                {comunidade.horarios.map((horario) => <li key={horario.id}>
                  {horario.dia_semana || horario.titulo || horario.tipo} · {horario.horario}{' '}
                  <form action={deleteComunidadeHorario} className="admin-inline">
                    <HiddenId id={horario.id} /><button className="admin-button is-danger">Excluir</button>
                  </form>
                </li>)}
              </ul> : <EmptyState>Nenhum horário local.</EmptyState>}
              <form action={addComunidadeHorario} className="admin-inline">
                <input type="hidden" name="comunidade_id" value={comunidade.id} />
                <select name="tipo"><option value="missa">Missa</option><option value="evento">Evento</option></select>
                <select name="dia_semana"><option value="">Dia opcional</option>{WEEKDAYS.map((day) => <option key={day}>{day}</option>)}</select>
                <input name="horario" placeholder="19:00" required />
                <input name="titulo" placeholder="Título opcional" />
                <button className="admin-button">Adicionar horário</button>
              </form>
            </div>
            <form action={deleteComunidade} className="admin-row-actions">
              <HiddenId id={comunidade.id} /><button className="admin-button is-danger">Excluir comunidade</button>
            </form>
          </details>)}
        </div> : <EmptyState>Nenhuma comunidade cadastrada.</EmptyState>}
      </section>
    </>
  )
}
