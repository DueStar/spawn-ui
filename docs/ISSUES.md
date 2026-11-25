# 모아 둔 문제 (나중에 하나씩)

리뷰에서 미뤄 둔 것과, 사장님이 정해야 할 것. 고치면 줄을 지우고 커밋에 적어요. 각 줄의 출처는 `docs/plans/*.ledger.md`.

## 정해 주실 것

- [ ] **비활성 글자가 잘 안 읽혀요.** spawn 그대로 0.45/0.5로 흐리게 두었더니 명암이 약 1.9:1이에요(기준 3:1). 더 읽히게 바꾸면 spawn 화면도 달라져요. (plan 1)
- [ ] **찾기 바의 화살표 모양.** spawn은 글자 ↑↓, spawn-ui는 Phosphor 아이콘. 적용할 때 어느 쪽으로 맞출지. (plan 2, Task 4)
- [ ] **검색칸 돋보기 크기.** spawn 13px, spawn-ui는 아이콘 규칙(12/14/16) 때문에 12px. (plan 2 review)

## 접근성

- [ ] 질문 카드 선택지: spawn은 그냥 버튼 줄, spawn-ui는 키보드로 고를 수 있게 동그라미·네모 표시가 있는 줄이에요. 적용할 때 표시를 그릴지 정하기. (plan 4, Task 5)
- [ ] 일하는 줄의 멈추기 버튼: spawn 26px, spawn-ui Button xs 24px. (plan 4, Task 2)

- [ ] 세션 탭의 × 버튼들이 `role="tablist"` 안에서 Tab 이동에 끼어들어요(안 보이는 탭 것까지). `tabIndex={-1}` + Delete 키로, 또는 목록 밖으로. (plan 2 review)
- [ ] 메뉴 제목이 `role="menu"` 안의 그냥 `div`라 화면 읽기에서 빠져요. `Menu.Group` + `GroupLabel`로. (plan 2 review)
- [ ] 툴팁 내용을 화면 읽기가 읽지 않아요(Base UI 1.9가 `aria-describedby`를 안 붙여요). 문서에 "트리거에 이름이 따로 있어야 한다"고 적거나 직접 연결. (plan 2 review)

- [ ] SessionRow는 spawn처럼 `role="button"` 줄 안에 ✎·× 버튼이 들어 있어요(버튼 안의 버튼, axe `nested-interactive`). 줄을 목록 항목 + 안쪽 열기 버튼으로 바꾸면 spawn 구조와 하네스가 바뀌어요. (plan 3, Task 3)

- [ ] SessionHeader 이름 바꾸기가 더블클릭뿐이에요(키보드 길 없음). F2나 버튼 추가. (plan 3 review)
- [ ] MonCell: 고를 수 있는 칸이면 안 고른 칸도 `aria-pressed=false`로. 작업 중 초록 점은 글이 없으니 `label`에 넣어야 한다고 문서에. (plan 3 review)
- [ ] DropZone: 안내가 글과 함께 새로 붙어서 화면 읽기가 못 읽을 수 있어요. 빈 live region을 먼저 두기. (plan 3 review)
- [ ] LogDay가 `<h3>` 고정 — 쓰는 곳의 제목 순서를 깨요. `as` 속성. (plan 3 review)
- [ ] Account: 로그인했는데 `onOpen`이 없으면 아무것도 안 하는 버튼. (plan 3 review)
- [ ] 받는 중인 업데이트 버튼은 `disabled`라 키보드로 %를 못 들어요(spawn도 같음). (plan 3 review)
- [ ] 간략 줄: 다음 줄에서 Shift+Tab으로 돌아오면 ×를 건너뛰어요(spawn도 같음). (plan 3 review)
- [ ] UsageBars 불러오는 중: 빛 .12 vs spawn .10, spawn은 %·초기화를 숨기고 막대를 넓혀요. (plan 3 review)

- [ ] Composer: spawn의 자체 조합(compositionstart/end) 추적이 없어요(isComposing·229만 봐요). (plan 4 review)
- [ ] 질문 카드: 답한 뒤에도 선택지를 바꿀 수 있어요. spawn은 고른 것만 진하게, 나머지는 흐리게. QuestionBody에 `disabled`/`chosen`. (plan 4 review)
- [ ] Lightbox: × 버튼에 포커스가 가면 ← →가 안 먹어요. 테스트도 사진 2장이라 ←/→를 구분 못 해요. (plan 4 review)
- [ ] LinkCard에 spawn의 `title={url}`(마우스를 올리면 주소)이 없어요. http/https 검사는 앱 몫. (plan 4 review)
- [ ] 잘리는데 title이 없는 곳: SuggestionList 설명, MdDoc 제목. (plan 4 review)
- [ ] 작은 픽셀 차이: `.sp-think` min-width 0, 패널 diff 마지막 칸 padding-right 10, `.sp-og` margin 2px 0 10px, JumpPill 감싸개, ImageChip `loading`. (plan 4 review)
- [ ] 노랑 허용이 파일 단위라 composer.css에 다른 노랑이 생겨도 통과해요. `.sp-composer__send`로 좁히기. (plan 4 review)
- [ ] test/css.ts `rule()`이 좁은 화면 규칙을 건너뛰어요. 좁은 화면 모습을 보는 옵션(`{ at }`) 추가. (plan 4 review)

## 동작

- [ ] 툴팁의 자동 닫힘 타이머가, 바깥이 `onOpenChange`를 매번 새로 넘기면 처음부터 다시 세요. ref로 바꾸기. (plan 2 review)
- [ ] `PortalProvider`에 `null`을 넘기면 첫 열림이 body로 가요. 문서에 state 콜백 방식(`ref={setEl}`)을 적거나 경고. (plan 2 review)

## spawn과 픽셀 차이

- [ ] ListRow item: 뒤쪽 버튼이 오른쪽 11px·간격 8. spawn의 휴지통은 absolute 오른쪽 8, 줄의 오른쪽 여백 40 → 휴지통 3px, 제목 폭 5px 차이. 쓸 수 없는 줄에도 hover가 보여요(spawn은 `:hover:not(:disabled)`). (plan 2 review)
- [ ] SegmentedControl md(5px 10px)는 아직 spawn에 같은 것이 없어요. 적용할 때 맞출 것. (plan 1, Task 6)

- [ ] 걸음 수(StepCount)의 발바닥, 런처의 폴더·이어하기 아이콘은 Phosphor로 그렸어요. spawn은 자체 그림 — 적용할 때 맞출지. (plan 3)
- [ ] UsageBars의 레일용 세로 막대 두 개(`.w-rail-usage`)는 아직 없어요. 레일을 옮길 때 추가. (plan 3, Task 6)

## spawn에 적용 (5a에서 미룬 것)

- [ ] 1.10.14에 이미 있는 것: 창 560px에서 창 버튼이 위 막대 밖으로 9px, 채팅 아래 모델·생각·권한 버튼 높이 20px(22 미만), 링크 미리보기를 꺼도 blob: 주소 하나가 안 풀림. 하네스 흐름 11개가 1.10.14에서 이미 실패(요즘 바뀐 동작을 못 따라감). (plan 5a)
- [ ] regress.mjs: 다시 찍은 사진이 크기만 달라도 통과로 셀 수 있음, `--skip-flows`·흐름 기록 없는 `--no-run` 비교는 흐름을 안 보고 통과, checks.json 키에 side·text·lang이 없어 겹칠 수 있음. (plan 5a review)
- [ ] spawn-ui-css 테스트: `:is(.sp-a, button)`·`.sp-a ~ div` 같은 선택자를 통과시킴, `@property`·`@layer`·`@font-face` 본문을 안 봄, "잡아내는지" 테스트가 실제 검사를 돌리지 않음, 빌드된 CSS 순서는 안 지킴(지금은 맞음). (plan 5a review)
- [ ] 작은 것: Widget.tsx 9행 주석이 낡음, `.gitattributes`에 `*.tgz binary`, 사진이 가라앉길 기다리는 반복이 하네스 사진마다 150ms+1장 더함. (plan 5a review)

## 문서 사이트

- [x] ~~Starlight 기본 모양이 spawn과 너무 달라요~~ → spawn 창 모양으로 다시 만듦(브랜치 `feat/docs-redesign`, 배포 전).
- [ ] 휴대폰 폭의 첫 화면·404에는 왼쪽 칸이 없어서 언어·GitHub로 갈 길이 없어요(검색만). (docs review)
- [ ] 미리보기의 "100%"는 사이트 글자 크기를 따라가요(사이트 130%면 미리보기 100%도 130%로 보임). (docs review)
- [ ] 초안·번역 없음 알림이 생기면 위 막대와 함께 붙어 다녀요(지금은 해당 페이지 없음). (docs review)
- [ ] 위 막대 글자 크기 숫자가 처음에 잠깐 100%로 보였다가 바뀌어요. (docs review)
- [ ] Starlight의 수정 링크·마지막 수정일·접는 그룹·사이드바 스크롤 기억은 덮어써서 꺼져 있어요(지금은 안 씀). 켤 때 다시 넣기. (docs review)
