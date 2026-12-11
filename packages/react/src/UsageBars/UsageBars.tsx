import React from 'react'
import { Meter, meterTone } from '../Meter/Meter'

export interface UsageLimit {
  label: string
  /** 0–1 used */
  pct: number
  /** When it resets, as words */
  reset: string
}

export interface UsageRowProps {
  label: string
  /** 0–100 used · undefined: on its way (the bar shimmers across the row) · null: never heard (an empty bar and a dash) */
  value: number | null | undefined
  /** When it resets, as shown (spawn: ↻ 16:20); empty: nothing */
  reset?: string | null
  /** The reset's tooltip */
  resetTitle?: string
  style?: React.CSSProperties
  className?: string
}

/** One limit row (spawn's Limit): label · bar · % · when it resets; the bar never thinner than 2 % once it has a number */
export function UsageRow({ label, value, reset, resetTitle, style, className }: UsageRowProps) {
  const n = typeof value === 'number' ? value : null
  const tone = n === null ? 'ok' : meterTone('usage', n / 100)
  const state = n !== null ? '' : value === null ? ' sp-usage__row--none' : ' sp-usage__row--loading'
  return (
    <div className={`sp-usage__row${tone !== 'ok' ? ` sp-usage__row--${tone}` : ''}${state}${className ? ` ${className}` : ''}`} style={style}>
      <span className="sp-usage__label sp-truncate">{label}</span>
      <Meter kind="usage" value={n === null ? 0 : Math.max(2, Math.min(100, n)) / 100} label={n === null ? label : `${label} ${Math.round(n)}%`} />
      <span className={`sp-usage__pct${tone !== 'ok' ? ` sp-usage__pct--${tone}` : ''}`}>{n !== null ? <>{Math.round(n)}<small>%</small></> : value === null ? '—' : ''}</span>
      <span className="sp-usage__reset" title={resetTitle}>{reset ?? ''}</span>
    </div>
  )
}

export interface UsageBarsProps extends Omit<React.HTMLAttributes<HTMLElement>, 'className' | 'children'> {
  /** The rows, from numbers (0–1); or give `children` (UsageRow) instead */
  limits?: UsageLimit[]
  children?: React.ReactNode
  /** Waiting for the first numbers: the bars shimmer */
  loading?: boolean
  /** Before any session: this hint instead */
  idle?: React.ReactNode
  /** The quiet word before the hint (spawn: 사용량) */
  idleLabel?: React.ReactNode
  /** Several accounts, one card each: tighter columns so the bars stay long and line up from card to card */
  accounts?: boolean
  /** The element (spawn: a section of the side panel) */
  as?: 'div' | 'section'
  className?: string
}

/** The plan's limits: label · bar · % · when it resets (amber from 80 %, red from 90 %, in words too) */
export function UsageBars({ limits = [], children, loading, idle, idleLabel, accounts, as: Tag = 'div', className, ...rest }: UsageBarsProps) {
  const cls = className ? ` ${className}` : ''
  if (idle) return <Tag className={`sp-usage sp-usage--idle${cls}`} {...rest}>{idleLabel && <span className="sp-usage__label">{idleLabel}</span>}<span className="sp-usage__hint">{idle}</span></Tag>
  return (
    <Tag className={`sp-usage${accounts ? ' sp-usage--accounts' : ''}${loading ? ' sp-usage--loading' : ''}${cls}`} {...rest}>
      {children ?? limits.map(l => <UsageRow key={l.label} label={l.label} value={l.pct * 100} reset={l.reset} />)}
    </Tag>
  )
}
