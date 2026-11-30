/** The page's table of contents for the header bar's menu: Starlight's toc items, flattened (h2, then their h3 indented) */
export interface TocItem { depth: number; slug: string; text: string; children: TocItem[] }
export interface TocEntry { slug: string; text: string; depth: number }

export function flatToc(items: TocItem[] | undefined): TocEntry[] {
  const out: TocEntry[] = []
  const walk = (list: TocItem[]) => { for (const i of list) { if (i.slug !== '_top') out.push({ slug: i.slug, text: i.text, depth: i.depth }); walk(i.children ?? []) } }
  walk(items ?? [])
  return out
}
