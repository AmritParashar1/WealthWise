import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useFinance } from '../context/FinanceContext'

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { signIn, signUp, loginAsDemo } = useAuth()
  const { initDemo, initFresh } = useFinance()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    if (isLogin) {
      const { error } = signIn(email, password)
      if (error) { setError(error.message); return }
      initDemo()
    } else {
      if (!username) { setError('Username is required'); return }
      const { error } = signUp(email, password, username)
      if (error) { setError(error.message); return }
      initFresh()
    }
    navigate('/dashboard')
  }

  function handleDemo() {
    loginAsDemo()
    initDemo()
    navigate('/dashboard')
  }

  return (
    <div className="auth-page" style={{
      minHeight: '100vh', width: '100%',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 'var(--space-xl)',
    }}>
      <div className="auth-card card" style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{
            width: 48, height: 48, borderRadius: 'var(--radius-md)',
            background: 'var(--gradient-primary)', margin: '0 auto 16px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: '1.25rem', color: 'var(--text-inverse)',
            fontFamily: 'var(--font-heading)',
          }}>W</div>
        </div>
        <h1 style={{ fontSize: '1.5rem' }}>{isLogin ? 'Welcome back' : 'Create account'}</h1>
        <p className="auth-subtitle">
          {isLogin ? 'Sign in to continue your financial journey' : 'Start leveling up your finances'}
        </p>

        {/* Demo button */}
        <button className="btn btn--primary btn--full btn--lg" onClick={handleDemo} style={{ marginBottom: 16 }}>
          🚀 Continue with Demo
        </button>

        <div className="auth-divider">or</div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="input-group">
              <label>Username</label>
              <input className="input" type="text" placeholder="Your name" value={username} onChange={e => setUsername(e.target.value)} />
            </div>
          )}
          <div className="input-group">
            <label>Email</label>
            <input className="input" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input className="input" type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} />
          </div>

          {error && (
            <p style={{ color: 'var(--accent-danger)', fontSize: '0.8rem' }}>{error}</p>
          )}

          <button type="submit" className="btn btn--secondary btn--full">
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="auth-switch">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={() => { setIsLogin(!isLogin); setError('') }}>
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </div>
      </div>
    </div>
  )
}
