import React from 'react'
import { useConfirm } from '../useConfirm'

/** A session tab (two or more: the tab row). The one in view shows the header's picture, name (renames) and branch */
export interface SessionTab {
  id: string
  /** The one in view */
  on?: boolean
  /** A SessionPicture (spawn: 20 for the one in view, 18 for the others) */
  picture: React.ReactNode
  name: string
  /** Its tooltip (a tab not in view) */
  title?: string
  /** working · needs-you · idle: the dot of a tab not in view */
  mood?: string
  onSelect?(): void
  onClose?(): void
  closeLabel: string
  closeTitle?: string
}

/** The rename field (replaces the name while open): Enter keeps, Escape leaves, a blur keeps */
export interface SessionRename {
  value: string
  placeholder?: string
  label: string
  maxLength?: number
  onCommit(value: string): void
  onCancel(): void
}

export interface SessionHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'children'> {
  /** A SessionPicture at 22 */
  picture: React.ReactNode
  name: string
  /** The name's tooltip (default: the name) */
  nameTitle?: string
  project?: string
  branch?: string
  branchTitle?: string
  /** The chat's tools (the density menu, the changes button) */
  tools?: React.ReactNode
  /** After the tools (spawn: the 원격 pill) */
  remote?: React.ReactNode
  /** 채팅 · 터미널 */
  lens?: React.ReactNode
  /** Just before the × (spawn: the session's account) */
  account?: React.ReactNode
  /** A double-click on the name */
  onRename?(): void
  /** Shown in place of the name while renaming (a TextInput look="rename") */
  renaming?: React.ReactNode
  /** Or the header's own rename field */
  rename?: SessionRename
  /** Two or more: the left part is these tabs */
  tabs?: SessionTab[]
  tabsLabel?: string
  /** The × asks once, then closes */
  onClose?(): void
  closeLabel?: string
  /** The ×'s tooltip (default: its label) */
  closeTitle?: string
  /** Controlled asking (the app keeps it); left out, the header asks on its own for 3 s */
  closing?: boolean
  /** The pointer left the asking × (controlled) */
  onCloseCancel?(): void
  closeConfirmLabel?: string
  closeConfirmHint?: string
  /** The asking ×'s name (default: closeConfirmLabel) */
  closeConfirmName?: string
  /** No bar of its own: the head only (in a pane, a tile, or an app's own bar) */
  bare?: boolean
  className?: string
}

/** The bar over a session: who it is, where it works, its tools, and its × */
export function SessionHeader({ picture, name, nameTitle, project, branch, branchTitle, tools, remote, lens, account, onRename, renaming, rename, tabs, tabsLabel,
  onClose, closeLabel, closeTitle, closing, onCloseCancel, closeConfirmLabel, closeConfirmHint, closeConfirmName, bare, className, ...rest }: SessionHeaderProps) {
  const own = useConfirm(onClose)
  const controlled = closing !== undefined
  const asking = controlled ? !!closing : own.asking
  const field = rename ? (
    <input className="sp-session-header__rename" autoFocus defaultValue={rename.value} placeholder={rename.placeholder} maxLength={rename.maxLength} aria-label={rename.label}
      onKeyDown={e => {
        if (e.key === 'Enter' && !e.nativeEvent.isComposing) rename.onCommit(e.currentTarget.value)
        if (e.key === 'Escape') rename.onCancel()
      }}
      onBlur={e => rename.onCommit(e.currentTarget.value)} />
  ) : renaming
  const who = (pic: React.ReactNode) => <>
    {pic && <span className="sp-session-header__pic">{pic}</span>}
    {field ?? <span className="sp-session-header__name" title={nameTitle ?? name} onDoubleClick={onRename}>{name}</span>}
    {branch && <span className="sp-session-header__branch" title={branchTitle ?? branch}>{branch}</span>}
  </>
  const tabbed = !!tabs && tabs.length >= 2
  const head = (
    <div className={`sp-session-header__head${tabbed ? ' sp-session-header__head--tabbed' : ''}${bare && className ? ` ${className}` : ''}`} {...(bare ? rest : {})}>
      {tabbed ? (
        <div className="sp-session-header__tabs" role="tablist" aria-label={tabsLabel}>
          {tabs!.map(tb => tb.on ? (
            <div key={tb.id} className="sp-session-header__tab sp-session-header__tab--on" role="tab" aria-selected="true">
              {who(tb.picture)}
              <button type="button" className="sp-session-header__tab-x" onClick={tb.onClose} title={tb.closeTitle} aria-label={tb.closeLabel}>×</button>
            </div>
          ) : (
            <div key={tb.id} data-sid={tb.id} className={`sp-session-header__tab sp-session-header__tab--${tb.mood ?? 'idle'}`} role="tab" aria-selected="false" tabIndex={0} title={tb.title}
              onClick={tb.onSelect} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tb.onSelect?.() } }}>
              {tb.picture && <span className="sp-session-header__pic">{tb.picture}</span>}
              <span className="sp-session-header__tab-name">{tb.name}</span>
              <i className="sp-session-header__tab-dot" aria-hidden="true" />
              <button type="button" className="sp-session-header__tab-x" onClick={e => { e.stopPropagation(); tb.onClose?.() }} title={tb.closeTitle} aria-label={tb.closeLabel}>×</button>
            </div>
          ))}
        </div>
      ) : <>
        {who(picture)}
        {project && <span className="sp-session-header__project">{project}</span>}
      </>}
      <span className="sp-session-header__spacer" />
      {tools && <div className="sp-session-header__tools">{tools}</div>}
      {remote}
      {lens}
      {account}
      {onClose && (
        <button type="button" className={`sp-session-header__close${asking ? ' sp-session-header__close--confirm' : ''}`}
          aria-label={asking ? (closeConfirmName ?? closeConfirmLabel ?? 'Close?') : (closeLabel ?? 'Close')}
          title={asking ? (closeConfirmHint ?? closeConfirmLabel) : (closeTitle ?? closeLabel)}
          onClick={controlled ? onClose : own.press}
          onMouseLeave={() => { if (controlled && closing) onCloseCancel?.() }}>
          {asking ? (closeConfirmLabel ?? 'Close?') : '×'}
        </button>
      )}
    </div>
  )
  if (bare) return head
  return <div className={`sp-session-header${className ? ` ${className}` : ''}`} {...rest}>{head}</div>
}
