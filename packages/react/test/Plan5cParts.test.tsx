/** Plan 5c: what spawn's left panel and headers need, as spawn draws them today (spawn 1.13.x) */
import { render, screen } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'
import { DragCard, ListHead } from '../src'
import { css, rule } from './css'

describe('DragCard (spawn Widget.tsx: left x + 14, top y + 10, no transform)', () => {
  it('sits 14px right of and 10px below the pointer, by its own left/top', () => {
    render(<DragCard picture={<i />} label="로그인 고치기" x={100} y={50} />)
    const d = document.querySelector('.sp-drag-card') as HTMLElement
    expect(d.style.left).toBe('114px')
    expect(d.style.top).toBe('60px')
    expect(rule(css('DragCard', 'drag-card.css'), '.sp-drag-card').transform).toBeUndefined()
  })
})

describe('ListHead (spawn Widget.tsx list head)', () => {
  it('each mode keeps its tooltip', () => {
    render(<ListHead mode="detail" onMode={() => {}} labels={{ compact: '간략', detail: '상세', group: '목록 보기', compactTitle: '한 줄씩 (많이 보기)', detailTitle: '이름·상태·컨텍스트·모델까지' }} />)
    expect(screen.getByRole('button', { name: '간략' }).getAttribute('title')).toBe('한 줄씩 (많이 보기)')
    expect(screen.getByRole('button', { name: '상세' }).getAttribute('title')).toBe('이름·상태·컨텍스트·모델까지')
  })
})
