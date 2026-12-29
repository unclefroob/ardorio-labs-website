import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useClientAuth } from '../context/ClientAuthContext'
import Logo from '../components/Logo'

export default function ClientLogin() {
  const { login } = useClientAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/client-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const data = await res.json()
      if (!res.ok) { setError(data.error ?? 'Login failed'); return }
      login(data.token, data.assignedProjects)
      if (data.assignedProjects.length === 1) {
        navigate(`/${data.assignedProjects[0]}`)
      } else {
        navigate('/portal')
      }
    } catch {
      setError('Could not reach the server. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-cream-100 flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-2 mb-10">
          <Logo size={20} />
          <span className="font-mono text-sm font-medium text-ink">ardorio</span>
        </div>

        <h1 className="font-serif text-3xl text-ink mb-1">Client portal</h1>
        <p className="text-stone-600 mb-8">Sign in to view your project dashboard.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="label block mb-1.5">Username</label>
            <input
              id="username"
              type="text"
              autoCapitalize="none"
              required
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full bg-cream-200 border border-cream-300 rounded-xl px-4 py-2.5 text-base text-ink placeholder:text-stone-400 focus:outline-none focus:border-stone-800 transition-colors"
              placeholder="username"
              autoComplete="username"
            />
          </div>
          <div>
            <label htmlFor="password" className="label block mb-1.5">Password</label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-cream-200 border border-cream-300 rounded-xl px-4 py-2.5 text-base text-ink placeholder:text-stone-400 focus:outline-none focus:border-stone-800 transition-colors"
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>

          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

          <button type="submit" disabled={loading} className="btn-primary w-full justify-center disabled:opacity-50">
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </div>
    </main>
  )
}
