import { existsSync } from 'node:fs'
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
        if (href.startsWith('/downloads/')) {
          if (!existsSync(`public${href}`)) broken.push(`${path} -> ${href}`)
          continue
        }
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

  it('keeps every title short enough for Google, and different', () => {
    const titles = paths.map((p) => parse(p).querySelector('title')!.textContent!)
    expect(titles.filter((x) => x.length > 60)).toEqual([])
    expect(new Set(titles).size).toBe(titles.length)
  })

  it('tells search engines where each page sits', () => {
    for (const path of paths.filter((p) => p !== '/' && p !== '/contact')) {
      const script = parse(path).querySelector('script[type="application/ld+json"]')
      const graph = JSON.parse(script!.textContent!)['@graph']
      expect(graph[0]['@type'], path).toBe('BreadcrumbList')
      expect(graph[0].itemListElement.at(-1).item).toBe(`https://ardorio.co${path}`)
    }
  })

  it('links to every service and guide from at least two other pages', () => {
    const from = new Map(paths.map((p) => [p, new Set<string>()]))
    for (const path of paths)
      for (const a of parse(path).querySelectorAll('main a[href^="/"]')) {
        const to = new URL(a.getAttribute('href')!, 'https://ardorio.co').pathname
        if (to !== path) from.get(to)?.add(path)
      }
    const pages = newPages.filter((p) => p.kind === 'guide' || p.kind === 'service')
    expect(pages.filter((p) => from.get(p.path)!.size < 2).map((p) => p.path)).toEqual([])
  })

  it('asks search engines to skip client dashboards but not public pages', () => {
    expect(render('/some-client')).toContain('noindex')
    for (const path of paths) expect(render(path)).not.toContain('noindex')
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
