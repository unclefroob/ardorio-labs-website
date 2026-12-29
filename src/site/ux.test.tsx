import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AppRoutes } from '../App'

let root: Root
let host: HTMLDivElement
const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>()

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal('scrollTo', vi.fn())
  // jsdom has no IntersectionObserver, which the scroll-in animations need.
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  )
  vi.stubEnv('VITE_API_URL', 'https://api.test')
  fetchMock.mockReset()
  fetchMock.mockImplementation(async () => new Response('{}', { status: 404 }))
  vi.stubGlobal('fetch', fetchMock)
  host = document.body.appendChild(document.createElement('div'))
  root = createRoot(host)
})
afterEach(() => {
  act(() => root.unmount())
  host.remove()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

async function open(path: string) {
  await act(async () =>
    root.render(
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>,
    ),
  )
  await vi.waitFor(() => expect(host.querySelector('h1')).toBeTruthy())
}

async function type(name: string, value: string) {
  const el = host.querySelector<HTMLInputElement | HTMLTextAreaElement>(`[name="${name}"]`)!
  const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement : HTMLInputElement
  await act(async () => {
    Object.getOwnPropertyDescriptor(proto.prototype, 'value')!.set!.call(el, value)
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })
}

const submit = () =>
  act(async () => {
    host
      .querySelector('form')!
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
  })
const posts = () => fetchMock.mock.calls.filter(([, init]) => init?.method === 'POST')

describe('contact form', () => {
  it('takes people to the first missing field and says what it needs', async () => {
    await open('/contact')
    await type('name', 'Sam')
    await submit()
    const email = host.querySelector('[name="email"]')!
    expect(document.activeElement).toBe(email)
    expect(email.getAttribute('aria-invalid')).toBe('true')
    expect(document.getElementById(email.getAttribute('aria-describedby')!)?.textContent).toMatch(
      /email/,
    )
    expect(host.querySelector('[name="name"]')!.hasAttribute('aria-invalid')).toBe(false)
    expect(posts()).toHaveLength(0)
  })

  it('refuses a mistyped email', async () => {
    await open('/contact')
    await type('name', 'Sam')
    await type('email', 'sam@example')
    await type('message', 'Hello')
    await submit()
    expect(host.querySelector('#email-error')?.textContent).toContain('look right')
    expect(posts()).toHaveLength(0)
  })

  it('sends every field, and lets browsers fill in contact details', async () => {
    fetchMock.mockImplementation(async () => new Response('{"ok":true}'))
    await open('/contact?type=call')
    const fill = {
      name: 'Sam',
      email: 'sam@example.com',
      company: 'Acme',
      phone: '1',
      message: 'Hi',
    }
    for (const [name, value] of Object.entries(fill)) await type(name, value)
    expect([...host.querySelectorAll('input')].map((i) => i.getAttribute('autocomplete'))).toEqual([
      'name',
      'email',
      'organization',
      'tel',
    ])
    await submit()
    expect(JSON.parse(posts()[0][1]!.body as string)).toEqual({ ...fill, type: 'Book a call' })
    expect(host.querySelector('[role="status"]')?.textContent).toContain('Message sent')
  })
})

describe('phone menu', () => {
  it('opens, closes with Escape, and closes when a page is chosen', async () => {
    await open('/contact')
    const button = host.querySelector<HTMLButtonElement>('.menu-button')!
    const nav = host.querySelector('#site-nav')!
    expect(button.getAttribute('aria-expanded')).toBe('false')
    await act(async () => button.click())
    expect(nav.classList.contains('open')).toBe(true)
    await act(async () => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    })
    expect(button.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(button)
    await act(async () => button.click())
    await act(async () => nav.querySelector<HTMLAnchorElement>('a[href="/work"]')!.click())
    expect(host.querySelector('#site-nav')!.classList.contains('open')).toBe(false)
    expect(host.querySelector('h1')?.textContent).toContain('done')
  })
})

it('shows the normal not-found page for a mistyped address', async () => {
  await open('/servces')
  expect(host.querySelector('h1')?.textContent).toBe('We can’t find that page')
  expect(host.querySelector('main a[href="/login"]')).toBeTruthy()
})
