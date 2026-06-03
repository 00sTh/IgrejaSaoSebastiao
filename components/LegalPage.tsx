import Link from 'next/link'
import PublicPageHero from './PublicPageHero'

export type LegalSection = {
  icon: string
  title: string
  paragraphs?: React.ReactNode[]
  items?: React.ReactNode[]
}

export default function LegalPage({
  icon,
  title,
  description,
  sections,
  relatedHref,
  relatedLabel,
}: {
  icon: string
  title: string
  description: string
  sections: LegalSection[]
  relatedHref: string
  relatedLabel: string
}) {
  return (
    <main>
      <PublicPageHero icon={icon} title={title} description={description} />
      <section className="public-section">
        <div className="container">
          <article className="legal-content">
            {sections.map((section) => (
              <section key={section.title}>
                <h2><i className={section.icon} /> {section.title}</h2>
                {section.paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                {section.items && <ul>{section.items.map((item, index) => <li key={index}>{item}</li>)}</ul>}
              </section>
            ))}
            <p className="legal-meta"><strong>Identificação:</strong> Paróquia São Sebastião de Ponte Nova - CNPJ: 19.714.054/0001-47<br /><strong>Última atualização:</strong> 2025</p>
          </article>
          <div className="section-cta">
            <Link href={relatedHref} className="btn btn-outline">{relatedLabel}</Link>{' '}
            <Link href="/" className="btn btn-primary"><i className="fas fa-arrow-left" /> Voltar para o início</Link>
          </div>
        </div>
      </section>
    </main>
  )
}
