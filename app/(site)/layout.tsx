import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'
import { getSiteFooterText } from '@/lib/queries'

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const rodapeTexto = await getSiteFooterText()
  return (
    <>
      <a href="#main-content" className="skip-to-main">
        Pular para o conteúdo principal
      </a>
      <SiteNav />
      {children}
      <SiteFooter rodapeTexto={rodapeTexto} />
    </>
  )
}

export const dynamic = 'force-dynamic'
