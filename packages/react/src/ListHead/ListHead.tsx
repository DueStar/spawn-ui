import React from 'react'
import { SegmentedControl } from '../SegmentedControl/SegmentedControl'

export interface ListHeadProps {
  mode: 'compact' | 'detail'
  onMode(mode: 'compact' | 'detail'): void
  /** compactTitle / detailTitle: each option's tooltip (spawn: 한 줄씩 (많이 보기) · 이름·상태·컨텍스트·모델까지) */
  labels: { compact: string; detail: string; group: string; compactTitle?: string; detailTitle?: string }
  /** At the right: a new shell, a new session */
  actions?: React.ReactNode
  className?: string
}

/** The session list's head: 간략 / 상세 first, its buttons at the right (spawn 1.10.14: no count) */
export function ListHead({ mode, onMode, labels, actions, className }: ListHeadProps) {
  return (
    <div className={`sp-list-head${className ? ` ${className}` : ''}`}>
      <SegmentedControl size="xs" label={labels.group} value={mode} onChange={onMode} options={[{ value: 'compact', label: labels.compact, title: labels.compactTitle }, { value: 'detail', label: labels.detail, title: labels.detailTitle }]} />
      {actions && <span className="sp-list-head__actions">{actions}</span>}
    </div>
  )
}
