/** Plan 5c: what spawn's left panel and headers need, as spawn draws them today (spawn 1.13.x) */
import { render, screen } from '@testing-library/react'
import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Account, AppHeader, DragCard, Rail, RailButton, SessionRow, Launcher, ListHead, PaneHead, SessionHeader, TopBar, UpdateButton, UsageBars, UsageRow } from '../src'
import { fireEvent } from '@testing-library/react'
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
    const { rerender } = render(<Account user={{ name: 'chan' }} title="a@b.c · 10:00 동기화" initial="c" signInLabel="로그인" onSignIn={() => {}} onOpen={() => {}} />)
    const b = screen.getByRole('button', { name: 'chan' })
    expect(b.getAttribute('title')).toBe('a@b.c · 10:00 동기화')
    expect(b.textContent).toBe('c')
    rerender(<Account user={{ name: 'chan', photo: 'https://x/p.png' }} signInLabel="로그인" onSignIn={() => {}} />)
    expect(document.querySelector('.sp-account__avatar img')!.getAttribute('referrerpolicy')).toBe('no-referrer')
  })
  it('signed in with nothing to open: a picture, not a button (nothing to press)', () => {
    render(<Account user={{ name: 'chan' }} initial="c" signInLabel="로그인" onSignIn={() => {}} />)
    expect(screen.queryByRole('button')).toBeNull()
    const pic = screen.getByRole('img', { name: 'chan' })
    expect(pic.className).toContain('sp-account__avatar--static')
    expect(rule(css('Account', 'account.css'), '.sp-account__avatar--static').cursor).toBe('default')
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

describe('SessionHeader (spawn: tabs, its rename field, the app-kept close, 원격 and the account, bare)', () => {
  it('order: words, spacer, tools, remote, lens, account, ×; bare: the head only, with its props', () => {
    render(<SessionHeader bare className="w-sess-head" title="C:/w" picture={<i />} name="n" nameTitle="더블클릭" branch="main" branchTitle="git 브랜치" project="p"
      tools={<b data-k="tools" />} remote={<b data-k="remote" />} lens={<b data-k="lens" />} account={<b data-k="acct" />} onClose={() => {}} closeLabel="세션 닫기" />)
    const head = document.querySelector('.sp-session-header__head')!
    expect(document.querySelector('.sp-session-header')).toBeNull()
    expect(head.className).toBe('sp-session-header__head w-sess-head'); expect(head.getAttribute('title')).toBe('C:/w')
    expect([...head.children].map(e => e.getAttribute('data-k') ?? e.className)).toEqual(['sp-session-header__pic', 'sp-session-header__name', 'sp-session-header__branch', 'sp-session-header__project', 'sp-session-header__spacer', 'sp-session-header__tools', 'remote', 'lens', 'acct', 'sp-session-header__close'])
    expect(screen.getByText('n').getAttribute('title')).toBe('더블클릭')
  })
  it('the app keeps the asking: its words, its name, a leave cancels', () => {
    const cancel = vi.fn(), close = vi.fn()
    render(<SessionHeader bare picture={null} name="n" closing onClose={close} onCloseCancel={cancel} closeLabel="세션 닫기" closeConfirmLabel="닫기" closeConfirmName="세션 닫기" closeConfirmHint="한 번 더" />)
    const x = screen.getByRole('button', { name: '세션 닫기' })
    expect(x.textContent).toBe('닫기'); expect(x.getAttribute('title')).toBe('한 번 더')
    fireEvent.mouseLeave(x); expect(cancel).toHaveBeenCalledTimes(1)
    fireEvent.click(x); expect(close).toHaveBeenCalledTimes(1)
  })
  it('the rename field: Enter keeps, Escape leaves', () => {
    const keep = vi.fn(), leave = vi.fn()
    render(<SessionHeader bare picture={null} name="n" rename={{ value: 'old', label: '세션 이름 바꾸기', maxLength: 40, onCommit: keep, onCancel: leave }} />)
    const f = screen.getByRole('textbox', { name: '세션 이름 바꾸기' }) as HTMLInputElement
    expect(f.value).toBe('old'); expect(f.maxLength).toBe(40)
    fireEvent.keyDown(f, { key: 'Escape' }); expect(leave).toHaveBeenCalled()
    fireEvent.keyDown(f, { key: 'Enter' }); expect(keep).toHaveBeenCalledWith('old')
  })
  it('tabs: the one in view keeps its name and branch; another selects, its × closes it alone', () => {
    const sel = vi.fn(), shut = vi.fn()
    render(<SessionHeader bare picture={null} name="a" branch="main" tabsLabel="세션 탭" tabs={[
      { id: 'a', on: true, picture: null, name: 'a', closeLabel: '탭 닫기' },
      { id: 'b', picture: null, name: 'b', mood: 'working', onSelect: sel, onClose: shut, closeLabel: '탭 닫기: b' }]} />)
    expect(screen.getByRole('tablist', { name: '세션 탭' })).toBeTruthy()
    const b = document.querySelector('[data-sid="b"]')!
    expect(b.className).toBe('sp-session-header__tab sp-session-header__tab--working')
    fireEvent.click(screen.getByRole('button', { name: '탭 닫기: b' })); expect(shut).toHaveBeenCalled(); expect(sel).not.toHaveBeenCalled()
    fireEvent.keyDown(b, { key: 'Enter' }); expect(sel).toHaveBeenCalled()
    expect(document.querySelector('.sp-session-header__tab--on .sp-session-header__branch')!.textContent).toBe('main')
  })
})

describe('AppHeader / TopBar (spawn: a head with no brand slot, a bar with a ref whose items never shrink)', () => {
  it('no brand: the actions start at the left; element props pass', () => {
    render(<AppHeader className="w-card w-head" data-x="h" actions={<button>a</button>} />)
    const h = document.querySelector('header.sp-app-header')!
    expect(h.querySelector('.sp-app-header__brand')).toBeNull(); expect(h.getAttribute('data-x')).toBe('h')
  })
  it('TopBar: a ref; never a scrollbar, items keep their size, the spacer takes the room', () => {
    const ref = React.createRef<HTMLDivElement>()
    render(<TopBar ref={ref} className="w-term-tabs"><span className="sp-top-bar__spacer" /></TopBar>)
    expect(ref.current!.className).toBe('sp-top-bar w-term-tabs')
    const c = css('AppHeader', 'app-header.css')
    expect(rule(c, '.sp-top-bar')).toMatchObject({ overflow: 'visible', 'min-width': '0', 'flex-shrink': '0' })
    expect(rule(c, '.sp-top-bar > *')['flex-shrink']).toBe('0')
    expect(rule(c, '.sp-top-bar > .sp-top-bar__spacer')).toMatchObject({ flex: '1 1 0', 'min-width': '0' })
  })
})

describe('Rail (spawn: the sessions column, the usage bars, element props on the buttons)', () => {
  it('a button: its own face, element props win over the label\'s', () => {
    render(<RailButton label="이름" title="이름 · 쉬는 중" aria-pressed={false} mood="idle" onClick={() => {}}><b>f</b></RailButton>)
    const b = screen.getByRole('button')
    expect(b.getAttribute('aria-label')).toBe('이름'); expect(b.getAttribute('title')).toBe('이름 · 쉬는 중')
    expect(b.getAttribute('aria-pressed')).toBe('false'); expect(b.querySelector('b')).not.toBeNull()
  })
  it('usage: two bars, the tone from 80/90 %, the numbers in the title; nothing without bars', () => {
    const { container } = render(<Rail label="r"><Rail.Sessions><i /></Rail.Sessions><Rail.Usage bars={[{ key: 'a', label: '5시간', value: 85 }, { key: 'b', label: '주간', value: null }]} /><Rail.Usage bars={[]} /></Rail>)
    const u = container.querySelectorAll('.sp-rail__usage')
    expect(u.length).toBe(1); expect(u[0].getAttribute('title')).toBe('5시간 85% · 주간 —')
    const bars = u[0].querySelectorAll('.sp-rail__bar')
    expect(bars[0].className).toBe('sp-rail__bar sp-rail__bar--warn'); expect((bars[0].firstChild as HTMLElement).style.height).toBe('85%')
    expect(bars[1].className).toBe('sp-rail__bar'); expect((bars[1].firstChild as HTMLElement).style.height).toBe('0%')
    expect(container.querySelector('.sp-rail__sessions > i')).not.toBeNull()
    const c = css('Rail', 'rail.css')
    expect(rule(c, '.sp-rail__sessions')).toMatchObject({ 'overflow-y': 'auto', 'min-height': '0', gap: '6px' })
    expect(rule(c, '.sp-rail__bar')).toMatchObject({ width: '3px', 'border-radius': '2px' })
  })
})

describe('SessionRow (spawn: the app may own the row; the × it keeps; slots for its own pill, tag and field)', () => {
  const base = { name: '로그인 고치기', mood: 'needs-you' as const, moodLabel: '확인 필요', picture: <img className="pic" alt="" /> }
  it('without onOpen the app owns the row: no role, no keys; element props and a ref pass', () => {
    const ref = React.createRef<HTMLDivElement>()
    render(<SessionRow {...base} ref={ref} data-sid="s1" className="w-row" />)
    const r = ref.current!
    expect(r.getAttribute('role')).toBeNull(); expect(r.getAttribute('tabindex')).toBeNull()
    expect(r.getAttribute('data-sid')).toBe('s1'); expect(r.className).toContain('w-row')
    expect(r.querySelector('.sp-session-row__head')!.firstElementChild!.className).toBe('pic')
  })
  it('the app\'s status, tag and rename field; a null status draws none', () => {
    const { container, rerender } = render(<SessionRow {...base} state={<b className="st" />} badge={<i className="tag" />} rename={<input className="sp-session-row__rename" />} />)
    const l1 = container.querySelector('.sp-session-row__line1')!
    expect([...l1.children].map(e => e.className)).toEqual(['sp-session-row__rename', 'tag', 'st'])
    rerender(<SessionRow {...base} state={null} nameTitle={null} />)
    expect(container.querySelector('.sp-pill')).toBeNull()
    expect(container.querySelector('.sp-session-row__name')!.getAttribute('title')).toBeNull()
  })
  it('controlled ×: each press calls onClose, the label stays unless a name is given, leaving cancels', () => {
    const onClose = vi.fn(), onCloseCancel = vi.fn()
    render(<SessionRow {...base} onClose={onClose} onCloseCancel={onCloseCancel} closing closeLabel="세션 닫기" closeConfirmLabel="닫기" closeConfirmName="세션 닫기" closeConfirmHint="한 번 더" />)
    const x = screen.getByRole('button', { name: '세션 닫기' })
    expect(x.textContent).toBe('닫기'); expect(x.getAttribute('title')).toBe('한 번 더')
    fireEvent.click(x); expect(onClose).toHaveBeenCalledTimes(1)
    fireEvent.mouseLeave(x); expect(onCloseCancel).toHaveBeenCalledTimes(1)
  })
  it('compact: the tick from the HP (faded when not known), the × in the dot\'s place only from keyboard focus', () => {
    const { container } = render(<SessionRow {...base} compact hp={1} hpFull onClose={() => {}} />)
    expect(container.querySelector('.sp-session-row__tick')!.className).toBe('sp-session-row__tick sp-session-row__tick--ok sp-session-row__tick--full')
    const c = css('SessionRow', 'session-row.css')
    expect(c).toContain('.sp-session-row--compact:is(:focus-visible, :has(.sp-session-row__close:focus-visible)) .sp-session-row__state > .sp-session-row__close')
    expect(c).not.toContain('__state:focus-within')
    expect(rule(c, '.sp-session-row__close:focus-visible')['outline-offset']).toBe('1px')
    expect(rule(c, '.sp-session-row--compact .sp-session-row__close:focus-visible')['outline-offset']).toBe('-2px')
  })
  it('detailed: titles on Lv, tool, branch, helpers, model; the meter and number carry the HP words', () => {
    render(<SessionRow {...base} lv={3} lvTitle="lv" tool="Codex" toolTitle="tool" branch="b" branchTitle="br" helpers={<img alt="" />} helpersTitle="h" hp={0.5} hpTitle="남은 50%" model="Opus" modelTitle="m" tokens="—" />)
    for (const [t, sel] of [['lv', '__lv'], ['tool', '__tool'], ['br', '__branch'], ['h', '__helpers'], ['m', '__model'], ['남은 50%', '__num']]) expect(document.querySelector(`.sp-session-row${sel}`)!.getAttribute('title')).toBe(t)
    expect(screen.getByRole('meter').getAttribute('title')).toBe('남은 50%')
  })
})
