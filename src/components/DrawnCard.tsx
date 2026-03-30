'use client'

import { CheckIcon, StarIcon } from './Icons'

interface Task { id: string; text: string }

interface Props {
  task: Task
  onDone: () => void
}

export function DrawnCard({ task, onDone }: Props) {
  return (
    <div
      className="slide-up"
      style={{
        background: 'var(--surface)',
        border: '1px solid rgba(124,58,237,.4)',
        borderRadius: 20,
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 0 0 1px rgba(124,58,237,.1), 0 0 32px rgba(124,58,237,.1), 0 8px 24px rgba(0,0,0,.3)',
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: 'linear-gradient(90deg,transparent,#7C3AED,#A78BFA,#7C3AED,transparent)',
      }} />

      {/* Label */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
        <StarIcon size={14} color="#A78BFA" />
        <span style={{
          fontSize: 11, fontWeight: 600, color: '#A78BFA',
          letterSpacing: '.08em', textTransform: 'uppercase',
        }}>
          Sua tarefa agora
        </span>
      </div>

      {/* Task text */}
      <p style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.4, marginBottom: 20, color: 'var(--t1)' }}>
        &ldquo;{task.text}&rdquo;
      </p>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={onDone}
          style={{
            flex: 1, padding: '12px 20px',
            background: 'rgba(16,185,129,.12)', color: '#34D399',
            border: '1px solid rgba(16,185,129,.3)',
            borderRadius: 12, fontSize: 14, fontWeight: 600,
            cursor: 'pointer', transition: 'all .15s',
            display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center',
          }}
          onMouseOver={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(16,185,129,.22)'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(16,185,129,.5)' }}
          onMouseOut={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(16,185,129,.12)'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(16,185,129,.3)' }}
        >
          <CheckIcon size={14} color="#34D399" />
          Marcar como feita
        </button>
      </div>
    </div>
  )
}
