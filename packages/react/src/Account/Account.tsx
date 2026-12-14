import React from 'react'

export interface AccountProps {
  user?: { name: string; email?: string; photo?: string }
  signInLabel: string
  onSignIn(): void
  /** Opens the account card (signed in) */
  onOpen?(): void
  /** The avatar's tooltip (default: name · email); spawn: the email and the last sync */
  title?: string
  /** The letter when there is no photo (default: the name's first, upper-cased); spawn: as written */
  initial?: string
  /** The sign-in button's tooltip */
  signInTitle?: string
  className?: string
}

/** Signed out: 로그인. Signed in: the round avatar (the photo, or the name's first letter); a button only with `onOpen` */
export function Account({ user, signInLabel, onSignIn, onOpen, title, initial, signInTitle, className }: AccountProps) {
  if (!user) return <button type="button" className={`sp-account__signin${className ? ` ${className}` : ''}`} title={signInTitle} onClick={onSignIn}>{signInLabel}</button>
  const tip = title ?? (user.email ? `${user.name} · ${user.email}` : user.name)
  const face = user.photo ? <img src={user.photo} alt="" referrerPolicy="no-referrer" /> : <span aria-hidden="true">{initial ?? Array.from(user.name)[0]?.toUpperCase()}</span>
  // nothing to open: a picture, not a button that does nothing
  if (!onOpen) return <span role="img" className={`sp-account__avatar sp-account__avatar--static${className ? ` ${className}` : ''}`} aria-label={user.name} title={tip}>{face}</span>
  return (
    <button type="button" className={`sp-account__avatar${className ? ` ${className}` : ''}`} aria-label={user.name} title={tip} onClick={onOpen}>
      {face}
    </button>
  )
}
