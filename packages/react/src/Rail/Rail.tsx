import type { Icon as PhosphorIcon } from '@phosphor-icons/react'
import React from 'react'
import { Icon } from '../Icon/Icon'
import { meterTone } from '../Meter/Meter'
import type { SessionMood } from '../SessionRow/SessionRow'

export interface RailProps extends Omit<React.HTMLAttributes<HTMLElement>, 'className' | 'children'> {
  label: string
  children: React.ReactNode
  className?: string
}

/** The folded side panel: a 56px column of buttons and sessions */
function RailRoot({ label, children, className, ...rest }: RailProps) {
  return <nav aria-label={label} className={`sp-rail${className ? ` ${className}` : ''}`} {...rest}>{children}</nav>
}
function RailSeparator() {
  return <div className="sp-rail__sep" role="separator" />
}
/** The open sessions: they take the free height and scroll inside it (no scrollbar drawn) */
function RailSessions({ children }: { children: React.ReactNode }) {
  return <div className="sp-rail__sessions">{children}</div>
}
export interface RailUsageBar { key: string; label: string; /** 0–100, null: not known (an empty bar, — in words) */ value: number | null | undefined }
/** Usage: two thin bars filling from the bottom (amber from 80 %, red from 90 %), the numbers on hover */
function RailUsage({ bars }: { bars: RailUsageBar[] }) {
  if (!bars.length) return null
  const title = bars.map(b => `${b.label} ${typeof b.value === 'number' ? `${Math.round(b.value)}%` : '—'}`).join(' · ')
  return (
    <div className="sp-rail__usage" title={title} aria-label={title}>
      <div className="sp-rail__bars">
        {bars.map(b => {
          const v = typeof b.value === 'number' ? Math.max(0, Math.min(100, b.value)) : 0
          const tone = meterTone('usage', v / 100)
          return <span key={b.key} className={`sp-rail__bar${tone === 'ok' ? '' : ` sp-rail__bar--${tone}`}`}><i style={{ height: `${v}%` }} /></span>
        })}
      </div>
    </div>
  )
}
export const Rail = Object.assign(RailRoot, { Separator: RailSeparator, Sessions: RailSessions, Usage: RailUsage })

export interface RailButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'onClick' | 'onPointerDown' | 'children'> {
  /** Its name (a session: its name) */
  label: string
  icon?: PhosphorIcon
  /** A session's picture (a SessionPicture at 26) */
  picture?: React.ReactNode
  /** Any other face (the app's own icon or mark); before `picture` and `icon` */
  children?: React.ReactNode
  mood?: SessionMood
  /** The mood in words (said with the label) */
  moodLabel?: string
  chosen?: boolean
  onClick(): void
  onPointerDown?(e: React.PointerEvent<HTMLButtonElement>): void
  className?: string
}

/** A rail button: an icon, or a session with its mood dot. Element props (title, aria-pressed …) pass to the button
 *  and win over the ones made from the label */
export function RailButton({ label, icon, picture, children, mood, moodLabel, chosen, onClick, onPointerDown, className, ...rest }: RailButtonProps) {
  const name = moodLabel ? `${label} · ${moodLabel}` : label
  const cls = ['sp-rail-btn']
  if (mood) cls.push(`sp-rail-btn--${mood}`)
  if (chosen) cls.push('sp-rail-btn--chosen')
  if (className) cls.push(className)
  return (
    <button type="button" aria-label={name} title={name} aria-current={chosen ? 'true' : undefined} className={cls.join(' ')} onClick={onClick} onPointerDown={onPointerDown} {...rest}>
      {children ?? picture ?? (icon && <Icon icon={icon} size={16} />)}
      {mood && <i className="sp-rail-btn__dot" aria-hidden="true" />}
    </button>
  )
}
