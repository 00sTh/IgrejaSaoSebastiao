import Link from 'next/link'

export default function SiteFooter({ rodapeTexto }: { rodapeTexto?: string }) {
  return (
    <footer className="main-footer">
      <div className="container">
        <p>
          &copy; {new Date().getFullYear()}{' '}
          {rodapeTexto || 'Igreja São Sebastião. Todos os direitos reservados.'}
        </p>
        <p style={{ fontSize: '0.8rem', opacity: 0.65, marginTop: 4 }}>
          Paróquia São Sebastião em Ponte Nova — CNPJ: 19.714.054/0001-47
        </p>
        <ul className="footer-links">
          <li>
            <Link href="/politica-de-privacidade">Política de Privacidade</Link>
          </li>
          <li>
            <Link href="/termos-de-uso">Termos de Uso</Link>
          </li>
        </ul>
        <div style={{ marginTop: 12 }}>
          <a
            href="https://arqmariana.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              color: '#fff',
              background: 'rgba(255,255,255,0.15)',
              padding: '8px 18px',
              borderRadius: 6,
              textDecoration: 'none',
              fontSize: '0.95rem',
            }}
          >
            <i className="fas fa-church" /> Arquidiocese de Mariana
          </a>
        </div>
        <p style={{ fontSize: '0.75rem', opacity: 0.55, marginTop: 18 }}>
          Desenvolvido por José Matheus
        </p>
      </div>
    </footer>
  )
}
