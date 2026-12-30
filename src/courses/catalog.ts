import type { Course } from './types'
import { isValidCourse, normalizeCourse } from './types'

/**
 * Katalog hřišť.
 *
 * Databáze hřišť žije na serveru a do telefonu se nikdy nestahuje celá -
 * stáhne se rejstřík (jméno, poloha, počet jamek) a scorekarta až u hřiště,
 * které si někdo vybral. Vybrané hřiště se pak uloží natrvalo, takže rozehrané
 * kolo na síti nikdy nezávisí.
 *
 * Stejně jako u Firebase platí: **žádný dotaz, dokud ho uživatel nevyvolá.**
 * Modul se ani nenačte, dokud se neotevře výběr hřiště.
 */

/**
 * Adresy katalogu projektu, první má přednost.
 *
 * Katalog se stěhuje na vlastní doménu. GitHub Pages po jejím zapnutí starou
 * adresu přesměrují, ale bez CORS hlavičky, takže ji prohlížeč aplikaci
 * zablokuje. V každém okamžiku tedy funguje jen jedna z nich a aplikace musí
 * umět obě, jinak by přepnutí katalogu znamenalo výpadek.
 */
export const PROJECT_BASES = [
  'https://courses.fairsome.golf/',
  'https://maciii.github.io/golfgames-courses/',
]

/**
 * Kde katalog hledat.
 *
 * Výchozí je katalog projektu, takže fork má hřiště k dispozici bez jediného
 * nastavení - stejně jako je aplikace bez konfigurace Firebase plně funkční,
 * jen bez účtu. Vlastní katalog se podstrčí přes VITE_COURSES_URL a pak se čte
 * jen on: tiše sáhnout po cizích datech by zakrylo chybu v nastavení.
 */
export function resolveBases(configured: string | undefined): string[] {
  // Schválně test na pravdivost, ne na undefined: nenastavená repository
  // variable se do buildu propíše jako prázdný řetězec a ten by adresu utnul
  // na kořen.
  if (!configured) return PROJECT_BASES
  const base = configured.replace(/\/?$/, '/')
  // Proměnná může mít adresu katalogu projektu vyplněnou z dřívějška.
  return PROJECT_BASES.includes(base) ? PROJECT_BASES : [base]
}

/** Adresy v pořadí, v jakém se zkouší; ta, která odpověděla, jde dopředu. */
let bases = resolveBases(import.meta.env.VITE_COURSES_URL?.toString())

/** Položka rejstříku - jen to, podle čeho se hřiště hledá a vybírá. */
export interface CatalogEntry {
  id: string
  name: string
  club?: string
  country?: string
  lat?: number
  lon?: number
  holeCount: number
  /**
   * Na kolik devítek se hřiště dělí; chybí u hřiště, které se hraje vcelku.
   * Rejstřík to nese proto, aby bylo poznat resort ještě před stažením.
   */
  loops?: number
  /** Kolik má hřiště odpališť. */
  tees: number
  /** Má aspoň jedno odpaliště normu? Bez ní se handicap nedopočítá z indexu. */
  rated: boolean
  /** Volitelné; starší rejstříky ho nemají, scorekarta ho má vždy. */
  updatedAt?: string
}

/** Rejstřík se drží v paměti, ať se při každém hledání netahá znovu. */
let cached: CatalogEntry[] | null = null

export class CatalogError extends Error {
  constructor(readonly reason: 'offline' | 'missing' | 'broken') {
    super(reason)
  }
}

function isEntry(value: unknown): value is CatalogEntry {
  if (!value || typeof value !== 'object') return false
  const entry = value as Partial<CatalogEntry>
  return typeof entry.id === 'string' && typeof entry.name === 'string'
}

async function downloadFrom<T>(url: string, parse: (data: unknown) => T): Promise<T> {
  let response: Response
  try {
    response = await fetch(url, { cache: 'no-cache' })
  } catch {
    throw new CatalogError('offline')
  }
  if (!response.ok) throw new CatalogError('missing')

  let data: unknown
  try {
    data = await response.json()
  } catch {
    throw new CatalogError('broken')
  }
  return parse(data)
}

/**
 * Stáhne soubor z první adresy, která ho vydá v pořádku.
 *
 * Chyby se rozlišují, protože každá znamená něco jiného: bez signálu se dá
 * hrát dál, chybějící katalog je chyba nasazení a poškozený obsah znamená, že
 * na adrese je něco jiného než katalog.
 */
async function download<T>(path: string, parse: (data: unknown) => T): Promise<T> {
  let failure = new CatalogError('offline')
  for (const base of bases) {
    try {
      const result = await downloadFrom(`${base}${path}`, parse)
      bases = [base, ...bases.filter((other) => other !== base)]
      return result
    } catch (error) {
      if (!(error instanceof CatalogError)) throw error
      // Zablokované přesměrování vypadá stejně jako výpadek sítě. Když ale
      // jiná adresa odpověděla, připojení je a „offline“ by hráče zmátlo.
      if (failure.reason === 'offline') failure = error
    }
  }
  throw failure
}

/** Stáhne rejstřík hřišť. */
export async function fetchIndex(): Promise<CatalogEntry[]> {
  if (cached) return cached
  cached = await download('index.json', (data) => {
    if (!Array.isArray(data)) throw new CatalogError('broken')
    return data.filter(isEntry)
  })
  return cached
}

/** Stáhne scorekartu jednoho hřiště. */
export async function fetchCourse(id: string): Promise<Course> {
  return download(`course/${encodeURIComponent(id)}.json`, (data) => {
    // Hřiště z katalogu prochází stejnou kontrolou jako hřiště ze zálohy -
    // poškozený záznam se nesmí dostat do výpočtů.
    if (!isValidCourse(data)) throw new CatalogError('broken')
    const course = normalizeCourse(data)
    return {
      ...course,
      origin: 'catalog',
      ...(course.updatedAt ? { catalogUpdatedAt: course.updatedAt } : {}),
    }
  })
}

/** Adresa katalogu pro diagnostiku v UI. */
export function catalogBase(): string {
  return bases[0] ?? ''
}
