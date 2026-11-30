/** The docs frame's navigation: Starlight's sidebar, read as spawn's window reads its views (top bar tabs) and list (left panel) */

export interface NavLink { type: 'link'; label: string; href: string; isCurrent: boolean }
export interface NavGroup { type: 'group'; label: string; entries: NavEntry[] }
export type NavEntry = NavLink | NavGroup

export interface Section { label: string; href: string; current: boolean; entries: NavEntry[] }

const firstLink = (entries: NavEntry[]): NavLink | undefined => {
  for (const e of entries) {
    if (e.type === 'link') return e
    const l = firstLink(e.entries)
    if (l) return l
  }
}
const holdsCurrent = (entries: NavEntry[]): boolean => entries.some(e => (e.type === 'link' ? e.isCurrent : holdsCurrent(e.entries)))

/** One tab per top-level group: its first link is the tab's link, the one holding the current page is current */
export function sections(sidebar: NavEntry[]): Section[] {
  return sidebar
    .filter((e): e is NavGroup => e.type === 'group')
    .map(g => ({ label: g.label, href: firstLink(g.entries)?.href ?? '#', current: holdsCurrent(g.entries), entries: g.entries }))
}

/** The current page's path as spawn shows a branch: `components/actions/button` */
export function pagePath(id: string): string {
  return id.replace(/^en\//, '').replace(/\/index$/, '') || 'index'
}
