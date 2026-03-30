'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { signOut } from 'next-auth/react'
import { DiceIcon } from './Icons'
import { StatsRow } from './StatsRow'
import { DiceButton, DiceHandle } from './DiceButton'
import { DrawnCard } from './DrawnCard'
import { AddTaskInput } from './AddTaskInput'
import { TaskList } from './TaskList'
import { SettingsModal } from './SettingsModal'
import { Toast } from './Toast'

interface Task { id: string; text: string }
interface Stats { inPot: number; completed: number; progress: number }
interface User { id: string; name?: string | null; email?: string | null }

export function AppClient({ user }: { user: User }) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [stats, setStats] = useState<Stats>({ inPot: 0, completed: 0, progress: 0 })
  const [drawnTask, setDrawnTask] = useState<Task | null>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [toast, setToast] = useState<{ msg: string; key: number } | null>(null)
  const [loading, setLoading] = useState(true)
  const diceRef = useRef<DiceHandle>(null)

  // ── Load all data ─────────────────────────────────────────────
  const loadData = useCallback(async () => {
    const [tr, sr] = await Promise.all([
      fetch('/api/tasks'),
      fetch('/api/stats'),
    ])
    const [taskData, statsData] = await Promise.all([tr.json(), sr.json()])
    setTasks(taskData)
    setStats(statsData)
    setLoading(false)
  }, [])

  useEffect(() => { loadData() }, [loadData])

  // ── Toast helper ──────────────────────────────────────────────
  const showToast = (msg: string) => setToast({ msg, key: Date.now() })

  // ── Refresh stats ─────────────────────────────────────────────
  const refreshStats = async () => {
    const res = await fetch('/api/stats')
    setStats(await res.json())
  }

  // ── Draw ──────────────────────────────────────────────────────
  const handleDraw = async () => {
    if (isDrawing || stats.inPot === 0) return
    setIsDrawing(true)

    // Fetch and roll animation run in parallel
    const fetchPromise = fetch('/api/tasks/draw')
    await diceRef.current?.roll()

    try {
      const res = await fetchPromise
      if (!res.ok) throw new Error()
      setDrawnTask(await res.json())
    } catch {
      showToast('Erro ao sortear. Tente novamente.')
    } finally {
      setIsDrawing(false)
    }
  }

  // ── Mark done ─────────────────────────────────────────────────
  const handleDone = async () => {
    if (!drawnTask) return
    try {
      const res = await fetch(`/api/tasks/${drawnTask.id}/complete`, { method: 'POST' })
      if (!res.ok) throw new Error()
      setTasks(prev => prev.filter(t => t.id !== drawnTask.id))
      setDrawnTask(null)
      await refreshStats()
      showToast('Feita! Mais uma concluída.')
    } catch {
      showToast('Erro ao concluir tarefa.')
    }
  }

  // ── Add task ──────────────────────────────────────────────────
  const handleAdd = async (text: string) => {
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    })
    if (!res.ok) { showToast('Erro ao adicionar tarefa.'); return }
    const task = await res.json()
    setTasks(prev => [...prev, task])
    setStats(prev => {
      const newInPot = prev.inPot + 1
      const total = newInPot + prev.completed
      return {
        ...prev,
        inPot: newInPot,
        progress: total > 0 ? Math.round((prev.completed / total) * 100) : 0,
      }
    })
  }

  // ── Remove task ───────────────────────────────────────────────
  const handleRemove = async (id: string) => {
    if (drawnTask?.id === id) setDrawnTask(null)
    setTasks(prev => prev.filter(t => t.id !== id))
    try {
      await fetch(`/api/tasks/${id}`, { method: 'DELETE' })
      await refreshStats()
    } catch {
      loadData() // rollback on error
    }
  }

  // ── Change password ───────────────────────────────────────────
  const handleChangePassword = async (current: string, next: string): Promise<boolean> => {
    const res = await fetch('/api/user/password', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ currentPassword: current, newPassword: next }),
    })
    if (res.ok) { showToast('Senha alterada com sucesso.'); return true }
    const data = await res.json()
    showToast(data.error || 'Erro ao alterar senha.')
    return false
  }

  // ── Loading state ─────────────────────────────────────────────
  if (loading) {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        minHeight: '100dvh', background: 'var(--bg)',
      }}>
        <div style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
        }}>
          <div style={{
            width: 48, height: 48,
            background: 'linear-gradient(135deg,#7C3AED,#6D28D9)',
            borderRadius: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(124,58,237,.35)',
            animation: 'pulse 1.5s ease-in-out infinite',
          }}>
            <DiceIcon size={24} color="#fff" />
          </div>
          <p style={{ color: 'var(--t3)', fontSize: 14 }}>Carregando...</p>
        </div>
        <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.6} }`}</style>
      </div>
    )
  }

  const initials = (user.name?.[0] ?? user.email?.[0] ?? 'U').toUpperCase()

  return (
    <div style={{ minHeight: '100dvh', background: 'var(--bg)' }}>

      {/* ── Header ── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'var(--bg)', borderBottom: '1px solid var(--border)',
        padding: '14px 16px 12px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32,
            background: 'linear-gradient(135deg,#7C3AED,#6D28D9)',
            borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(124,58,237,.3)',
          }}>
            <DiceIcon size={16} color="#fff" />
          </div>
          <span style={{
            fontFamily: 'var(--font-space)', fontSize: 17,
            fontWeight: 700, letterSpacing: '-.01em',
          }}>
            Just Do It
          </span>
        </div>

        <div
          onClick={() => setShowSettings(true)}
          role="button"
          tabIndex={0}
          aria-label="Configurações"
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setShowSettings(true) }}
          style={{
            width: 34, height: 34, borderRadius: '50%',
            background: 'linear-gradient(135deg,#7C3AED,#9F67FA)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 700, cursor: 'pointer',
            transition: 'opacity .15s, box-shadow .15s',
            boxShadow: '0 0 0 2px transparent',
          }}
          title={user.name ?? user.email ?? ''}
          onMouseOver={e => { e.currentTarget.style.boxShadow = '0 0 0 2px rgba(167,139,250,.5)' }}
          onMouseOut={e => { e.currentTarget.style.boxShadow = '0 0 0 2px transparent' }}
        >
          {initials}
        </div>
      </header>

      {/* ── Main ── */}
      <main style={{
        padding: 16,
        maxWidth: 480,
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        paddingBottom: 40,
      }}>
        {/* Stats */}
        <StatsRow stats={stats} />

        {/* Dice */}
        <DiceButton
          ref={diceRef}
          count={stats.inPot}
          onClick={handleDraw}
          disabled={isDrawing || stats.inPot === 0}
          hasDrawn={!!drawnTask}
        />

        {/* Drawn task */}
        {drawnTask && (
          <DrawnCard
            task={drawnTask}
            onDone={handleDone}
          />
        )}

        {/* Add task */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <span style={{
            fontSize: 13, fontWeight: 600, color: 'var(--t2)',
            letterSpacing: '.04em', textTransform: 'uppercase',
          }}>
            Suas tarefas
          </span>
          <AddTaskInput onAdd={handleAdd} />
        </div>

        {/* Task list */}
        <TaskList
          tasks={tasks}
          drawnTaskId={drawnTask?.id}
          onRemove={handleRemove}
        />
      </main>

      {/* ── Settings modal ── */}
      {showSettings && (
        <SettingsModal
          user={user}
          onClose={() => setShowSettings(false)}
          onChangePassword={handleChangePassword}
          onSignOut={() => signOut({ callbackUrl: '/login' })}
        />
      )}

      {/* ── Toast ── */}
      {toast && <Toast key={toast.key} message={toast.msg} />}
    </div>
  )
}
