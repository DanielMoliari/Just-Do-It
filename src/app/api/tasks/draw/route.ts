import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const tasks = await prisma.task.findMany({
    where: { userId: session.user.id, completed: false },
    select: { id: true, text: true },
  })

  if (tasks.length === 0) {
    return NextResponse.json({ error: 'Nenhuma tarefa no pote.' }, { status: 404 })
  }

  const drawn = tasks[Math.floor(Math.random() * tasks.length)]
  return NextResponse.json(drawn)
}
