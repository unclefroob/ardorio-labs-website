import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { apiFetch } from '../lib/apiClient'

type FormState = 'idle' | 'sending' | 'success' | 'error'

interface FormData {
  name: string
  email: string
  company: string
  phone: string
  message: string
  type: string
}

const enquiryTypes = [
  { value: 'Book a call', label: 'Book a call' },
  { value: 'Custom software', label: 'Custom software' },
  { value: 'AI training', label: 'AI training' },
  { value: 'App idea', label: 'An app idea' },
  { value: 'Rosterio, PathIQ or Advanta HR', label: 'Rosterio, PathIQ or Advanta HR' },
  { value: 'other', label: 'Something else' },
]

// Fields we need, in the order they appear, with what to say when one is missing.
const required = [
  ['name', 'Please tell us your name.'],
  ['email', 'Please add your email so we can reply.'],
  ['message', 'Please tell us a little about it. A couple of lines is plenty.'],
] as const

interface FieldProps {
  name: keyof FormData
  label: string
  optional?: boolean
  error?: string
  /** Gets the props every control needs, so label, error and styling stay in step. */
  children: (control: {
    id: string
    name: string
    className: string
    'aria-invalid'?: true
    'aria-describedby'?: string
  }) => React.ReactNode
}

function Field({ name, label, optional, error, children }: FieldProps) {
  return (
    <div>
      <label className="field-label" htmlFor={name}>
        {label} {optional && <span className="field-optional">(optional)</span>}
      </label>
      {children({
        id: name,
        name,
        className: 'field',
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? `${name}-error` : undefined,
      })}
      {error && (
        <p id={`${name}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [params] = useSearchParams()
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
    type: '',
  })

  // Set after the first render: the page's HTML is built without knowing the link that opened it.
  const wantsCall = params.get('type') === 'call'
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- runs once, after hydration
    if (wantsCall) setForm((prev) => ({ ...prev, type: 'Book a call' }))
  }, [wantsCall])
  const [state, setState] = useState<FormState>('idle')
  const [errors, setErrors] = useState<Partial<FormData>>({})

  const validate = (): boolean => {
    const next: Partial<FormData> = {}
    for (const [name, message] of required) {
      if (!form[name].trim()) next[name] = message
    }
    if (!next.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'That email doesn’t look right. It should be like you@company.com.'
    }
    setErrors(next)
    // Take people to the first field that needs them, which may be off screen on a phone.
    const first = required.find(([name]) => next[name])
    if (first) document.getElementById(first[0])?.focus()
    return !first
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setState('sending')
    try {
      await apiFetch('/contact', {
        method: 'POST',
        body: JSON.stringify(form),
      })
      setState('success')
      setForm({ name: '', email: '', company: '', phone: '', message: '', type: '' })
    } catch {
      setState('error')
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  return (
    <div className="pt-14">
      <SEO
        title="Talk to a Custom Software Team"
        description="Tell Ardorio about the job your systems can't do. Custom CRMs, staff apps, internal tools, AI training and new products for Australian businesses."
        canonical="/contact"
      />
      <div className="divider" />

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left */}
          <div className="lg:col-span-4">
            <p className="label mb-6">Contact</p>
            <h1 className="font-serif text-4xl sm:text-5xl text-ink leading-tight mb-8">
              Let's talk.
            </h1>
            <div className="space-y-6 text-sm text-stone-600">
              <div>
                <p className="label mb-1.5">Email</p>
                <a href="mailto:hello@ardorio.co" className="text-ink hover:underline underline-offset-4">
                  hello@ardorio.co
                </a>
              </div>
              <div>
                <p className="label mb-1.5">Legal entity</p>
                <p>Ardorio Pty Ltd</p>
                <p className="mt-1 text-stone-500">ABN 67 676 147 658</p>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-8">
            {state === 'success' ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
              >
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mb-6">
                  <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="font-serif text-3xl text-ink mb-3">Message sent.</h2>
                <p className="text-stone-600 mb-8">We'll get back to you by email.</p>
                <button
                  onClick={() => setState('idle')}
                  className="btn-ghost"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <Field name="name" label="Name" error={errors.name}>
                    {(control) => (
                      <input
                        {...control}
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                      />
                    )}
                  </Field>
                  <Field name="email" label="Email" error={errors.email}>
                    {(control) => (
                      <input
                        {...control}
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                      />
                    )}
                  </Field>
                  <Field name="company" label="Company" optional>
                    {(control) => (
                      <input
                        {...control}
                        type="text"
                        autoComplete="organization"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your company"
                      />
                    )}
                  </Field>
                  <Field name="phone" label="Phone" optional>
                    {(control) => (
                      <input
                        {...control}
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Your phone number"
                      />
                    )}
                  </Field>
                </div>

                <Field name="type" label="What’s it about?" optional>
                  {(control) => (
                    <select
                      {...control}
                      className="field field-select"
                      value={form.type}
                      onChange={handleChange}
                    >
                      <option value="">Choose one</option>
                      {enquiryTypes.map((t) => (
                        <option key={t.value} value={t.value}>{t.label}</option>
                      ))}
                    </select>
                  )}
                </Field>

                <Field name="message" label="Message" error={errors.message}>
                  {(control) => (
                    <textarea
                      {...control}
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="What are you working on?"
                    />
                  )}
                </Field>

                {state === 'error' && (
                  <p role="alert" className="field-error">
                    Your message didn’t send. Try again, or email us at{' '}
                    <a href="mailto:hello@ardorio.co" className="underline">
                      hello@ardorio.co
                    </a>
                    .
                  </p>
                )}

                <button
                  type="submit"
                  disabled={state === 'sending'}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {state === 'sending' ? (
                    <>
                      <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    'Send message'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
