import { ArrowClockwiseIcon as ArrowClockwise } from '@phosphor-icons/react/dist/csr/ArrowClockwise'
import { ArrowDownIcon as ArrowDown } from '@phosphor-icons/react/dist/csr/ArrowDown'
import { WarningIcon as Warning } from '@phosphor-icons/react/dist/csr/Warning'
import React from 'react'
import { Icon } from '../Icon/Icon'

export interface UpdateButtonProps {
  state: 'available' | 'downloading' | 'ready' | 'failed'
  /** downloading: 0–1 */
  progress?: number
  /** The state in words (업데이트 · 받는 중 · 재시작 · 업데이트 실패) */
  label: string
  onClick(): void
  /** The app's own glyph (default: an arrow down, a circle arrow when ready, a warning when failed); null: words only */
  icon?: React.ReactNode | null
  /** A longer tooltip (spawn: versions, the notes, the error); default the words */
  title?: string
  /** The name when it says more than the words shown (spawn: 재시작 shown, 재시작해서 적용 said) */
  name?: string
  className?: string
}

/** The update, in the chosen thing's yellow; every state says itself in words */
export function UpdateButton({ state, progress, label, onClick, icon, title, name, className }: UpdateButtonProps) {
  const pct = state === 'downloading' && progress !== undefined ? ` ${Math.round(Math.min(1, Math.max(0, progress)) * 100)}%` : ''
  const glyph = state === 'ready' ? ArrowClockwise : state === 'failed' ? Warning : ArrowDown
  return (
    <button type="button" className={`sp-update sp-update--${state}${className ? ` ${className}` : ''}`} aria-label={name ?? `${label}${pct}`} title={title ?? `${label}${pct}`} disabled={state === 'downloading'} onClick={onClick}>
      {icon === undefined ? <Icon icon={glyph} size={12} /> : icon}<span>{label}{pct}</span>
    </button>
  )
}
