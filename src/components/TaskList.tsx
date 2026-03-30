'use client'

import { XIcon } from './Icons'

interface Task { id: string; text: string }

interface Props {
  tasks: Task[]
  drawnTaskId?: string
  onRemove: (id: string) => Promise<void>
}

export function TaskList({ tasks, drawnTaskId, onRemove }: Props) {
  if (tasks.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '28px 0', color: 'var(--t3)', fontSize: 14 }}>
        Nenhuma tarefa adicionada ainda.
      </div>
    )
  }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 8,
      maxHeight: 282, overflowY: 'auto', paddingRight: 4,
    }}>
      {tasks.map(task => {
        const isDrawn = task.id === drawnTaskId
        return (
          <div
            key={task.id}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              background: isDrawn ? 'rgba(124,58,237,.06)' : 'var(--surface)',
              border: `1px solid ${isDrawn ? 'rgba(124,58,237,.35)' : 'var(--border)'}`,
              borderRadius: 12, padding: '14px 16px', gap: 12,
              transition: 'all .15s',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 }}>
              {isDrawn && (
                <div style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: 'var(--violet)', flexShrink: 0,
                }} />
              )}
              <span style={{
                fontSize: 14,
                color: isDrawn ? '#C4B5FD' : 'var(--t1)',
                lineHeight: 1.4,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>
                {task.text}
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
              {isDrawn && (
                <span style={{
                  fontSize: 10, color: 'var(--violet)', fontWeight: 600,
                  padding: '3px 8px', background: 'rgba(124,58,237,.12)',
                  borderRadius: 6, whiteSpace: 'nowrap',
                }}>
                  sorteada
                </span>
              )}
              <button
                onClick={() => onRemove(task.id)}
                aria-label={`Remover: ${task.text}`}
                style={{
                  width: 28, height: 28, borderRadius: 8,
                  border: '1px solid transparent', background: 'transparent',
                  color: 'var(--t3)', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all .15s', flexShrink: 0,
                }}
                onMouseOver={e => {
                  const b = e.currentTarget
                  b.style.background = 'rgba(239,68,68,.1)'
                  b.style.borderColor = 'rgba(239,68,68,.2)'
                  b.style.color = '#F87171'
                }}
                onMouseOut={e => {
                  const b = e.currentTarget
                  b.style.background = 'transparent'
                  b.style.borderColor = 'transparent'
                  b.style.color = 'var(--t3)'
                }}
              >
                <XIcon size={11} />
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
