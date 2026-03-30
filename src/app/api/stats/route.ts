import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const [inPot, completed] = await Promise.all([
    prisma.task.count({ where: { userId: session.user.id, completed: false } }),
    prisma.task.count({ where: { userId: session.user.id, completed: true } }),
  ])

  const total = inPot + completed
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0

  return NextResponse.json({ inPot, completed, progress })
}
