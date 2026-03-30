import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { AppClient } from '@/components/AppClient'

export default async function HomePage() {
  const session = await getServerSession(authOptions)

  if (!session?.user) redirect('/login')

  return <AppClient user={session.user} />
}
