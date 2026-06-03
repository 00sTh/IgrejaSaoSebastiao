export default function PublicPageHero({
  icon,
  title,
  description,
  badge,
}: {
  icon: string
  title: string
  description: string
  badge?: string
}) {
  return (
    <section className="public-page-hero" id="main-content">
      <div className="container">
        <i className={`${icon} hero-icon`} />
        <h1>{title}</h1>
        <p>{description}</p>
        {badge && <span className="hero-badge">{badge}</span>}
      </div>
    </section>
  )
}
