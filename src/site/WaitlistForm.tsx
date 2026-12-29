import { useState, type FormEvent } from 'react'
import { apiFetch } from '../lib/apiClient'

type State = 'idle' | 'sending' | 'joined' | 'error'

/** Advanta HR waitlist. Sign-ups go to our inbox through the same endpoint as the contact form. */
export default function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<State>('idle')

  const join = async (e: FormEvent) => {
    e.preventDefault()
    setState('sending')
    try {
      await apiFetch('/contact', {
        method: 'POST',
        body: JSON.stringify({
          name: email.trim(),
          email: email.trim(),
          type: 'Advanta HR waitlist',
          message: 'Joined the Advanta HR waitlist on ardorio.co.',
        }),
      })
      setState('joined')
    } catch {
      setState('error')
    }
  }

  if (state === 'joined') {
    return (
      <p role="status" className="waitlist-done">
        You’re on the waitlist. We’ll email you before launch.
      </p>
    )
  }

  return (
    <form onSubmit={join} className="waitlist">
      <div className="waitlist-field">
        <label htmlFor="waitlist-email">Work email</label>
        <input
          id="waitlist-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <button type="submit" className="button button-solid" disabled={state === 'sending'}>
        {state === 'sending' ? 'Joining' : 'Join the waitlist'}
      </button>
      {state === 'error' && (
        <p role="alert" className="waitlist-error">
          That didn’t send. Email <a href="mailto:hello@ardorio.co">hello@ardorio.co</a> and we’ll
          add you.
        </p>
      )}
    </form>
  )
}
