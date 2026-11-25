import { IconButton, Menu } from '@spawn-ui/react'
import { ListBullets } from '@phosphor-icons/react'
import React from 'react'
import type { TocEntry } from '../lib/toc'

/** The header bar's 이 페이지 menu: the page's headings; choosing one scrolls to it and puts the focus there (docs redesign, Task 3) */
export default function PageToc({ items, en }: { items: TocEntry[]; en: boolean }) {
  const label = en ? 'On this page' : '이 페이지'
  if (!items.length) return null
  return (
    <Menu
      label={label}
      title={label}
      width={260}
      trigger={<IconButton icon={ListBullets} label={label} size="md" />}
      items={items.map(i => ({ value: i.slug, label: i.depth > 2 ? <span style={{ paddingLeft: 12 }}>{i.text}</span> : i.text }))}
      onSelect={slug => {
        const el = document.getElementById(slug)
        if (!el) return
        history.replaceState(null, '', `#${slug}`)
        el.scrollIntoView({ block: 'start' })
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
        // after the menu has closed and handed the focus back to its button
        setTimeout(() => el.focus({ preventScroll: true }), 120)
      }}
    />
  )
}
