'use client'

import { useState, KeyboardEvent } from 'react'
import { PlusIcon } from './Icons'

export function AddTaskInput({ onAdd }: { onAdd: (text: string) => Promise<void> }) {
  const [value, setValue] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit() {
    const text = value.trim()
    if (!text || loading) return
    setLoading(true)
    await onAdd(text)
    setValue('')
    setLoading(false)
  }

  function handleKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') submit()
  }

  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <input
        type="text"
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKey}
        placeholder="Adicionar tarefa ao pote..."
        maxLength={200}
        style={{
          flex: 1,
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: 12,
          padding: '12px 14px',
          color: 'var(--t1)',
          fontSize: 14,
          outline: 'none',
          transition: 'border-color .15s, box-shadow .15s',
        }}
        onFocus={e => {
          e.target.style.borderColor = 'var(--violet)'
          e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,.15)'
        }}
        onBlur={e => {
          e.target.style.borderColor = 'var(--border)'
          e.target.style.boxShadow = 'none'
        }}
      />
      <button
        onClick={submit}
        disabled={!value.trim() || loading}
        aria-label="Adicionar tarefa"
        style={{
          padding: '12px 18px',
          background: !value.trim() || loading ? '#4C1D95' : 'var(--violet)',
          color: '#fff', border: 'none',
          borderRadius: 12, fontWeight: 600, fontSize: 14,
          cursor: !value.trim() || loading ? 'not-allowed' : 'pointer',
          transition: 'background .15s',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <PlusIcon size={18} color="#fff" />
      </button>
    </div>
  )
}
