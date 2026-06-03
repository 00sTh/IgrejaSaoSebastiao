import { saveContact, saveSettings } from '@/app/admin/actions'
import {
  AdminFeedback,
  AdminHeader,
  AdminSearchParams,
  EmptyState,
  HiddenId,
} from '@/components/admin/AdminUi'
import { prisma } from '@/lib/db'

const SETTINGS = [
  'site_nome',
  'site_descricao',
  'endereco_completo',
  'mapa_latitude',
  'mapa_longitude',
] as const

function label(field: string) {
  return field.replaceAll('_', ' ').replace(/^./, (letter) => letter.toUpperCase())
}

export default async function ConfiguracoesAdminPage({ searchParams }: { searchParams: AdminSearchParams }) {
  const [params, settings, contatos] = await Promise.all([
    searchParams,
    prisma.configuracoes.findMany(),
    prisma.contatos.findMany({ orderBy: { ordem: 'asc' } }),
  ])
  const values = new Map(settings.map((setting) => [setting.chave, setting.valor]))

  return (
    <>
      <AdminHeader title="Configurações" description="Atualize dados institucionais e contatos." />
      <AdminFeedback {...params} />
      <section className="admin-card">
        <h2>Dados gerais</h2>
        <form action={saveSettings} className="admin-form">
          {SETTINGS.map((setting) => <label key={setting}>{label(setting)}<input name={setting} defaultValue={values.get(setting) || ''} /></label>)}
          <div className="admin-form-actions"><button className="admin-button">Salvar configurações</button></div>
        </form>
      </section>
      <section className="admin-card">
        <h2>Contatos</h2>
        {contatos.length ? <div className="admin-list">
          {contatos.map((contato) => <form action={saveContact} className="admin-form admin-record" key={contato.id}>
            <HiddenId id={contato.id} />
            <label>Tipo<input name="tipo" defaultValue={contato.tipo} required /></label>
            <label>Valor<input name="valor" defaultValue={contato.valor} required /></label>
            <label>Ícone Font Awesome<input name="icone" defaultValue={contato.icone || ''} /></label>
            <div className="admin-form-actions"><button className="admin-button">Salvar contato</button></div>
          </form>)}
        </div> : <EmptyState>Nenhum contato cadastrado.</EmptyState>}
      </section>
    </>
  )
}
