# @spawn-ui/react

## 0.5.0

- DragCard: 14px right of and 10px below the pointer by its own left/top (spawn's place), no transform (plan 5c).
- ListHead: each mode's tooltip (`labels.compactTitle`, `labels.detailTitle`), as spawn's list head has them.
- Launcher: `newTitle`, `newIcon` and `alts` (each with the app's own icon, label and tooltip) for spawn's three buttons beside the main one; the alt button inherits its font and spaces an icon and words by 6px, as spawn's.
- UpdateButton: `icon`, `title`, `name` and `className`: the app's glyph, its longer tooltip, a name that says more than the words shown.
- Account: `title`, `initial` and `signInTitle` (spawn's tooltips, its letter as written); the photo sends no referrer (Google's avatars). Signed in with no `onOpen`: a picture (`role="img"`, `.sp-account__avatar--static`), not a button that does nothing.
- UsageRow (new): spawn's one limit row — 0–100, `undefined` on its way (the bar takes the row and shimmers), `null` never heard (a dash); a small %, the bar at least 2 %, the reset as given with its tooltip. UsageBars: `children` (rows), `accounts` (tighter columns), `idleLabel`, `as="section"` and any element props (the opener's); the shimmer at spawn's 10 %.
- PaneHead: takes a ref and any element props (spawn: its width, the slide's transform, the press that drags the pane).
- UpdateButton: `icon={null}` shows the words only.
- SessionHeader as spawn's: `bare` (the head only, any element props), `tabs` (two or more: the tab row; the one in view keeps the name and branch), `rename` (its own field), `remote` and `account` (in spawn's order: tools → 원격 → flip → account → ×), `nameTitle`, `branchTitle`, `closeTitle`, an app-kept `closing` with `onCloseCancel` and `closeConfirmName`; the tools' gap 2px and 6px after, the container only while the tools are in, the mid-bar line only for the head's own words.
- SessionRow: spawn's structure — the picture is the first column itself (no holder), a ref and element props (without `onOpen` the app owns the row's click and keys), slots for the app's status (`state`, null: none), a `badge` and a `rename` field, `nameTitle`, titles on Lv/tool/branch/helpers/model, the HP words on the meter and the number, a controlled × (`closing`, `onCloseCancel`, `closeConfirmName`), `hop`; the compact × shows from keyboard focus only (:focus-visible), the tools' ring sits outside (1px).
- Rail: `Rail.Sessions` (the scrolling column), `Rail.Usage` (two thin bars, 80/90 % tones); RailButton takes children as its face and element props (title, aria-pressed) that win over the label's.
- AppHeader: `brand` optional, element props. TopBar: a ref, element props, never shrinking items and a `sp-top-bar__spacer`, overflow visible (a menu hangs below).
- Launcher: its focus ring 1px outside, as spawn's buttons have it.

## 0.4.5

### Patch Changes

- Button link: as spawn's chat link button — its words wrap, it may shrink in a row, and a disabled one keeps its colour.

## 0.4.4

### Patch Changes

- Button sm (a card's buttons): disabled fades to 0.5, as spawn's card buttons do (it was settings' 0.45).

## 0.4.3

### Patch Changes

- Each icon from its own Phosphor module, never the package's index (which loads all 3000+ icons: a test in spawn importing one chat part went from 1 s to 15 s+). Nothing drawn changes.

## 0.4.2

### Patch Changes

- Meter: fills to the exact value (37.5 % stays 37.5 %, as spawn's HP bar draws it) and takes a `title` (spawn shows the context left on hover).

## 0.4.1

### Patch Changes

- Tag: `whole` draws the word whole, with no truncating span (spawn's 이어하기 badges kept every edge pixel).

## 0.4.0

### Minor Changes

- spawn · chat: Prose, CodeBlock, MdDoc, UserMessage, TurnHead and TurnFoot, ThinkingRow and LiveBubble, WorkingLine and JumpPill, ToolRow, ShellRow, DiffBlock, AnswerCard with PermissionBody, QuestionBody and PlanBody, Composer, ControlRow (ControlItem, ControlSep), FileChip, ImageChip, SuggestionList, LinkCard, AgentChip, SidePanel, Lightbox.

## 0.3.0

### Minor Changes

- spawn · sessions: SessionRow, SessionPicture, Rail and RailButton, ListHead, Launcher, Account, SessionHeader, PaneHead, AppHeader and TopBar, ResizeHandle, DragCard, DropZone, QueueStrip, UpdateButton, TextSizeControl, UsageBars, and the useConfirm hook. spawn · game: PokemonSprite, TierLabel (with TIER_WORDS), TypeTag (POKEMON_TYPES), MonCell, DexStrip, StatTile, WildRow, CatchToast, LeaderboardRow, LogRow and LogDay, StepCount, DexDetailCard, PatchNotes. Also: Tag tones badge and run, Meter full, SegmentedControl size xs.

## 0.2.0

### Minor Changes

- Containers: Card, Notice, EmptyState, Banner, ListRow, Toolbar, TextInput, SearchField, FindBar, Dialog, Menu, Tooltip, Tabs (with TabPanel); the scrollbar utility (`sp-scroll--0|6|8|10`); PortalProvider, so popups open where a preview's text size reaches them.

## 0.1.0

### Minor Changes

- First release, stage one: Icon, VisuallyHidden (foundations); Button, IconButton, SegmentedControl, Switch, Checkbox, RadioGroup (actions); StatusDot, Tag, Pill, Badge, Meter (status). Every stylesheet is checked against spawn's rules (yellow, weights, radii, focus ring, reduced motion).

### Patch Changes

- Updated dependencies
  - @spawn-ui/tokens@0.1.0
