import React from 'react'

export interface PaneHeadProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'className' | 'children'> {
  /** The pane in view */
  on?: boolean
  /** Its SessionHeader */
  children: React.ReactNode
  /** A button at its end (more) */
  more?: React.ReactNode
  className?: string
}

/** One pane's head in the split view: a session header between hairlines. Takes a ref and any element props
 *  (spawn: its width as a flex basis, the slide's transform, the press that drags the pane) */
export const PaneHead = React.forwardRef<HTMLDivElement, PaneHeadProps>(function PaneHead({ on, children, more, className, ...rest }, ref) {
  return <div ref={ref} className={`sp-pane-head${on ? ' sp-pane-head--on' : ''}${className ? ` ${className}` : ''}`} {...rest}>{children}{more}</div>
})
