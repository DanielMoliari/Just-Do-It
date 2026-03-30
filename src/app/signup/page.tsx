'use client'

import { useState, FormEvent } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { DiceIcon, EyeIcon, EyeOffIcon } from '@/components/Icons'

export default function SignupPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    })

    if (!res.ok) {
      const data = await res.json()
      setError(data.error || 'Erro ao criar conta.')
      setLoading(false)
      return
    }

    // Auto-login after signup
    await signIn('credentials', {
      email: email.trim().toLowerCase(),
      password,
      redirect: false,
    })

    router.push('/')
    router.refresh()
  }

  return (
    <div style={{
      minHeight: '100dvh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px 16px',
      background: 'radial-gradient(ellipse at 50% 0%, rgba(124,58,237,.1) 0%, transparent 60%), var(--bg)',
    }}>
      <div style={{
        width: '100%', maxWidth: 400,
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 20,
        padding: '32px 28px',
        boxShadow: '0 24px 48px rgba(0,0,0,.4)',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 52, height: 52,
            background: 'linear-gradient(135deg,#7C3AED,#6D28D9)',
            borderRadius: 16,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
            boxShadow: '0 8px 20px rgba(124,58,237,.35)',
          }}>
            <DiceIcon size={26} color="#fff" />
          </div>
          <h1 style={{ fontFamily: 'var(--font-space)', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>
            Criar conta
          </h1>
          <p style={{ fontSize: 14, color: 'var(--t3)' }}>Seu pote de tarefas te espera</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--t2)' }}>Nome</label>
            <input
              type="text"
              className="auth-inp"
              placeholder="Seu nome"
              autoComplete="name"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--t2)' }}>E-mail</label>
            <input
              type="email"
              className="auth-inp"
              placeholder="seu@email.com"
              autoComplete="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--t2)' }}>Senha</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPass ? 'text' : 'password'}
                className="auth-inp"
                placeholder="Mínimo 8 caracteres"
                autoComplete="new-password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                style={{ paddingRight: 44 }}
              />
              <button
                type="button"
                onClick={() => setShowPass(p => !p)}
                style={{
                  position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--t3)', display: 'flex', alignItems: 'center', padding: 4,
                }}
                aria-label={showPass ? 'Ocultar senha' : 'Mostrar senha'}
              >
                {showPass ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
              </button>
            </div>
            <span style={{ fontSize: 12, color: 'var(--t3)' }}>Use 8+ caracteres com letras e números</span>
          </div>

          {error && (
            <p style={{ fontSize: 13, color: '#F87171', background: 'rgba(239,68,68,.08)', border: '1px solid rgba(239,68,68,.2)', borderRadius: 8, padding: '10px 12px' }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: 4,
              padding: '13px 24px',
              background: loading ? '#4C1D95' : 'var(--violet)',
              color: '#fff', border: 'none', borderRadius: 12,
              fontSize: 15, fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background .15s',
            }}
          >
            {loading ? 'Criando conta...' : 'Criar conta'}
          </button>

          <p style={{ textAlign: 'center', fontSize: 14, color: 'var(--t3)' }}>
            Já tem conta?{' '}
            <Link href="/login" style={{ color: 'var(--violet-l)', fontWeight: 500, textDecoration: 'none' }}>
              Entrar
            </Link>
          </p>
        </form>
      </div>

      <style>{`
        .auth-inp {
          width: 100%;
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 12px 16px;
          color: var(--t1);
          font-size: 15px;
          outline: none;
          transition: border-color .15s, box-shadow .15s;
        }
        .auth-inp::placeholder { color: var(--t3); }
        .auth-inp:focus {
          border-color: var(--violet);
          box-shadow: 0 0 0 3px rgba(124,58,237,.15);
        }
      `}</style>
    </div>
  )
}
