import React from 'react'
import { Meter, meterTone } from '../Meter/Meter'
import { Pill } from '../Pill/Pill'
import { useConfirm } from '../useConfirm'

export type SessionMood = 'working' | 'needs-you' | 'error' | 'idle' | 'ended'

export interface SessionRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'title' | 'children'> {
  name: string
  /** The name's hover words (left out: the name; null: none) */
  nameTitle?: string | null
  onNameDoubleClick?(e: React.MouseEvent<HTMLSpanElement>): void
  /** A field in the name's place while it is renamed (an input with the class sp-session-row__rename) */
  rename?: React.ReactNode
  mood: SessionMood
  /** The mood in words (said with the name; shown beside the dot in the detailed look) */
  moodLabel: string
  /** A SessionPicture (or the app's own): the row's first column */
  picture: React.ReactNode
  /** The app's own status in the pill's place (left out: a Pill; null: none, as a plain shell's) */
  state?: React.ReactNode
  /** A small tag before the status (the app's 보드) */
  badge?: React.ReactNode
  project?: string
  branch?: string
  branchTitle?: string
  /** The AI tool, when not the default one */
  tool?: string
  toolTitle?: string
  lv?: number
  lvTitle?: string
  /** The helpers' pictures, on line 1 before the mood */
  helpers?: React.ReactNode
  helpersTitle?: string
  /** Context left, 0–1 (left out: no bar and no tick, as a plain shell) */
  hp?: number
  /** Not known (or full): the bar and the tick fade */
  hpFull?: boolean
  /** The bar's word (HP, or 컨텍스트 in work mode) */
  hpLabel?: string
  /** The bar's name for screen readers, and its and the number's hover words */
  hpTitle?: string
  model?: string
  modelTitle?: string
  /** Tokens left, as words (124K; — when not known) */
  tokens?: string
  chosen?: boolean
  /** 간략: one line */
  compact?: boolean
  /** Picked up by the pointer */
  lifted?: boolean
  /** In the floating widget card: the chosen bar sits 4px in, not 8 */
  widget?: boolean
  /** Waiting on you without the needs-you mood (a question asked): the picture hops */
  hop?: boolean
  /** A question asked in the row (a Banner layout="row", or the app's own) */
  asking?: React.ReactNode
  /** Opens it: the row is then a button (Enter, Space, F2 renames). Left out, the app owns the row's click and keys */
  onOpen?(): void
  /** F2, or the ✎ button */
  onRename?(): void
  renameLabel?: string
  /** The × asks once, then closes (controlled with `closing`: each press calls onClose) */
  onClose?(): void
  closeLabel?: string
  closeConfirmLabel?: string
  /** The asking ×'s name (default: closeConfirmLabel) */
  closeConfirmName?: string
  /** The ×'s hover words while it asks (one more press closes) */
  closeConfirmHint?: string
  /** The app keeps the asking state: the × asks while this is true */
  closing?: boolean
  /** The pointer left the asking × (controlled) */
  onCloseCancel?(): void
  /** More buttons beside ✎ and × on hover (the swap) */
  tools?: React.ReactNode
  title?: string
  className?: string
}

/** One session in the list: its Pokémon, name, state and HP. Enter opens it, F2 renames, the × asks before it closes. */
export const SessionRow = React.forwardRef<HTMLDivElement, SessionRowProps>(function SessionRow(p, ref) {
  const { name, nameTitle, onNameDoubleClick, rename, mood, moodLabel, picture, state, badge, project, branch, branchTitle, tool, toolTitle,
    lv, lvTitle, helpers, helpersTitle, hp, hpFull, hpLabel, hpTitle, model, modelTitle, tokens, chosen, compact, lifted, widget, hop,
    asking, onOpen, onRename, renameLabel, onClose, closeLabel, closeConfirmLabel, closeConfirmName, closeConfirmHint, closing,
    onCloseCancel, tools, title, className, ...rest } = p
  const own = useConfirm(onClose)
  const controlled = closing !== undefined
  const confirm = controlled ? !!closing : own.asking
  const pressClose = (e: React.MouseEvent) => { e.stopPropagation(); if (controlled) onClose?.(); else own.press() }
  const keys = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!onOpen || e.target !== e.currentTarget) return
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen() }
    else if (e.key === 'F2' && onRename) { e.preventDefault(); onRename() }
  }
  const cls = ['sp-session-row', `sp-session-row--${mood}`]
  if (chosen) cls.push('sp-session-row--chosen')
  if (compact) cls.push('sp-session-row--compact')
  if (lifted) cls.push('sp-session-row--lifted')
  if (widget) cls.push('sp-session-row--widget')
  if (hop) cls.push('sp-session-row--hop')
  if (className) cls.push(className)
  const pill = state !== undefined ? state : mood === 'ended' ? <Pill mood="idle">{moodLabel}</Pill> : <Pill mood={mood}>{moodLabel}</Pill>
  const close = onClose && (
    <button type="button" className={`sp-session-row__close${confirm ? ' sp-session-row__close--confirm' : ''}`}
      aria-label={confirm ? (closeConfirmName ?? closeConfirmLabel ?? 'Close?') : (closeLabel ?? 'Close')}
      title={confirm ? (closeConfirmHint ?? closeConfirmLabel) : closeLabel} onClick={pressClose}
      onMouseLeave={() => { if (controlled && closing) onCloseCancel?.() }}>
      {confirm ? (closeConfirmLabel ?? 'Close?') : '×'}
    </button>
  )
  const nameEl = rename ?? (
    <span className="sp-session-row__name" title={nameTitle === null ? undefined : (nameTitle ?? name)} onDoubleClick={onNameDoubleClick}>{name}</span>
  )
  const tone = hp === undefined ? null : meterTone('hp', hp)
  const button = onOpen ? { role: 'button', tabIndex: 0, 'aria-label': `${name}, ${moodLabel}${hpTitle ? `, ${hpTitle}` : ''}`, 'aria-current': chosen ? 'true' as const : undefined, onClick: onOpen, onKeyDown: keys } : {}
  return (
    <div ref={ref} title={title} className={cls.join(' ')} {...button} {...rest}>
      <div className="sp-session-row__head">
        {picture}
        <div className="sp-session-row__line1">
          {nameEl}
          {compact ? <>
            {tone && <span className={`sp-session-row__tick sp-session-row__tick--${tone}${hpFull ? ' sp-session-row__tick--full' : ''}`} aria-hidden="true" />}
            <span className="sp-session-row__state">{badge}{pill}{close}</span>
          </> : <>
            {helpers && <span className="sp-session-row__helpers" title={helpersTitle}>{helpers}</span>}
            {badge}{pill}
          </>}
        </div>
        {!compact && (
          <div className="sp-session-row__line2">
            {lv !== undefined && <span className="sp-session-row__lv" title={lvTitle}>Lv.{lv}</span>}
            <span className="sp-session-row__meta">
              {project && <span className="sp-session-row__project">{project}</span>}
              {tool && <span className="sp-session-row__tool" title={toolTitle}>{tool}</span>}
              {branch && <span className="sp-session-row__branch" title={branchTitle}>{branch}</span>}
            </span>
            {(onRename || onClose || tools) && (
              <span className="sp-session-row__tools">
                {onRename && !rename && <button type="button" className="sp-session-row__edit" aria-label={renameLabel ?? 'Rename'} title={renameLabel} onClick={e => { e.stopPropagation(); onRename() }}>✎</button>}
                {tools}
                {close}
              </span>
            )}
          </div>
        )}
      </div>
      {!compact && hp !== undefined && (
        <div className="sp-session-row__bottom">
          <span className="sp-session-row__hp-label" aria-hidden="true">{hpLabel ?? 'HP'}</span>
          <Meter kind="hp" value={hp} full={hpFull} label={hpTitle ?? `${hpLabel ?? 'HP'} ${Math.round(hp * 100)}%`} title={hpTitle} />
          <span className="sp-session-row__model" title={modelTitle}>{model ?? ''}</span>
          <span className="sp-session-row__num" title={hpTitle}>{tokens ?? `${Math.round(hp * 100)}%`}</span>
        </div>
      )}
      {asking}
    </div>
  )
})
