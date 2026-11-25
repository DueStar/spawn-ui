# Docs redesign: the site wears spawn's own window

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use `- [ ]`.

**Goal:** the docs site stops looking like Starlight and looks and behaves like the spawn app window: its top bar with view tabs, its left panel of rows, its 40px header over a reading column, its text-size step, its quiet motion. Content, routing, i18n (ko `/`, en `/en/`) and search stay Starlight's.

**Architecture:** Starlight component overrides (`Header`, `Sidebar`, `PageFrame`, `TwoColumnContent`, `PageTitle`, `ContentPanel`, `Footer`) as Astro files in `apps/docs/src/components/overrides/`, laid out with spawn's measures and drawn with spawn-ui's CSS classes (`sp-*`) and tokens. Interactive bits (text size, language, the page's table of contents) are small React islands built from `@spawn-ui/react`. `site.css` holds the frame only; no Starlight look survives (its `--sl-*` colours mapped to tokens for whatever stays inside content).

**Spec:** the owner: "문서 사이트가 너무 구려 … spawn 실제 서비스와 사이트가 너무 달라서 이질감 … 구현방식이 너무나 다르고, 인터랙션도 너무나 달라 … paseo의 느낌을 가져온다음에 조금 고쳤지? 그런걸 참고해." Reference: spawn 1.10.14's window (`tests/visual/.regress/base-1.10.14/shots/chat-1440x900.png` in spawn).

## Global constraints

- spawn's measures: top bar `--head-h` 44px; left panel `--side-w` 300px on `--side-bg` with a right hairline; page header `--sess-bar-h` 40px; reading column `--read-w` 840px with 32px sides (16px under 900px, as spawn's `@container`).
- spawn's colour rules: three greys; yellow only for the chosen thing (the chosen page row's mark), never decoration; hairlines `--line`.
- Only spawn-ui classes and tokens draw the frame; no new colours, no Starlight palette.
- Keyboard: every control reachable; focus ring `2px solid var(--ink-2)`; Ctrl/⌘ `=` `-` `0` change the text step as in spawn (and the preview's own step stays).
- Narrow (< 900px): the left panel folds behind a button in the top bar (an overlay panel, Esc closes), as spawn folds to its rail.
- Korean and English pages both; every label translated.
- Work on branch `feat/docs-redesign` in spawn-ui. No push or Pages deploy without the owner's go.

## Review focus

1. Search (Pagefind) still opens and finds pages from the new top bar, in both languages.
2. Language switch keeps the same page (`/components/actions/button/` ↔ `/en/components/actions/button/`).
3. Mobile: no sideways scroll at 390px; the folded panel traps nothing and Esc returns focus.
4. Long sidebar groups (컴포넌트, 100+ pages) scroll inside the panel; the current page row is scrolled into view on load.
5. Text step persists across pages (localStorage `spawn-ui-docs-text`) and never applies twice to previews.

---

### Task 1: The frame — top bar, left panel, page header, reading column

**Files:** Create `apps/docs/src/components/overrides/{Header,Sidebar,PageFrame,TwoColumnContent,PageTitle,ContentPanel,Footer}.astro`, `apps/docs/src/lib/nav.ts`; Modify `astro.config.mjs` (components), `src/styles/site.css`; Test `apps/docs/test/frame.test.ts` (reads the built `dist/` HTML)

**Interfaces — Produces:** `sections(sidebar): { key: 'start' | 'tokens' | 'components' | 'releases', label, href, current: boolean, groups }[]` in `nav.ts` — the top-level sidebar groups become the top bar's tabs; the left panel lists only the current tab's groups.

- [ ] Test (built HTML of `/components/actions/button/` and `/en/tokens/color/`): one `header.dsx-head` with a `nav` of 4 tab links, the current one `aria-current="page"`; one `aside.dsx-side` holding only the current section's links, the current page's row `aria-current="page"`; a `.dsx-bar` (page header) holding the `h1` and the page's path in mono; `main .dsx-read` the content; no `.right-sidebar` (Starlight's TOC column) and no Starlight `.sl-markdown-content` colours left in `site.css` overrides. RED, implement, GREEN.
- [ ] Measures from site.css: head 44, side 300, bar 40, read 840 — asserted from the CSS text (as spawn-ui's own CSS tests).
- [ ] Commit `feat(docs): the site's frame is spawn's window`.

### Task 2: Top bar controls — search, text step, language, GitHub

**Files:** Create `apps/docs/src/components/TopControls.tsx` (island); Modify `Header.astro`; Test `apps/docs/test/controls.test.tsx`

- [ ] Search: Starlight's `Search` component inside the bar, restyled as spawn's search field (`sp-search` look), `Ctrl+K` / `/` opens it.
- [ ] Text step: `TextSizeControl` (− 100% +) sets `:root.ts-N` like spawn; Ctrl/⌘ `=` `-` `0`; kept in localStorage `spawn-ui-docs-text`; previews keep their own step on top.
- [ ] Language: `SegmentedControl` xs 한 / EN, links to the same page in the other locale.
- [ ] GitHub: `IconButton` with its name.
- [ ] Tests: text step keys and persistence; language hrefs for 3 pages; each control named. RED → GREEN. Commit `feat(docs): spawn's top-bar controls`.

### Task 3: Page header and table of contents

**Files:** Create `apps/docs/src/components/PageToc.tsx`; Modify `PageTitle.astro`
- [ ] The page header shows the title, the path (mono, like a branch) and on the right a `Menu` "이 페이지" / "On this page" listing the h2/h3 anchors (Starlight's headings), plus 이전 / 다음 as `IconButton`s.
- [ ] Tests: menu lists the page's headings and moves focus to the anchor. Commit.

### Task 4: Narrow window, motion, polish

- [ ] < 900px: panel folds; a `IconButton` in the bar opens it as an overlay (`sp-panel-in`), Esc closes and returns focus; no sideways scroll at 390px (Playwright check over 5 pages).
- [ ] Current row scrolled into view; group heads like spawn's list head; hover/chosen tints like spawn's rows; transitions 120–180ms, none under reduced motion.
- [ ] Screenshots (1440, 1100, 390) of 소개, 버튼, 색, 컴포저 to `docs/shots/redesign/` for the owner, next to the Starlight ones. Commit.

### Task 5: Review and hand-over
- [ ] Docs tests + build green; links check (every sidebar link resolves in both locales).
- [ ] Final review (opus, foreground), fixes RED→GREEN, minors to `docs/ISSUES.md`.
- [ ] Show the owner the screenshots; deploy to Pages only on their go.
