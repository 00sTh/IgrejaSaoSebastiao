import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export async function requireAdmin() {
  const { userId, redirectToSignIn } = await auth()

  if (!userId) return redirectToSignIn({ returnBackUrl: '/admin/dashboard' })

  const user = await currentUser()
  if (user?.publicMetadata.role !== 'admin') redirect('/acesso-negado')

  return { userId, user }
}
