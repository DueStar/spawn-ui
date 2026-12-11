# Plan 5c: spawn takes spawn-ui in — left panel and headers

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use `- [ ]`.

**Goal:** the left panel (session rows, folded rail, list head, launcher, usage bars, account) and the headers (app top bar, session header, split-pane head, update button, resize handle, drag card) are drawn by `@spawn-ui/react` components instead of spawn's own markup and CSS. **Nothing on screen changes and nothing behaves differently.**

**Architecture:** as 5a/5b. For each part: compare spawn-ui's component with spawn's markup today; where they differ, spawn is right — change spawn-ui (new `@spawn-ui/react` version, `npm pack`, new tarball in spawn's `vendor/spawn-ui/`, `npm i -D`); then swap spawn's markup for the component, delete the spawn CSS it no longer uses, move harness selectors from spawn's old classes to roles or `data-` hooks in the same commit, and run the regression set.

**Spec:** the owner's words for stage 5 — "Spawn 앱의 모양이 바뀌거나 기능충돌이 일어나거나 버그가 있으면 안돼. 꼼꼼히 진행해줘." and 2026-12-11 "5c로 가자".

## Global constraints

- **Nothing visible changes.** `npx vite build`, then
  `node tests/visual/regress.mjs --out tests/visual/.regress/5c-<part> --compare tests/visual/.regress/base-1.13.0-e64c503 --also tests/visual/.regress/base-1.13.0-e64c503-b`
  → 0 differing pictures, or only edge anti-aliasing confirmed by zooming the diff (as in 5b segments: record the count and why in the ledger). Any shape, size or colour difference is a stop.
- **Nothing behaves differently.** No flow that passes in the base fails after (the base's own failures are listed in its `flows.json`, not counted). `tsc` and the full vitest stay green.
- spawn's look wins; fixes go into spawn-ui. spawn-ui stays on branches, no push, no Pages deploy, no npm publish without the owner.
- spawn work on branch `feat/spawn-ui-5c` from main; never `chat-view`; no push or release without "푸시해".
- One part per commit in spawn (and its spawn-ui version bump just before it), so any part can be reverted alone.
- Ends with a local test build (`npm run pack`) for the owner, and a STATUS note with before → after numbers (spawn CSS lines and bytes, `dist/assets` size, tests, pictures compared).

## What changed since the components were written (read before each part)

The spawn-ui components were made from spawn 1.10.x (plan 3). spawn has grown since; these are known gaps, and each part's first step is to find more:

- **SessionHeader**: spawn's has session tabs (`tabs`, `activeTab`, `onTab`, `onTabClose`), the split pane's × (`paneClose`), `account`, `remote` (1.13.x 원격 pill), `renameValue`, the close confirm (`closing`). spawn-ui's has `picture, name, project, branch, tools, lens, onRename, renaming, onClose, closeLabel`. Extend spawn-ui; keep spawn's markup order (chat tools → 원격 → flip → account → ×).
- **SessionRow**: buttons inside a `role="button"` row (ISSUES: nested-interactive) — keep spawn's structure for now (changing it moves focus order and the harness); note it, do not fix it here. ListRow trash 3px / title width 5px (ISSUES) must match spawn first.
- **Rail**: spawn's folded rail has two vertical usage bars (`.w-rail-usage`) that spawn-ui lacks (ISSUES) — add them.
- **UsageBars**: loading light .12 vs spawn .10; spawn hides % and reset while loading and widens the bars (ISSUES).
- **Account**: a signed-in account with no `onOpen` renders a button that does nothing (ISSUES) — render it as text then.
- **TextSizeControl**: spawn-ui's opens through `Menu` (Base UI portal, focus handling) — that is plan 5f's risk. **Move TextSizeControl to 5f**; 5c leaves spawn's own menu.
- **QueueStrip** is the chat composer's strip: it is chat, **move it to 5e**.
- **DropZone**: announce through a live region present before the words (ISSUES) — fix in spawn-ui as part of its swap.
- **Launcher**: its icons stay spawn's (Phosphor via `src/components/Icons.tsx`); magnifier 13px.

## Order (lowest risk first) — one task per part

Each task has the same steps:

- [ ] **Read**: spawn's markup and CSS for the part (file and line ranges below; find every class the part uses with `grep -n 'w-<name>' src/**/*.css src/**/*.tsx`), the spawn-ui component and its CSS, and the harness flows that touch it (`grep -n '<class>' tests/visual/shots.mjs`). Write the differences into the ledger (markup, props, CSS values, states: hover, focus ring, disabled, compact/widget, `ts-*` text steps, 업무 모드, mac).
- [ ] **spawn-ui**: make the component match (tests in spawn-ui first: a render test for each new prop/state, RED → GREEN), bump `@spawn-ui/react` (0.4.5 → 0.5.0 for the first 5c part, then patch versions), update its docs page, `npm run build`, `npm pack -w @spawn-ui/react`.
- [ ] **spawn**: new tarball into `vendor/spawn-ui/` (remove the old one; update `vendor/spawn-ui/README.md` and the install test), `npm i -D` it; swap the markup; delete the dead CSS; move harness selectors; `tsc`, vitest.
- [ ] **Prove**: build, regress `--compare` as above; open the diff folder if anything differs; ledger the result.
- [ ] **Commit** spawn: `refactor(ui): <part> from spawn-ui (same look)`; spawn-ui: `feat(<component>): what spawn needs for 5c (<version>)`.

| # | Part | spawn today | spawn-ui | Notes |
|---|---|---|---|---|
| 1 | DragCard | `src/Widget.tsx` (`deck-drag` card while dragging a session out) | `DragCard` | small, one place |
| 2 | ListHead | `src/Widget.tsx` list header (`간략 / 상세`, `>_`, `+`) | `ListHead` | the segment is already spawn-ui's (5b) |
| 3 | Launcher | `src/Widget.tsx` (새로운 세션 시작하기 row + folder / worktree / board icons) | `Launcher` | icons stay spawn's |
| 4 | UpdateButton | `src/Widget.tsx` `w-update` (also `SystemPage.tsx`, `QaPage.tsx`) | `UpdateButton` | its states: available, downloading, ready |
| 5 | Account | `src/components/AccountLimits.tsx`, `AccountSwitch.tsx`, `w-acct` | `Account` | ISSUES: no-op button |
| 6 | UsageBars | the usage card at the top of the left panel | `UsageBars` | loading light/width (ISSUES) |
| 7 | PaneHead | split view pane heads in `src/Widget.tsx` (`w-split-tools`) | `PaneHead` | PaneHead is the wrapper only; the SessionHeader inside it stays as it is until 9 |
| 8 | ResizeHandle | `src/Widget.tsx` side panel and changes-panel handles | `ResizeHandle` | keyboard: arrows resize; drag; double-click resets — check each in flows `side-resize`, `chat-changes` |
| 9 | SessionHeader | `src/components/SessionHeader.tsx` (+ `src/deck/DeckApp.tsx` uses `w-sess-head`) | `SessionHeader` | the biggest prop gap (above); flows `session-tabs`, `chat-flip`, `remote-chip`, `accounts`, `keyboard` |
| 10 | AppHeader | `src/Widget.tsx` top bar (세션 / 도감 / 박스 / 상점 / 기록 / 랭킹, window buttons, text size, widget toggle) | `AppHeader` | mac variant (`-mac` surfaces); TextSizeControl stays spawn's inside it |
| 11 | Rail | `src/Widget.tsx` folded rail | `Rail` | add the two vertical usage bars first |
| 12 | SessionRow | `src/Widget.tsx` session rows (간략 / 상세 / widget) | `SessionRow` (+ `ListRow`) | last: most flows (`keyboard`, `session-order`, `box-drag`, `deck-drag-out`, `tabs-gone`, `quick-jump`); keep the nested-button structure |

Moved out of 5c: TextSizeControl → 5f (it is a Menu), QueueStrip → 5e (it is chat), ResizeHandle → a step of its own after 5c (2026-12-12).

ResizeHandle, why: the gap is how it behaves, not how it looks. spawn's side edge sets the width from the pointer's place, paints it live outside React state, clamps it to the window, steps 16px and puts it back on cancel; the split view's PaneEdge works in fractions and catches on the even split (snapEdge). spawn-ui's is a controlled value moved by the pointer's travel between fixed bounds. Mapping one onto the other would change how a drag feels, which the pixel compare cannot see. Its own step: spawn-ui learns the app's model first (a position mode, a snap callback), proven by the flows `side-resize` and the split-view pane flows.

## Review focus

1. A spawn-ui CSS rule that is not `sp-`-scoped and would restyle spawn (the drift guard test from 5a must stay green with every new version).
2. Focus order and keyboard: Tab order through the header and the left panel is the same before and after (flow `keyboard`, `focus-rings`, `hit-areas`).
3. Widget mode and 업무 모드: the rows and headers there are the same components with other props — shoot both.
4. The base's known failing flows (`chat-flip`, `keyboard` 상세/간략 strict-mode, `seg-hover`, `chat-find`, …) are not hidden by moving selectors: a selector move must not make a failing flow pass by accident or skip its check.
5. Bundle: `dist/assets` CSS should shrink as spawn's rules go; JS may grow a little. Record both.

## Before Task 1

- [ ] The base: `tests/visual/.regress/base-1.13.0-e64c503` and `-b` (two runs of main e64c503, shot 2026-12-11). Compare them with each other first: 0 differing pictures, or note which screens jitter.
- [ ] spawn: `git switch -c feat/spawn-ui-5c` from main.
- [ ] spawn-ui: work on `feat/5c` from main (this plan's branch merges first).
