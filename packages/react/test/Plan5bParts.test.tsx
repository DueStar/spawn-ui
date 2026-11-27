/** Plan 5b: what spawn's HP bar and settings switch need from Meter and Switch, so they draw to the pixel */
import { fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Meter, Switch } from '../src'

describe('Meter for spawn\'s HP bar', () => {
  it('fills to the exact value, not a rounded one (spawn draws 37.5 % as 37.5 %)', () => {
    render(<Meter kind="hp" value={0.375} label="h" />)
    const fill = screen.getByRole('meter').querySelector('.sp-meter__fill') as HTMLElement
    expect(fill.style.width).toBe('37.5%')
  })
  it('takes a hover text (spawn shows the context left on hover)', () => {
    render(<Meter kind="hp" value={0.5} label="남은 컨텍스트 50%" title="남은 컨텍스트 50%" />)
    expect(screen.getByRole('meter').getAttribute('title')).toBe('남은 컨텍스트 50%')
  })
})

describe('Switch inside a row\'s label (spawn\'s settings)', () => {
  it('a click on the row\'s words turns it on once; a click on the switch itself, once', () => {
    const on = vi.fn()
    render(<label><span>링크 미리보기</span><Switch label="링크 미리보기" checked={false} onCheckedChange={on} /></label>)
    fireEvent.click(screen.getByText('링크 미리보기'))
    expect(on.mock.calls).toEqual([[true]])
    on.mockClear()
    fireEvent.click(screen.getByRole('switch'))
    expect(on.mock.calls).toEqual([[true]])
  })
  it('disabled: the row\'s words do nothing either', () => {
    const on = vi.fn()
    render(<label><span>자동 정렬</span><Switch label="자동 정렬" checked onCheckedChange={on} disabled /></label>)
    fireEvent.click(screen.getByText('자동 정렬'))
    expect(on).not.toHaveBeenCalled()
  })
})
