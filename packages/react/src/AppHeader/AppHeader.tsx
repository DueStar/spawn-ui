import React from 'react'

export interface AppHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, 'className' | 'children'> {
  /** The wordmark (left out: the actions start at the left, as spawn's 업무 모드) */
  brand?: React.ReactNode
  actions?: React.ReactNode
  windowControls?: React.ReactNode
  /** mac leaves room at the left for the traffic lights */
  platform?: 'win' | 'mac'
  className?: string
}

/** The window's head: drags the window; its buttons do not */
export function AppHeader({ brand, actions, windowControls, platform = 'win', className, ...rest }: AppHeaderProps) {
  return (
    <header className={`sp-app-header${platform === 'mac' ? ' sp-app-header--mac' : ''}${className ? ` ${className}` : ''}`} {...rest}>
      {brand && <span className="sp-app-header__brand">{brand}</span>}
      {actions}
      {windowControls}
    </header>
  )
}

export interface TopBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'className'> {
  children: React.ReactNode
  className?: string
}

/** The bar over the right side (the views, the text size, the window's buttons). Its items never shrink (the app
 *  drops words to icons when it is narrow); a `sp-top-bar__spacer` takes the free room; a menu may hang below it */
export const TopBar = React.forwardRef<HTMLDivElement, TopBarProps>(function TopBar({ children, className, ...rest }, ref) {
  return <div ref={ref} className={`sp-top-bar${className ? ` ${className}` : ''}`} {...rest}>{children}</div>
})
