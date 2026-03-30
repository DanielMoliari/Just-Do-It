'use client'

import { useState, FormEvent } from 'react'
import { CloseIcon, LogOutIcon, EyeIcon, EyeOffIcon } from './Icons'

interface User { id: string; name?: string | null; email?: string | null }

interface Props {
  user: User
  onClose: () => void
  onChangePassword: (current: string, next: string) => Promise<boolean>
  onSignOut: () => void
}

export function SettingsModal({ user, onClose, onChangePassword, onSignOut }: Props) {
  const [currentPw, setCurrentPw] = useState('')
  const [newPw, setNewPw] = useState('')
  const [confirmPw, setConfirmPw] = useState('')
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [pwError, setPwError] = useState('')
  const [savingPw, setSavingPw] = useState(false)

  async function handleChangePassword(e: FormEvent) {
    e.preventDefault()
    setPwError('')
    if (newPw !== confirmPw) { setPwError('As senhas não conferem.'); return }
    if (newPw.length < 8) { setPwError('Nova senha deve ter ao menos 8 caracteres.'); return }
    setSavingPw(true)
    const ok = await onChangePassword(currentPw, newPw)
    setSavingPw(false)
    if (ok) { setCurrentPw(''); setNewPw(''); setConfirmPw('') }
    else setPwError('Verifique os campos acima.')
  }

  const initials = (user.name?.[0] ?? user.email?.[0] ?? 'U').toUpperCase()

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 200,
          background: 'rgba(0,0,0,.65)', backdropFilter: 'blur(6px)',
        }}
      />

      {/* Modal */}
      <div
        style={{
          position: 'fixed', inset: 0, zIndex: 201,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '16px',
        }}
      >
        <div style={{
          width: '100%', maxWidth: 480,
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 24,
          padding: '24px 24px 32px',
          maxHeight: '90dvh', overflowY: 'auto',
          boxShadow: '0 24px 64px rgba(0,0,0,.6)',
        }}>

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
            <h2 style={{ fontFamily: 'var(--font-space)', fontSize: 20, fontWeight: 700 }}>Configurações</h2>
            <button onClick={onClose} style={btnIconStyle} aria-label="Fechar">
              <CloseIcon size={16} />
            </button>
          </div>

          {/* Account pill */}
          <SectionTitle>Conta</SectionTitle>
          <div style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 14, padding: '14px 16px',
            display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24,
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'linear-gradient(135deg,#7C3AED,#9F67FA)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16, fontWeight: 700, flexShrink: 0,
            }}>
              {initials}
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{user.name || 'Usuário'}</div>
              <div style={{ fontSize: 13, color: 'var(--t3)' }}>{user.email}</div>
            </div>
          </div>

          {/* Change password */}
          <SectionTitle>Alterar senha</SectionTitle>
          <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
            <PwInput
              placeholder="Senha atual"
              value={currentPw}
              onChange={setCurrentPw}
              show={showCurrent}
              onToggle={() => setShowCurrent(v => !v)}
              autoComplete="current-password"
            />
            <PwInput
              placeholder="Nova senha"
              value={newPw}
              onChange={setNewPw}
              show={showNew}
              onToggle={() => setShowNew(v => !v)}
              autoComplete="new-password"
            />
            <PwInput
              placeholder="Confirmar nova senha"
              value={confirmPw}
              onChange={setConfirmPw}
              show={showNew}
              onToggle={() => setShowNew(v => !v)}
              autoComplete="new-password"
            />
            {pwError && (
              <p style={{ fontSize: 13, color: '#F87171', margin: 0 }}>{pwError}</p>
            )}
            <button
              type="submit"
              disabled={savingPw || !currentPw || !newPw || !confirmPw}
              style={{
                padding: '11px',
                background: savingPw || !currentPw || !newPw || !confirmPw ? '#4C1D95' : 'var(--violet)',
                color: '#fff', border: 'none', borderRadius: 12,
                fontSize: 14, fontWeight: 600,
                cursor: savingPw || !currentPw || !newPw || !confirmPw ? 'not-allowed' : 'pointer',
                transition: 'background .15s',
              }}
            >
              {savingPw ? 'Salvando...' : 'Salvar nova senha'}
            </button>
          </form>

          {/* Divider */}
          <div style={{ height: 1, background: 'var(--border)', margin: '4px 0 24px' }} />

          {/* Sign out */}
          <button
            onClick={onSignOut}
            style={{
              width: '100%', padding: 12,
              background: 'rgba(239,68,68,.08)', color: '#F87171',
              border: '1px solid rgba(239,68,68,.18)',
              borderRadius: 12, fontSize: 14, fontWeight: 500,
              cursor: 'pointer', transition: 'background .15s',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}
            onMouseOver={e => (e.currentTarget.style.background = 'rgba(239,68,68,.16)')}
            onMouseOut={e => (e.currentTarget.style.background = 'rgba(239,68,68,.08)')}
          >
            <LogOutIcon size={14} color="#F87171" />
            Sair da conta
          </button>
        </div>
      </div>
    </>
  )
}

/* ── Sub-components ── */

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontSize: 11, fontWeight: 600, letterSpacing: '.08em',
      textTransform: 'uppercase', color: 'var(--t3)', marginBottom: 12,
    }}>
      {children}
    </div>
  )
}

function PwInput({
  placeholder, value, onChange, show, onToggle, autoComplete,
}: {
  placeholder: string
  value: string
  onChange: (v: string) => void
  show: boolean
  onToggle: () => void
  autoComplete: string
}) {
  return (
    <div style={{ position: 'relative' }}>
      <input
        type={show ? 'text' : 'password'}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        autoComplete={autoComplete}
        style={{
          width: '100%',
          background: 'var(--card)', border: '1px solid var(--border)',
          borderRadius: 12, padding: '11px 42px 11px 14px',
          color: 'var(--t1)', fontSize: 14, outline: 'none',
          transition: 'border-color .15s, box-shadow .15s',
        }}
        onFocus={e => { e.target.style.borderColor = 'var(--violet)'; e.target.style.boxShadow = '0 0 0 3px rgba(124,58,237,.15)' }}
        onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }}
      />
      <button
        type="button"
        onClick={onToggle}
        tabIndex={-1}
        aria-label={show ? 'Ocultar' : 'Mostrar'}
        style={{
          position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--t3)', display: 'flex', alignItems: 'center', padding: 4,
        }}
      >
        {show ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
      </button>
    </div>
  )
}

const btnIconStyle: React.CSSProperties = {
  width: 36, height: 36, borderRadius: 10,
  border: '1px solid var(--border)', background: 'var(--surface)',
  color: 'var(--t2)', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  transition: 'all .15s',
}
