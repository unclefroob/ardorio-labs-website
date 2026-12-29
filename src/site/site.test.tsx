import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { paths, render } from '../prerender'
import { pageMeta } from './pageMeta'
import WaitlistForm from './WaitlistForm'

const newPages = Object.values(pageMeta)

function parse(path: string) {
  return new DOMParser().parseFromString(render(path), 'text/html')
}

describe('public pages as HTML', () => {
  it.each(paths)(
    '%s has one heading, a title, a description and its own canonical address',
    (path) => {
      const doc = parse(path)
      expect(doc.querySelectorAll('h1')).toHaveLength(1)
      expect(doc.querySelector('title')?.textContent).toBeTruthy()
      expect(doc.querySelector('meta[name="description"]')?.getAttribute('content')).toBeTruthy()
      expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
        `https://ardorio.co${path}`,
      )
    },
  )

  it('only links to pages and sections that exist', () => {
    const known = new Set([...paths, '/login'])
    const broken: string[] = []
    for (const path of paths) {
      for (const a of parse(path).querySelectorAll('a[href]')) {
        const href = a.getAttribute('href')!
        if (/^(https?:|mailto:)/.test(href)) continue
        const url = new URL(href, `https://ardorio.co${path}`)
        const ok =
          known.has(url.pathname) && (!url.hash || !!parse(url.pathname).querySelector(url.hash))
        if (!ok) broken.push(`${path} -> ${href}`)
      }
    }
    expect(broken).toEqual([])
  })

  it('keeps titles and descriptions short enough for Google and unique', () => {
    for (const { title, description } of newPages) {
      expect(title.length).toBeLessThanOrEqual(60)
      expect(description.length).toBeLessThanOrEqual(155)
    }
    expect(new Set(newPages.map((p) => p.title)).size).toBe(newPages.length)
  })

  it('makes no promise about reply times', () => {
    for (const path of paths) expect(render(path)).not.toMatch(/24 hours/i)
  })
})

describe('Advanta HR waitlist', () => {
  let root: Root
  let host: HTMLDivElement
  afterEach(() => {
    act(() => root.unmount())
    host.remove()
    vi.unstubAllGlobals()
  })

  async function join(reply: () => Promise<Response>) {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
    vi.stubEnv('VITE_API_URL', 'https://api.test')
    const fetch = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(reply)
    vi.stubGlobal('fetch', fetch)
    host = document.body.appendChild(document.createElement('div'))
    root = createRoot(host)
    await act(async () => root.render(<WaitlistForm />))
    const input = host.querySelector('input')!
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(
        input,
        'sam@example.com',
      )
      input.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await act(async () => {
      host
        .querySelector('form')!
        .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    })
    return fetch
  }

  it('emails us the address and confirms', async () => {
    const fetch = await join(async () => new Response('{"ok":true}'))
    const [url, init] = fetch.mock.calls[0]
    expect(url).toMatch(/\/contact$/)
    expect(JSON.parse(init.body as string)).toMatchObject({
      email: 'sam@example.com',
      type: 'Advanta HR waitlist',
    })
    expect(host.querySelector('[role="status"]')?.textContent).toContain('on the waitlist')
  })

  it('says so when it fails, and keeps the address', async () => {
    await join(async () => new Response('{}', { status: 500 }))
    expect(host.querySelector('[role="status"]')).toBeNull()
    expect(host.querySelector('[role="alert"]')?.textContent).toContain('hello@ardorio.co')
    expect(host.querySelector('input')!.value).toBe('sam@example.com')
  })
})
