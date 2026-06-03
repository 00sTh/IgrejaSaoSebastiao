import Link from 'next/link'

export const WEEKDAYS = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
]

export type AdminSearchParams = Promise<{ sucesso?: string; erro?: string }>

export function AdminFeedback({ sucesso, erro }: { sucesso?: string; erro?: string }) {
  if (!sucesso && !erro) return null
  return <p className={`admin-feedback ${erro ? 'is-error' : 'is-success'}`}>{erro || sucesso}</p>
}

export function AdminHeader({
  title,
  description,
  href,
  hrefLabel,
}: {
  title: string
  description?: string
  href?: string
  hrefLabel?: string
}) {
  return (
    <div className="admin-page-header">
      <div>
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
      </div>
      {href && hrefLabel ? <Link className="admin-button" href={href}>{hrefLabel}</Link> : null}
    </div>
  )
}

export function AdminImage({ src, alt }: { src?: string | null; alt: string }) {
  if (!src) return null
  return <img className="admin-thumb" src={src} alt={alt} />
}

export function HiddenId({ id }: { id: number }) {
  return <input type="hidden" name="_id" value={id} />
}

export function EmptyState({ children }: { children: React.ReactNode }) {
  return <p className="admin-empty">{children}</p>
}
