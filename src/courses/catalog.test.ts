import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const BASE = 'https://courses.fairsome.golf/'
const FORMER = 'https://maciii.github.io/golfgames-courses/'
const INDEX = [{ id: 'telc', name: 'Telč', holeCount: 18, tees: 1, rated: true }]

type Reply = () => Promise<Response>
const json =
  (data: unknown): Reply =>
  async () =>
    new Response(JSON.stringify(data))
const status =
  (code: number): Reply =>
  async () =>
    new Response('', { status: code })
const offline: Reply = async () => {
  throw new TypeError('Failed to fetch')
}

function serve(replies: Record<string, Reply>) {
  vi.stubGlobal('fetch', (url: string) => {
    return (replies[url] ?? status(404))()
  })
}

// Modul si pamatuje stažený rejstřík, každý test proto začíná znovu.
async function load() {
  vi.resetModules()
  return import('./catalog')
}

beforeEach(() => {
  vi.stubEnv('VITE_COURSES_URL', '')
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe('adresa katalogu', () => {
  it('bez nastavení čte katalog projektu', async () => {
    serve({ [`${BASE}index.json`]: json(INDEX) })
    const { fetchIndex } = await load()
    expect(await fetchIndex()).toEqual(INDEX)
  })

  it.each([
    ['offline', offline],
    ['missing', status(404)],
    ['broken', json({ parked: true })],
  ])('rozliší chybu %s', async (reason, reply) => {
    serve({ [`${BASE}index.json`]: reply })
    const { fetchIndex } = await load()
    await expect(fetchIndex()).rejects.toMatchObject({ reason })
  })

  it('respektuje vlastní katalog a převede bývalou adresu', async () => {
    const { resolveBase } = await load()
    expect(resolveBase('https://example.com/data')).toBe('https://example.com/data/')
    expect(resolveBase('')).toBe(BASE)
    expect(resolveBase(FORMER)).toBe(BASE)
    expect(resolveBase(FORMER.slice(0, -1))).toBe(BASE)
  })
})
