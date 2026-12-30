import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const NEW = 'https://courses.fairsome.golf/'
const OLD = 'https://maciii.github.io/golfgames-courses/'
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
// Takhle se prohlížeči jeví výpadek sítě i zablokované přesměrování.
const blocked: Reply = async () => {
  throw new TypeError('Failed to fetch')
}

let requested: string[] = []
function serve(replies: Record<string, Reply>) {
  vi.stubGlobal('fetch', (url: string) => {
    requested.push(url)
    return (replies[url] ?? status(404))()
  })
}

// Modul si pamatuje rejstřík i fungující adresu, každý test proto začíná znovu.
async function load() {
  vi.resetModules()
  return import('./catalog')
}

beforeEach(() => {
  requested = []
  vi.stubEnv('VITE_COURSES_URL', '')
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe('adresy katalogu', () => {
  it('použije novou adresu a na starou nesahá', async () => {
    serve({ [`${NEW}index.json`]: json(INDEX) })
    const { fetchIndex } = await load()
    expect(await fetchIndex()).toEqual(INDEX)
    expect(requested).toEqual([`${NEW}index.json`])
  })

  it.each([
    ['nejde načíst', blocked],
    ['vrací 404', status(404)],
    ['vydává něco jiného než katalog', json({ parked: true })],
  ])('sáhne po staré adrese, když nová %s', async (_, reply) => {
    serve({ [`${NEW}index.json`]: reply, [`${OLD}index.json`]: json(INDEX) })
    const { fetchIndex } = await load()
    expect(await fetchIndex()).toEqual(INDEX)
  })

  it('fungující adresu si pamatuje pro další stahování', async () => {
    serve({ [`${NEW}index.json`]: blocked, [`${OLD}index.json`]: json(INDEX) })
    const { fetchIndex, fetchCourse } = await load()
    await fetchIndex()
    requested = []
    await fetchCourse('telc').catch(() => {})
    expect(requested[0]).toBe(`${OLD}course/telc.json`)
  })

  it('bez připojení hlásí offline', async () => {
    serve({ [`${NEW}index.json`]: blocked, [`${OLD}index.json`]: blocked })
    const { fetchIndex } = await load()
    await expect(fetchIndex()).rejects.toMatchObject({ reason: 'offline' })
  })

  it('nehlásí offline, když aspoň jedna adresa odpověděla', async () => {
    serve({ [`${NEW}index.json`]: status(404), [`${OLD}index.json`]: blocked })
    const { fetchIndex } = await load()
    await expect(fetchIndex()).rejects.toMatchObject({ reason: 'missing' })
  })

  it('vlastní katalog čte sám, bez zálohy', async () => {
    const { resolveBases, PROJECT_BASES } = await load()
    expect(resolveBases('https://example.com/data')).toEqual([
      'https://example.com/data/',
    ])
    expect(resolveBases('')).toEqual(PROJECT_BASES)
    expect(resolveBases(OLD.slice(0, -1))).toEqual(PROJECT_BASES)
  })
})
