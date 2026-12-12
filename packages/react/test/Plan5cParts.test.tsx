/** Plan 5c: what spawn's left panel and headers need, as spawn draws them today (spawn 1.13.x) */
import { render, screen } from '@testing-library/react'
import React from 'react'
import { describe, expect, it } from 'vitest'
import { Account, DragCard, Launcher, ListHead, PaneHead, UpdateButton, UsageBars, UsageRow } from '../src'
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

describe('Launcher (spawn: the main button\'s tooltip and icon, three buttons beside it with the app\'s icons)', () => {
  it('alts in order, each named and with its tooltip; the main one titled; spawn\'s alt font (inherit, gap 6; its 14px only sized words the icon-only alts never hold)', () => {
    const hit: string[] = []
    render(<Launcher newLabel="새로운 세션 시작하기" newTitle="문서 폴더에서 새 Claude 세션" newIcon={<i data-x="plus" />} onNew={() => hit.push('new')}
      alts={[{ label: '다른 폴더에서 새 세션', icon: <i />, onClick: () => hit.push('folder') }, { label: '작업 폴더 나눠서 새 세션', title: '긴 설명', icon: <i />, onClick: () => hit.push('tree') }, { label: '예전 세션 이어하기', title: '예전 세션 골라서 이어하기', icon: <i />, onClick: () => hit.push('resume') }]} />)
    const main = screen.getByRole('button', { name: '새로운 세션 시작하기' })
    expect(main.getAttribute('title')).toBe('문서 폴더에서 새 Claude 세션')
    expect(main.querySelector('[data-x="plus"]')).not.toBeNull()
    const alts = [...document.querySelectorAll('.sp-launcher__alt')] as HTMLElement[]
    expect(alts.map(a => a.getAttribute('aria-label'))).toEqual(['다른 폴더에서 새 세션', '작업 폴더 나눠서 새 세션', '예전 세션 이어하기'])
    expect(alts.map(a => a.getAttribute('title'))).toEqual(['다른 폴더에서 새 세션', '긴 설명', '예전 세션 골라서 이어하기'])
    alts[1].click(); main.click()
    expect(hit).toEqual(['tree', 'new'])
    expect(rule(css('Launcher', 'launcher.css'), '.sp-launcher__alt')).toMatchObject({ gap: '6px', font: 'inherit', width: '30px' })
  })
})

describe('UpdateButton (spawn: its own glyphs, a tooltip with the versions)', () => {
  it('the app\'s icon and tooltip; the words stay the name', () => {
    render(<UpdateButton state="available" label="업데이트" icon={<i data-x="down" />} title={'업데이트 · 1.13.0 → 1.13.1'} onClick={() => {}} />)
    const b = screen.getByRole('button', { name: '업데이트' })
    expect(b.getAttribute('title')).toBe('업데이트 · 1.13.0 → 1.13.1')
    expect(b.querySelector('[data-x="down"]')).not.toBeNull()
  })
  it('a name that says more than the words', () => {
    render(<UpdateButton state="ready" label="재시작" name="재시작해서 적용" onClick={() => {}} />)
    expect(screen.getByRole('button', { name: '재시작해서 적용' }).textContent).toBe('재시작')
  })
  it('icon null: words only', () => {
    render(<UpdateButton state="available" label="업데이트" icon={null} onClick={() => {}} />)
    expect(screen.getByRole('button', { name: '업데이트' }).querySelector('svg')).toBeNull()
  })
})

describe('Account (spawn: its tooltips, the letter as written, a Google photo without a referrer)', () => {
  it('signed in: the given tooltip and letter; the photo sends no referrer', () => {
    const { rerender } = render(<Account user={{ name: 'chan' }} title="a@b.c · 10:00 동기화" initial="c" signInLabel="로그인" onSignIn={() => {}} />)
    const b = screen.getByRole('button', { name: 'chan' })
    expect(b.getAttribute('title')).toBe('a@b.c · 10:00 동기화')
    expect(b.textContent).toBe('c')
    rerender(<Account user={{ name: 'chan', photo: 'https://x/p.png' }} signInLabel="로그인" onSignIn={() => {}} />)
    expect(document.querySelector('.sp-account__avatar img')!.getAttribute('referrerpolicy')).toBe('no-referrer')
  })
  it('signed out: the sign-in tooltip', () => {
    render(<Account signInLabel="로그인" signInTitle="Google로 로그인" onSignIn={() => {}} />)
    expect(screen.getByRole('button', { name: '로그인' }).getAttribute('title')).toBe('Google로 로그인')
  })
})

describe('UsageRow / UsageBars (spawn\'s Limit and its cards)', () => {
  it('a number: rounded, a small %, the bar at least 2 %, the reset as given with its tooltip', () => {
    render(<UsageRow label="5시간" value={0.4} reset="↻ 16:20" resetTitle="리셋 시각" />)
    expect(document.querySelector('.sp-usage__pct')!.innerHTML).toBe('0<small>%</small>')
    expect((document.querySelector('.sp-meter__fill') as HTMLElement).style.width).toBe('2%')
    const r = document.querySelector('.sp-usage__reset')!
    expect(r.textContent).toBe('↻ 16:20'); expect(r.getAttribute('title')).toBe('리셋 시각')
  })
  it('null: never heard, a dash, no shimmer; undefined: on its way, the bar the whole row', () => {
    const { rerender } = render(<UsageRow label="주간" value={null} reset={null} />)
    expect(document.querySelector('.sp-usage__row--none .sp-usage__pct')!.textContent).toBe('—')
    rerender(<UsageRow label="주간" value={undefined} />)
    expect(document.querySelector('.sp-usage__row--loading')).not.toBeNull()
    const c = css('UsageBars', 'usage-bars.css')
    expect(rule(c, '.sp-usage__row--loading .sp-meter')['grid-column']).toBe('2 / -1')
    expect(rule(c, '.sp-usage__pct small')).toMatchObject({ font: 'inherit', margin: '0' })
  })
  it('the card: a section with the opener\'s props, the accounts\' columns, the idle word before the hint', () => {
    const { rerender } = render(<UsageBars as="section" accounts role="button" tabIndex={0} data-opens="usage" aria-label="사용량 자세히 보기"><UsageRow label="5시간" value={10} /></UsageBars>)
    const s = document.querySelector('section.sp-usage.sp-usage--accounts')!
    expect(s.getAttribute('data-opens')).toBe('usage'); expect(s.getAttribute('role')).toBe('button')
    expect(rule(css('UsageBars', 'usage-bars.css'), '.sp-usage--accounts')['grid-template-columns']).toBe('minmax(30px, max-content) minmax(0, 1fr) 32px 46px')
    rerender(<UsageBars as="section" idle="세션을 열면 보여요" idleLabel="사용량" />)
    expect([...document.querySelector('.sp-usage--idle')!.children].map(e => e.className)).toEqual(['sp-usage__label', 'sp-usage__hint'])
  })
})

describe('PaneHead (spawn: a ref, its width, the slide, the press)', () => {
  it('passes the ref, style and handlers to its element', () => {
    const ref = React.createRef<HTMLDivElement>()
    let pressed = 0
    render(<PaneHead ref={ref} on className="w-pane-head lifted" style={{ flex: '0 0 50.0000%' }} onPointerDown={() => { pressed++ }}><span>s</span></PaneHead>)
    expect(ref.current!.className).toBe('sp-pane-head sp-pane-head--on w-pane-head lifted')
    expect(ref.current!.style.flex).toBe('0 0 50%')
    ref.current!.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
    expect(pressed).toBe(1)
  })
})
