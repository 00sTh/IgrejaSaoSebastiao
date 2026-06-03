'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const NAV_LINKS = [
  { href: '/#hero', label: 'Início' },
  { href: '/horarios', label: 'Horários' },
  { href: '/noticias', label: 'Notícias' },
  { href: '/comunidades', label: 'Comunidades' },
  { href: '/santos', label: 'Santos' },
  { href: '/videos', label: 'Vídeos' },
  { href: '/#contato', label: 'Contato' },
]

export default function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [sticky, setSticky] = useState(false)

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 0)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    setDropdownOpen(false)
  }

  return (
    <header className={`main-header${sticky ? ' sticky' : ''}`} id="mainHeader">
      <div className="container">
        <div className="logo">
          <Link href="/" onClick={closeMenu}>
            <img src="/img/logo.png" alt="Paróquia São Sebastião" />
          </Link>
        </div>
        <nav className="main-nav">
          <button
            className="nav-toggle"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`} />
          </button>
          <ul className={`nav-list${menuOpen ? ' active' : ''}`} id="navList">
            <li>
              <Link href="/#hero" onClick={closeMenu}>
                Início
              </Link>
            </li>
            <li className={`has-dropdown${dropdownOpen ? ' open' : ''}`}>
              <Link
                href="/#a-paroquia"
                onClick={(e) => {
                  if (window.innerWidth <= 992) {
                    e.preventDefault()
                    setDropdownOpen((o) => !o)
                  }
                }}
              >
                A Paróquia <i className="fas fa-chevron-down nav-arrow" />
              </Link>
              <ul className="dropdown-menu">
                <li>
                  <Link href="/#historia" onClick={closeMenu}>
                    História
                  </Link>
                </li>
                <li>
                  <Link href="/galeria" onClick={closeMenu}>
                    Galeria
                  </Link>
                </li>
                <li>
                  <Link href="/#localizacao" onClick={closeMenu}>
                    Localização
                  </Link>
                </li>
              </ul>
            </li>
            {NAV_LINKS.slice(1).map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={closeMenu}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
