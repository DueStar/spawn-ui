import { FolderOpenIcon as FolderOpen } from '@phosphor-icons/react/dist/csr/FolderOpen'
import { PlusIcon as Plus } from '@phosphor-icons/react/dist/csr/Plus'
import { StackIcon as Stack } from '@phosphor-icons/react/dist/csr/Stack'
import React from 'react'
import { Icon } from '../Icon/Icon'

/** One of the buttons beside the main one: its own icon (the app's), named for screen readers and its tooltip */
export interface LauncherAlt {
  label: string
  title?: string
  icon: React.ReactNode
  onClick(): void
}

export interface LauncherProps {
  newLabel: string
  onNew(): void
  /** The main button's tooltip */
  newTitle?: string
  /** The main button's icon (default: a plus) */
  newIcon?: React.ReactNode
  folderLabel?: string
  onFolder?(): void
  resumeLabel?: string
  onResume?(): void
  /** The buttons beside the main one, in order, in place of folder and resume (spawn: folder, worktree, resume) */
  alts?: LauncherAlt[]
  className?: string
}

/** Start a session: the one wide button, and the folder and resume (or `alts`) beside it */
export function Launcher({ newLabel, onNew, newTitle, newIcon, folderLabel, onFolder, resumeLabel, onResume, alts, className }: LauncherProps) {
  const side: LauncherAlt[] = alts ?? [
    ...(onFolder ? [{ label: folderLabel ?? '', title: folderLabel, icon: <Icon icon={FolderOpen} size={14} />, onClick: onFolder }] : []),
    ...(onResume ? [{ label: resumeLabel ?? '', title: resumeLabel, icon: <Icon icon={Stack} size={14} />, onClick: onResume }] : []),
  ]
  return (
    <div className={`sp-launcher${className ? ` ${className}` : ''}`}>
      <button type="button" className="sp-launcher__main" title={newTitle} onClick={onNew}>
        {newIcon ?? <Icon icon={Plus} size={16} />}<span className="sp-truncate">{newLabel}</span>
      </button>
      {side.map((a, i) => <button key={i} type="button" className="sp-launcher__alt" aria-label={a.label} title={a.title ?? a.label} onClick={a.onClick}>{a.icon}</button>)}
    </div>
  )
}
