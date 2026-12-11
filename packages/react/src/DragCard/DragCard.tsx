import React from 'react'

export interface DragCardProps {
  picture: React.ReactNode
  label: string
  /** The pointer, in px */
  x: number
  y: number
}

/** A small card of the session that follows the pointer off the list: 14px right of it and 10px below (spawn) */
export function DragCard({ picture, label, x, y }: DragCardProps) {
  return <div className="sp-drag-card" aria-hidden="true" style={{ left: x + 14, top: y + 10 }}>{picture}<span>{label}</span></div>
}
