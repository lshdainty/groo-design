# Searchable List

> 위 검색칸에 치는 대로 아래 목록이 걸러지고, 그 목록에서 하나를 고르는 묶음입니다. 은행 · 증권사 · 카드 상품 · 종목 · 결재자처럼 스크롤만으로 찾기 어려운 긴 목록에 씁니다. 대개 [Input Button](input-button.md) 이 여는 검색 시트 · 팝오버의 내용이고, 고르는 것이 그 단계의 일이면 화면 · 단계 안에 둡니다. 1280 이상 웹의 머리 검색칸처럼 화면에 이미 있는 칸에 붙여 동작 줄을 띄우기도 합니다(바깥 칸). 짧은 선택지는 [Select](select.md), 줄 몇 개에서 하나는 [List](list.md) 의 라디오 줄을 씁니다.

수치 원본은 [`searchable-list.yaml`](searchable-list.yaml)이고, 줄 · 검색칸의 수치는 [`list.yaml`](list.yaml) · [`input.yaml`](input.yaml)이 원본입니다.

[그림: 은행 고르기(시트) · 카드 상품 고르기(데스크톱 팝오버) — 라이트 · 다크](../../site/components/specs/searchable-list.tsx#hero)

### 직접 골라 보기

목록(은행 · 카드 상품 · 사람) · 놓인 자리(시트 · 단계 안 · 바깥 칸) · 상태(결과 · 0건 · 실패 · 불러오는 중)를 고르면 스펙대로 그린 묶음과 그 코드가 바뀝니다. 검색칸에 쳐서 거르고, ↓ · ↑ 로 강조를 옮기고 `Enter` 로 고를 수 있습니다. 바깥 칸은 머리 검색칸에 치면 칸 아래 두 줄이 뜨고 첫 줄이 짚여 있습니다.

[그림: 플레이그라운드](../../site/components/specs/searchable-list.tsx#playground)

## Anatomy

[그림: 위 검색칸 · 분류 머리 · 결과 줄(앞 로고 타일 · 제목 · 설명 · 오른쪽 라디오) · 강조 바탕](../../site/components/specs/searchable-list.tsx#anatomy)

| ⓐ Field | 검색칸 — [Input](input.md) 밑줄형, 앞 돋보기 · 지우기, 이름 "검색"입니다. 위에 붙습니다. 바깥 칸(`anchored`)은 묶음 안 칸 대신 화면에 이미 있는 Input 입니다. |
| ⓑ Group Header | 분류 머리 — [List](list.md) 의 목록 제목("시중은행" · "증권사")입니다. |
| ⓒ Option | 결과 줄 — List 의 누르는 줄(16 / 22 · 13 / 18)입니다. |
| ⓓ Prefix | 앞 붙이개 — [Logo Tile](logo-tile.md) 40 · 카드 그림 56 · [Avatar](avatar.md) 입니다. |
| ⓔ Radio | 오른쪽 라디오 — 지금 고른 값입니다. 누르면 바로 더하는 목록(`selectionMark={false}`)에는 없습니다. |
| ⓕ Highlight | 강조 바탕 — 화살표 · 마우스로 짚은 줄입니다. 초점은 검색칸에 그대로입니다. |

[표: 부위](searchable-list.yaml#slots)

## Properties

### 검색칸

[Input](input.md) 의 밑줄형입니다 — 시트 · 화면에 입력이 하나뿐인 목록 위 검색이라 Input 의 "화면에 입력이 하나뿐이면 밑줄" 규칙을 따릅니다. 1280 미만 · 앱은 large 40(글 18 / 24 · 돋보기 24), 1280 이상 웹은 medium 34(글 16 / 22 · 돋보기 20)입니다. 아래 1px `stroke-neutral-weak` 이 치는 동안 2px `stroke-neutral-contrast` 가 되고, 모서리 · 좌우 여백이 없습니다. 값이 있으면 지우기 버튼(22 · 18, 누르는 영역 44)을 두고, 이름은 "검색"(라벨이 없으니 `aria-label`), placeholder 는 "{무엇} 검색"("은행 이름 검색")입니다. 좌우는 줄과 같은 24 안에 두어 돋보기와 줄의 앞 붙이개가 한 줄에 섭니다. 목록이 스크롤해도 검색칸은 위에 붙어 있습니다.

[그림: 검색칸 — 밑줄형 large 40 · medium 34, 돋보기 24 · 20 · 지우기, 돋보기가 줄의 앞 붙이개와 한 줄](../../site/components/specs/searchable-list.tsx#field)

[표: 크기](searchable-list.yaml#size)

[표: 검색칸](searchable-list.yaml#base.enabled@field)

### 결과 줄

결과는 [List](list.md) 의 누르는 줄입니다 — 제목 16 / 22 · 400, 설명 13 / 18 · `fg-neutral-subtle`, 위아래 12 · 좌우 24. 앞 붙이개는 물건이면 [Logo Tile](logo-tile.md) 40(은행 · 증권 · 카드사), 카드 상품이면 카드 그림 56([Image Frame](image-frame.md) 카드 비율), 사람이면 [Avatar](avatar.md) 36 · 42 입니다. 단종 카드처럼 고를 수는 있지만 알릴 것이 있으면 흐리게 두지 않고 [Badge](badge.md)("단종" — `weak` `neutral`)를 답니다.

[그림: 결과 줄 — 로고 타일 40 · 카드 그림 56 · 아바타, 단종 배지](../../site/components/specs/searchable-list.tsx#rows)

[표: 앞 붙이개](searchable-list.yaml#prefix)

[표: 결과 줄](searchable-list.yaml#base.enabled@option)

[표: 제목](searchable-list.yaml#base.enabled@title)

[표: 설명](searchable-list.yaml#base.enabled@detail)

### 지금 값 — 오른쪽 라디오

하나 고르기라 줄 오른쪽에 라디오(24)를 두고 지금 고른 값만 켭니다 — 고른 것과 안 고른 것이 모두 보입니다([List](list.md) 의 "하나 고르기"). 고른 줄의 바탕을 칠하지 않습니다. 라디오는 보는 표시이고, 고름은 줄의 `aria-selected` 가 알립니다.

[그림: 지금 값 — 신한 라디오 켬 · 나머지 꺼짐](../../site/components/specs/searchable-list.tsx#selected)

[표: 고름](searchable-list.yaml#selected)

[표: 라디오](searchable-list.yaml#base.enabled@radio)

### 누르면 바로 더하는 목록 — 라디오 없음

줄을 누르는 것이 "고르기" 가 아니라 "더하기" 인 목록 — 투자 폼의 "종목 추가" 처럼 누른 줄이 바로 더해지고 시트 · 팝오버가 닫히는 목록 — 에는 라디오를 두지 않습니다(`selectionMark={false}`). 지금 값이 없으니 동그라미가 채워질 일이 없고, 빈 동그라미는 "골라 두고 확인을 누르는" 목록으로 읽히기 때문입니다. 라디오만 빼고 나머지는 그대로입니다 — 검색칸 · 키보드(↓ · ↑ · `Enter`) · 강조 바탕 · 결과 없음 · 줄 좌우 24 · 제목 오른쪽 10. 줄 높이는 라디오가 없어도 최소 48 입니다(한 줄 46 으로 줄지 않습니다). 하나를 골라 칸에 넣는 목록(은행 · 증권 · 카드 상품 · 결재자)은 지금 값이 보여야 하므로 라디오를 그대로 둡니다.

| 목록 | 줄을 누르면 | 오른쪽 |
|---|---|---|
| 칸에 넣는 고르기(은행 · 카드 상품 · 결재자) | 그 값을 고릅니다 — 시트는 닫히고 칸에 들어가며, 단계 안은 라디오만 바뀝니다 | 라디오(지금 값) |
| 누르면 바로 더하는 목록(종목 추가 · 맨 아래 "직접 추가" 줄도) | 그 줄을 더하고 닫습니다 — 지금 값을 들지 않습니다 | 없음 |

[그림: 종목 추가 — 라디오 없는 줄 · 은행 고르기 — 라디오](../../site/components/specs/searchable-list.tsx#action-guide)

[표: 지금 값 표시](searchable-list.yaml#selectionMark)

### 분류 머리

분류가 있는 목록(은행 · 증권사)은 [List](list.md) 의 목록 제목(`mediumWeak` — 14 · 500 · `fg-neutral-subtle`)으로 묶습니다 — 분류 차례는 은행이 시중은행 · 인터넷은행 · 지방은행 · 특수은행 · 저축기관 · 외국계 · 기타, 투자가 증권사 · 상품거래소 · 가상자산거래소입니다. 거르면 줄이 남지 않은 분류는 머리째 숨깁니다. 분류를 칩으로 고르게 하지 않습니다(기관 34곳은 칩 묶음이 아니라 검색 + List 줄입니다).

[그림: 은행 고르기 — 시중은행 · 인터넷은행 머리 + 로고 타일 줄](../../site/components/specs/searchable-list.tsx#groups)

[표: 분류 머리](searchable-list.yaml#base.enabled@groupHeader)

### 놓이는 자리 — 고르면 닫힐까

| 자리 | 고르면 | 근거 |
|---|---|---|
| 검색 시트 · 팝오버(`sheet` — 기본) | 고르고 닫힙니다 — "완료" 를 두지 않습니다. 열면 검색칸에 초점이 갑니다 — 시트 · 팝오버의 첫 초점으로 받습니다(`onOpenAutoFocus`, 열린 뒤 다시 옮기지 않습니다). 지금 값이 보이게 스크롤합니다. 높이는 처음부터 가장 높은 높이로 고정합니다(아래 "높이는 처음부터 가장 높게") | [Input Button](input-button.md) 의 "긴 목록은 검색 시트" · "목록은 누르면 바로" |
| 화면 · 단계 안(`inline`) | 라디오만 바뀝니다 — 닫거나 넘기지 않고, 단계의 버튼("다음" · "저장")이 반영합니다 | [Select Box](select-box.md) 의 "반영은 버튼" |
| 바깥 칸(`anchored`) | 그 줄의 동작을 하고 닫힙니다 — 값을 고르는 칸이 아니라 화면에 이미 있는 칸(머리 검색칸) 아래 동작 줄입니다. 초점은 칸에 그대로입니다 | 아래 "바깥 칸" |

시트는 1280 미만, 팝오버는 1280 이상입니다(Input Button). 바깥 칸은 1280 이상 웹에만 씁니다 — 1280 미만 · 앱은 이 자리를 쓰지 않습니다. 여럿을 고르는 검색 목록은 이 컴포넌트가 아닙니다.

**높이는 처음부터 가장 높게** — 검색 시트(종목 추가 · 카드 상품 고르기 · 은행 고르기 · 프리셋 모두 보기)는 처음부터 화면 높이의 90%([Bottom Sheet](bottom-sheet.md) 의 가장 높은 높이)로 열고, 팝오버는 [Popover](popover.md) 의 최대 높이(600 과 남은 공간 중 작은 쪽)로 엽니다. 거르기 · 받는 중 · 0건 · 실패 동안 높이를 바꾸지 않습니다. 내용만큼이면 한 글자 칠 때마다 결과 수가 바뀌어 표면이 줄고 늘며 검색칸이 오르내리기 때문입니다 — 아래가 붙은 시트도, 아래 공간이 모자라 위로 뜬 팝오버도 그렇고, 폰 웹에서는 짧게 열린 시트의 검색칸이 키보드에 가립니다. 열린 높이에서 줄지만 않게 두는 것으로는 모자랍니다 — 빈 검색어로 짧게 열린 시트(종목 추가)는 결과가 오면 늘어나 검색칸이 올라갑니다. 결과가 적으면 아래가 빕니다 — 스크롤만으로 찾기 어려운 긴 목록에 쓰는 묶음이라 그대로 둡니다. 0건 · 실패 안내도 남은 자리의 세로 가운데가 아니라 검색칸 바로 아래에 붙입니다(아래 "결과 없음 · 실패 · 불러오는 동안"). 웹 · 레시피는 `BottomSheetContent` · `PopoverContent` 에 `fixedHeight` 를 주고, 앱은 `PBottomSheet.show(fixedHeight: true)` 로 엽니다. 화면 · 단계 안(`inline`)과 바깥 칸(`anchored` — 머리 검색칸 아래 동작 줄)은 해당하지 않습니다.

**끝 흐림은 결과에만** — 시트 · 팝오버처럼 높이가 고정된 자리에서는 결과 목록만 스크롤하고 그 위 · 아래에 [Scroll Fog](scroll-fog.md) `overlayBody`(시트 본문과 같은 끝 흐림)를 겁니다. 검색칸과 검색칸 바로 아래 고정 줄(카드 상품의 "단종 카드 포함" 스위치)은 흐림 밖에 붙어 있습니다. 걸지 말지는 결과 자리에 무엇이 있는지로 정합니다 — 결과가 있을 때만 걸고 0건 · 실패일 때는 걸지 않습니다. 결과는 긴 목록이라 넘쳤는지 재지 않고 늘 겁니다(Bottom Sheet 의 "본문 끝 흐림"). 받는 동안 남겨 둔 이전 결과와 줄 스켈레톤도 결과 자리에 줄이 있는 것이라 그대로 겁니다. 흐림은 목록이 더 이어진다는 표시라 이어질 목록이 없는 0건 · 실패 자리에는 맞지 않고, 키보드가 올라와 결과 자리가 짧아지면 안내 아래 "직접 추가" 줄이 아래 흐림에 덮이기 때문입니다. 화면 · 단계 안(`inline`)처럼 높이가 정해지지 않은 자리는 화면이 스크롤하므로 걸지 않습니다. 웹 · 레시피는 결과 자리를 `ScrollFog use="overlayBody"` 로 감싸고(담다 `PickResults`), 0건 · 실패에서는 같은 상자에서 `fog={false}` 로 흐림만 끕니다(`fog={results.length > 0}` 식) — 상자 · 여백(위 20 · 아래 80) · 스크롤 여유는 그대로라, 결과 ↔ 0건이 바뀌어도 상자를 갈아 끼우지 않고 줄 · 초점 · 스크롤 위치가 그대로입니다. 앱은 `PSearchableListResults(scrollFog: true)` 를 쓰고, 0건 · 실패에서는 `scrollFog: false` 로 같은 일을 합니다 — 흐림만 끄고 여백 · 스크롤 여유는 그대로입니다. 거는 쪽은 부르는 자리입니다.

[그림: 시트 — 누르면 닫히고 칸에 들어감 · 단계 안 — 라디오가 바뀌고 "다음"](../../site/components/specs/searchable-list.tsx#placement)

[표: 놓인 자리](searchable-list.yaml#placement)

### 바깥 칸 — 화면의 칸에 붙은 목록

묶음 안 밑줄 칸을 두지 않고, 화면에 이미 있는 [Input](input.md) 에 목록을 붙입니다 — 담다 머리 검색칸(상자형 medium)에 치면 칸 아래 [Popover](popover.md) 에 "'{검색어}' 거래 찾기"(설명 "Enter") · "담다 챗봇에 묻기" 두 줄이 뜹니다. 칸의 보이는 이름 · placeholder 는 그 화면의 것 그대로입니다.

- **초점은 칸에 그대로** — Popover 가 열려도 첫 초점을 옮기지 않습니다(`onOpenAutoFocus` 를 막고 `PopoverAnchor` 로 칸에 붙입니다). 시트 · 팝오버처럼 `focusSearchableList` 로 넘기지 않습니다.
- **열고 닫기** — 칸에 글자가 있으면 열리고, 칸이 비면 닫힙니다. `Esc` 는 닫고 글자 · 초점은 칸에 남깁니다. 바깥 누르기 · 줄 고르기도 닫습니다. 칸을 누르는 것은 바깥이 아닙니다.
- **줄** — 결과 줄(`SearchableListItem`) 그대로이고, 값을 고르는 것이 아니라 동작을 실행하므로 라디오(`selectionMark={false}`) · 분류 머리를 두지 않습니다. 앞 아이콘 · 제목 · 설명은 [List](list.md) 줄의 값입니다.
- **강조는 비지 않습니다** — 이 자리만 다릅니다. 열면 첫 줄이 이미 짚여 있고, 칠 때마다 첫 줄로 돌아갑니다 — 그래서 `Enter` 는 늘 짚은 줄(기본 첫 줄 "거래 찾기")을 실행합니다. 마우스로 짚었다가 포인터가 목록을 떠나면 강조를 지우지 않고 키보드로 짚었던 줄(없으면 첫 줄)로 돌아갑니다. ↓ · ↑ 는 끝에서 멈추고, 마우스를 올린 줄이 같은 바탕인 것은 다른 자리와 같습니다.
- **폭 · 위치** — Popover 는 칸 아래 8, 칸 왼쪽 끝에 맞추고 폭은 칸 폭(Popover 의 최소 · 최대 폭 안)입니다. 모서리 · 그림자는 Popover 그대로이고, 머리 · 바닥 · 닫기 없이 목록만 위아래 8 안에 둡니다.
- **쓰는 자리** — 1280 이상 웹의 머리 검색칸에만 씁니다. 1280 미만 · 앱은 이 자리를 쓰지 않습니다 — 담다는 1279 이하에서 거래 검색 화면 맨 위 List 줄로 챗봇에 갑니다.

[그림: 바깥 칸 — 담다 머리 검색칸에 치면 칸 아래 Popover 에 두 줄, 첫 줄이 짚여 있음 · ↓ 로 둘째 줄](../../site/components/specs/searchable-list.tsx#anchored)

[표: 바깥 칸 — 표면](searchable-list.yaml#placement@surface)

### State

| 상태 | 모습 |
|---|---|
| `enabled` | 줄 바탕 없음 |
| `highlighted` | ↓ · ↑ 로 짚은 줄 · 마우스를 올린 줄 — 좌우 6 들어온 `bg-layer-default-pressed` · 모서리 10. 한 번에 한 줄, 초점은 검색칸에 그대로입니다. 마우스로 짚은 강조는 포인터가 목록을 떠나면 지웁니다(키보드로 짚은 강조는 남습니다). 바깥 칸(`anchored`)은 강조가 비지 않습니다 — 늘 한 줄이 짚여 있고, 포인터가 떠나면 키보드로 짚었던 줄(없으면 첫 줄)로 돌아갑니다 |
| `pressed` | 같은 바탕 + 콘텐츠만 2px 거리 축소(List) |

마우스로 짚거나 누르면 바탕이 좌우 0 → 6 들어오며 모서리 0 → 10 으로 둥글어집니다(150ms) — [Menu](menu.md) 알약 · [List](list.md) 의 누름 바탕과 같은 움직임입니다. 화살표로 옮길 때는 전환 없이 바로 바뀝니다. 마우스가 목록(`listbox`)을 떠나면 마우스로 짚은 강조를 지웁니다 — Menu · Select · List 의 호버와 같습니다. 그래서 마우스로 짚고 `Enter` 를 누르려면 마우스가 목록 위에 있어야 하고, 지운 뒤의 `↓` 는 첫 줄부터입니다. 바깥 칸은 지우지 않고 키보드로 짚었던 줄(없으면 첫 줄)로 돌아갑니다 — 그 자리의 `Enter` 는 늘 짚은 줄을 실행하기 때문입니다.

[그림: 상태 — 강조(키보드) · 강조(마우스) · 누름](../../site/components/specs/searchable-list.tsx#states)

[표: 상태 — 강조 바탕](searchable-list.yaml#matrix@highlight)

[표: 상태 — 결과 줄](searchable-list.yaml#matrix@option)

[표: 모션](searchable-list.yaml#motion)

## Guidelines

### 키보드 — 초점은 검색칸에

치면서 바로 고릅니다 — 초점은 늘 검색칸에 있고, 화살표는 결과 사이의 강조만 옮깁니다(콤보박스). 줄은 `Tab` 으로 들어가지 않습니다.

| 키 | 동작 |
|---|---|
| 글자 | 거릅니다 — 강조는 지웁니다. 바깥 칸은 첫 줄로 돌아갑니다(글자가 있으면 열고, 비면 닫습니다) |
| `↓` · `↑` | 강조를 한 줄씩 옮깁니다(강조가 없으면 `↓` 는 첫 줄 · `↑` 는 마지막 줄, 끝에서 멈춥니다). 분류 머리는 건너뜁니다. 강조한 줄은 보이게 스크롤합니다 |
| `Enter` | 강조한 줄을 고릅니다 — 시트는 닫히고, 단계 안은 라디오가 바뀝니다. 강조가 없으면 아무것도 하지 않습니다(폼을 제출하지 않습니다). 바깥 칸은 늘 짚은 줄(기본 첫 줄)의 동작을 하고 닫힙니다 |
| `Esc` | 검색어가 있으면 지웁니다. 비었으면 시트 · 팝오버를 닫습니다(값은 그대로). 바깥 칸은 닫기만 하고 글자 · 초점을 칸에 남깁니다 |
| `Tab` | 검색칸을 떠나 다음 자리(시트의 닫기 · 단계의 버튼)로 갑니다. 바깥 칸은 칸을 떠나며 닫힙니다 |

[그림: 직접 눌러 보기 — 검색칸에서 ↓ ↓ Enter](../../site/components/specs/searchable-list.tsx#keyboard)

### 거르는 규칙

검색어와 줄의 이름 · 별칭을 NFC 로 맞추고, 대소문자와 공백을 무시해 이름이나 별칭 하나에 검색어가 들어 있으면 남깁니다 — "kx 은행" 은 KX은행을, "모아 카드" 는 모아카드를 찾습니다. 들고 있는 목록(은행 · 증권사)과 서버 검색(카드 상품 · 종목)이 같은 규칙입니다. 화면마다 규칙을 따로 두지 않습니다.

[표: 결과 목록](searchable-list.yaml#base.enabled@results)

### 서버 검색은 300ms 기다립니다

서버에서 찾는 목록(카드 상품 · 종목)은 마지막 입력 뒤 300ms 에 한 번 보냅니다 — 글자마다 보내지 않습니다. 들고 있는 목록(은행 · 증권사)은 치는 대로 바로 거릅니다. 받는 동안은 이전 결과를 남기고(강조만 지웁니다), 1초가 넘으면 줄 스켈레톤으로 바꿉니다. 1초는 요청을 보낸 때(마지막 입력 뒤 300ms)부터 잽니다 — 5초 오래 걸림 글 · 10초 실패도 같은 시계입니다. 연결이 없다고 확실히 알면 오래 걸림 글 없이 약 3초에 실패입니다 — [Skeleton 의 "기다리는 동안"](skeleton.md#기다리는-동안) 의 예외를 따릅니다. 줄 스켈레톤에는 그 시계(`phase`)를 넘깁니다 — 이전 결과를 1초 보인 뒤 붙은 스켈레톤이 0 부터 다시 세면 빈 자리가 1초 더 생기기 때문입니다. 치는 300ms(아직 보내지 않은 때)도 받는 중으로 보아 그동안은 0건 안내를 띄우지 않습니다 — 빈 자리(높이만) 또는 이전 결과입니다. 한글을 조합하는 중인 것은 받는 중으로 셈하지 않습니다 — 조합 중에 글자가 바뀌면 입력으로 세어 300ms 를 다시 셉니다.

[그림: "신한체크카드" 여섯 글자 — 요청 한 번](../../site/components/specs/searchable-list.tsx#debounce-guide)

### 결과 없음 · 실패 · 불러오는 동안

결과가 없으면 목록 자리에 [Result Section](result-section.md) `medium` — "'{검색어}'에 대한 검색 결과가 없어요" — 을 두고 보조 기술에 한 번 알립니다(`role="status"`). 결과가 있을 때는 개수를 알리지 않습니다(`↓` 로 들어가면 알 수 있습니다). 못 불러왔으면 0건과 다르게 `failure` — "검색 결과를 불러오지 못했어요" + "다시 시도" 를 둡니다 — 실패를 "결과가 없어요" 로 보이지 않습니다. 연결이 없어 못 불러온 것도 같은 실패이고, 약 3초에 보입니다([Skeleton 의 "기다리는 동안"](skeleton.md#기다리는-동안)). 처음 불러오는 동안은 줄 모양 [Skeleton](skeleton.md) 다섯을 둡니다(앞 자리 · 제목 · 설명, 줄 높이 그대로). 0건 · 실패 안내는 결과 자리 위, 검색칸 바로 아래에 붙입니다 — Result Section 의 위아래 16 은 그대로 두고, "놓인 자리의 가운데" 는 가로 가운데만 따릅니다. 높이를 고정한 시트 · 팝오버에서도 세로 가운데로 내리지 않습니다 — 폰에서 키보드가 올라와도 안내가 보이고, 치는 손 바로 위 눈이 있는 자리에 뜨기 때문입니다. 0건 · 실패 자리에는 끝 흐림을 걸지 않습니다 — 안내와 그 아래 "직접 추가" 줄이 흐림에 덮이지 않습니다(위 "끝 흐림은 결과에만"). 줄 스켈레톤 · 이전 결과를 두는 동안은 결과처럼 겁니다.

[그림: 0건 · 실패 + 다시 시도 · 줄 스켈레톤](../../site/components/specs/searchable-list.tsx#status-guide)

[표: 결과 없음 · 실패](searchable-list.yaml#base.enabled@status)

[표: 불러오는 줄](searchable-list.yaml#base.enabled@skeleton)

### 은행 · 증권 고르기는 List + 로고 타일

기관 고르기는 검색칸 + 분류 머리 + 로고 타일 40 줄 + 오른쪽 라디오입니다 — 다른 고르기 화면과 같은 줄입니다. 기관 색 칩 34개를 분류로 묶어 두지 않습니다. 칩으로 고르는 폼 값은 2 ~ 4개(Select 의 판단 순서)이고, 목록을 거르는 칩은 [Chip](chip.md) 필터 바입니다 — 두 쓰임을 나눠 읽습니다.

[그림: List + 로고 타일 · 분류별 칩 묶음](../../site/components/specs/searchable-list.tsx#chips-guide)

### 언제 쓰나

선택지가 적으면 Searchable List 를 쓰지 않습니다 — 개수 · 글 길이로 고르는 표는 Select 의 ["고르는 컴포넌트 고르기"](select.md#고르는-컴포넌트-고르기) 한 곳에 있습니다.

| 선택지 | 쓰는 것 |
|---|---|
| 스크롤로 찾기 어려움(기관 · 상품 · 종목 · 사람 — 자산 추가 · 수정의 기관 · 카드 상품도) | Searchable List — [Input Button](input-button.md) 의 검색 시트 |
| 고르는 것이 그 단계의 일 | Searchable List `inline` |
| 1280 이상 웹 머리 검색칸 아래 동작 줄("'{검색어}' 거래 찾기" · "담다 챗봇에 묻기") | Searchable List `anchored` |

**바깥 칸은 값을 고르는 칸이 아니라 머리 검색칸 아래 동작 줄에만 씁니다.** 값을 고르는 칸(카테고리 · 기관 · 카드 상품 · 결재자 · 사람)에 바로 치는 콤보박스를 두지 않습니다 — 그 칸은 Input Button 이 여는 검색 시트 · 팝오버입니다.

### 글

placeholder 는 "{무엇} 검색"("은행 이름 검색" · "카드 이름 검색")이고 마침표를 찍지 않습니다. 0건 제목은 "'{검색어}'에 대한 검색 결과가 없어요", 설명은 할 수 있는 일("카드사 이름으로도 찾아보세요.")입니다. 분류 머리는 짧은 명사("시중은행")입니다.

## 코드

레시피 `recipes/shadcn/components/ui/searchable-list.tsx` 를 씁니다. 검색 시트 · 팝오버의 표면(`BottomSheetContent` · `PopoverContent`)에는 `onOpenAutoFocus={focusSearchableList}` 와 `fixedHeight` 를 함께 줍니다(위 "높이는 처음부터 가장 높게"). 아래 미리보기는 스펙 값으로 그린 모습입니다.

- `SearchableList` — 묶음입니다. `value` · `defaultValue` · `onValueChange(value)`(고르면 — 시트는 여기서 닫습니다) · `query` · `defaultQuery` · `onQueryChange(query)`(치는 대로) · `onSearch(query)`(서버 검색 — 마지막 입력 뒤 `searchDelay` 기본 300ms 에 한 번) · `placement`(`"sheet"` 기본 · `"inline"` · `"anchored"` — 바깥 칸, 열림은 묶음이 쥡니다) · `size`(`"responsive"` 기본 — 1280 미만 large · 이상 medium, 앱은 large) · `selectionMark`(기본 `true` — 줄 오른쪽 라디오. 누르면 바로 더하고 닫는 목록은 `false`, 그때는 `value` 를 주지 않습니다).
- `SearchableListInput` — 검색칸(Input 밑줄형 · 앞 돋보기 · 지우기 — `variant="underline"` 을 스스로 겁니다). `placeholder` · `aria-label`(기본 "검색"). `role="combobox"` · `aria-controls` · `aria-activedescendant` · 화살표 · `Enter` · `Esc` 를 맡습니다(`useSearchableListField` 그대로). 스스로 초점을 옮기지 않습니다 — 시트 · 팝오버가 열릴 때 `focusSearchableList` 로 넘겨받습니다.
- `useSearchableListField(options?)` — 검색칸의 키보드 · ARIA 를 다른 입력에 펼쳐 쓰는 훅입니다. `ref` · `value` · `onChange` · `onKeyDown` · `role="combobox"` · `aria-expanded` · `aria-controls` · `aria-autocomplete` · `aria-activedescendant` 를 돌려줍니다. `SearchableList` 안에서 부르고, `options` 로 `ref` · `onKeyDown`(먼저 받습니다)을 넘깁니다.
- `SearchableListAnchor` — 바깥 칸의 기준입니다. 화면의 Input 을 감싸 Popover 를 그 상자에 붙이고, 칸을 누르는 것은 바깥으로 치지 않습니다. `children` 은 `(field) => 입력` — `field`(`useSearchableListField` 의 값)를 Input 에 펼칩니다.
- `SearchableListPopover` — 바깥 칸의 표면입니다. Popover 를 칸 아래 · 칸 왼쪽 끝에 칸 폭으로 띄우고, 열 때 · 닫을 때 초점을 옮기지 않습니다. 목록은 위아래 8 안에서 스크롤합니다. `aria-label`(Popover 의 이름).
- `focusSearchableList(event)` — 시트 · 팝오버의 `onOpenAutoFocus` 에 겁니다. 첫 초점을 표면 대신 검색칸에 주고, 지금 값이 보이게 가운데로 스크롤합니다(열린 뒤 다시 옮기지 않습니다).
- `matchesSearch(query, ...names)` — 거르는 규칙(NFC · 대소문자 · 공백 무시 · 포함). 들고 있는 목록은 이름 · 별칭을 넘겨 거릅니다. 서버 검색도 같은 규칙입니다.
- `SearchableListResults` — 결과 목록(`role="listbox"`). `aria-label`(대상 — "은행").
- `SearchableListGroup` — 분류. `label`(List Header `mediumWeak`, `role="group"` 의 이름).
- `SearchableListItem` — 결과 줄(`role="option"`). `value` · `title` · `detail` · `prefix`(LogoTile · 카드 그림 · Avatar). 라디오는 스스로 그립니다(묶음의 `selectionMark` 가 `false` 면 그리지 않습니다 — 줄 높이는 최소 48 그대로).
- `SearchableListEmpty` — 0건(Result Section `medium` — 제목은 검색어로 만들고 알립니다). `description` · `title`(검색어 제목 대신).
- `SearchableListError` — 실패(Result Section `failure` + "다시 시도"). `onRetry` · `retrying`(다시 시도 중 — 버튼 로딩) · `title` · `description`.
- `SearchableListSkeleton` — 불러오는 줄. `rows`(기본 5) · `prefix`(`"logo"` · `"cardArt"` · `"avatar"` · `"none"`) · `phase`(선택 — 서버 검색이 요청을 보낸 때부터 센 `useWaitPhase` 의 값. 주면 [기다리는 영역](skeleton.md)으로 감싸 그 시계로 그립니다 — 0 ~ 1초 보이지 않게 · 1초 줄 · 5초 오래 걸림 글).

### 은행 고르기 — 검색 시트

[그림: 계좌 추가 — "은행 선택" 을 누르면 시트, 분류 머리 + 로고 타일](../../site/components/specs/searchable-list.tsx#ex-institution)

```tsx
import { ChevronDown } from "lucide-react"
import { BottomSheet, BottomSheetBody, BottomSheetContent } from "@/components/ui/bottom-sheet"
import { Field } from "@/components/ui/field"
import { InputButton } from "@/components/ui/input-button"
import { LogoTile } from "@/components/ui/logo-tile"
import {
  SearchableList, SearchableListEmpty, SearchableListGroup, SearchableListInput, SearchableListItem, SearchableListResults, focusSearchableList, matchesSearch,
} from "@/components/ui/searchable-list"

// 이름 · 별칭에 검색어가 들어 있으면 남긴다(NFC · 대소문자 · 공백 무시 — 거르는 규칙)
const found = INSTITUTIONS.filter((it) => matchesSearch(query, it.name, ...it.aliases))
const groups = groupInstitutions(found) // 시중은행 · 인터넷은행 · 지방은행 · 특수은행 · 저축기관 · 외국계 · 기타

<Field label="은행">
  <BottomSheet open={open} onOpenChange={setOpen}>
    <InputButton placeholder="은행 선택" value={bank?.name} suffixIcon={<ChevronDown />} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)} />
    {/* 첫 초점은 시트 대신 검색칸 — 시트가 넘겨준다. 높이는 처음부터 90% 로 고정 — 거르는 동안 검색칸이 제자리 */}
    <BottomSheetContent title="은행 선택" fixedHeight onOpenAutoFocus={focusSearchableList}>
      {/* 본문 좌우 여백을 뺀다 — 검색칸 · 줄이 제 24 를 가진다(bottom-sheet.md) */}
      <BottomSheetBody className="px-0">
        {/* 고르면 닫는다 — "완료" 없음 */}
        <SearchableList value={bank?.id} onValueChange={(id) => { setBank(byId(id)); setOpen(false) }} query={query} onQueryChange={setQuery}>
          <SearchableListInput placeholder="은행 이름 검색" />
          {groups.length === 0 ? (
            <SearchableListEmpty />
          ) : (
            <SearchableListResults aria-label="은행">
              {groups.map((g) => (
                <SearchableListGroup key={g.label} label={g.label}>
                  {g.items.map((it) => (
                    <SearchableListItem key={it.id} value={it.id} title={it.name} prefix={<LogoTile name={it.name} />} />
                  ))}
                </SearchableListGroup>
              ))}
            </SearchableListResults>
          )}
        </SearchableList>
      </BottomSheetBody>
    </BottomSheetContent>
  </BottomSheet>
</Field>
```

### 카드 상품 — 서버 검색 · 단계 안

[그림: 카드 추가 — 카드 그림 56 줄 · 단종 배지 · "다음"](../../site/components/specs/searchable-list.tsx#ex-card)

```tsx
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardArt } from "@/components/ui/image-frame"
import {
  SearchableList, SearchableListEmpty, SearchableListError, SearchableListInput, SearchableListItem, SearchableListResults, SearchableListSkeleton,
} from "@/components/ui/searchable-list"
import { useWaitPhase } from "@/components/ui/skeleton"

// 질의에 placeholderData: keepPreviousData — 받는 동안 이전 결과를 든다
// 치는 중 — 마지막 입력 뒤 300ms 안, 아직 보내지 않았다(catalog.data 는 이전 검색어의 것)
const typing = query.trim() !== search.trim()
// 질의 중 — 처음이거나 검색어가 바뀌어 받는 중
const fetching = catalog.isFetching && (catalog.isPlaceholderData || !catalog.data)
// 시계는 보낸 때부터 하나다(1초 줄 · 5초 글 · 10초 실패) — 치는 동안은 늘 "quiet"
const fetchPhase = useWaitPhase(fetching)
const phase = fetching ? fetchPhase : "quiet"
// 받는 중 = 치는 중 또는 질의 중 — 그동안 0건 · 실패를 띄우지 않는다
const waiting = typing || fetching
// 이전 결과는 1초까지 — 그 뒤는 줄 스켈레톤
const showPrevious = waiting && phase === "quiet" && (catalog.data?.length ?? 0) > 0

<SearchableList placement="inline" value={cardId} onValueChange={setCardId} query={query} onQueryChange={setQuery} onSearch={setSearch}>
  <SearchableListInput placeholder="카드 이름 검색" />
  {waiting && !showPrevious ? (
    // 같은 시계를 넘긴다 — 처음 치는 중이면 보이지 않게 높이만, 이전 결과를 1초 보인 뒤 붙어도 0 부터 다시 세지 않는다
    <SearchableListSkeleton prefix="cardArt" phase={phase} />
  ) : catalog.isError ? (
    <SearchableListError onRetry={() => catalog.refetch()} />
  ) : catalog.data.length === 0 ? (
    <SearchableListEmpty description="카드사 이름으로도 찾아보세요." />
  ) : (
    <SearchableListResults aria-label="카드 상품">
      {catalog.data.map((c) => (
        <SearchableListItem
          key={c.id}
          value={c.id}
          prefix={<CardArt name={c.name} issuer={c.issuer} src={c.imageUrl} width={56} />}
          title={c.name}
          detail={<span className="flex items-center gap-x1_5">{c.issuer} · {c.kindLabel}{c.discontinued && <Badge className="shrink-0">단종</Badge>}</span>}
        />
      ))}
    </SearchableListResults>
  )}
</SearchableList>
<Button size="large" disabled={!cardId} onClick={next}>다음</Button>
```

### 종목 추가 — 누르면 바로 더합니다

[그림: 종목 추가 — 라디오 없는 결과 줄](../../site/components/specs/searchable-list.tsx#ex-stock)

```tsx
import { BottomSheet, BottomSheetBody, BottomSheetContent } from "@/components/ui/bottom-sheet"
import {
  SearchableList, SearchableListEmpty, SearchableListInput, SearchableListItem, SearchableListResults, focusSearchableList,
} from "@/components/ui/searchable-list"

// 빈 검색어로 열어도 처음부터 90% — 결과가 와도 시트가 늘지 않는다
<BottomSheetContent title="종목 추가" fixedHeight onOpenAutoFocus={focusSearchableList}>
  <BottomSheetBody className="px-0">
    {/* 지금 값이 없다 — value 를 주지 않고 라디오를 끈다. 누르면 더하고 닫는다 */}
    <SearchableList selectionMark={false} onValueChange={(code) => { addStock(byCode(code)); setOpen(false) }} query={query} onQueryChange={setQuery} onSearch={setSearch}>
      <SearchableListInput placeholder="종목 이름 검색" />
      {stocks.length === 0 ? (
        <SearchableListEmpty />
      ) : (
        <SearchableListResults aria-label="종목">
          {stocks.map((s) => (
            <SearchableListItem key={s.code} value={s.code} title={s.name} detail={s.market} />
          ))}
        </SearchableListResults>
      )}
    </SearchableList>
  </BottomSheetBody>
</BottomSheetContent>
```

### 머리 검색칸 — 바깥 칸

[그림: 담다 머리 검색칸 — 치면 칸 아래 두 줄, ↓ · Enter](../../site/components/specs/searchable-list.tsx#ex-anchored)

```tsx
import { MessageCircle, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  SearchableList, SearchableListAnchor, SearchableListItem, SearchableListPopover, SearchableListResults,
} from "@/components/ui/searchable-list"

// 1280 이상 웹만 — 1279 이하는 거래 검색 화면 맨 위 List 줄로 챗봇에 간다
// 값이 아니라 동작이다 — 라디오를 끄고, 줄을 고르면 그 동작을 하고 닫는다(열림은 묶음이 쥔다)
<SearchableList placement="anchored" selectionMark={false} query={query} onQueryChange={setQuery} onValueChange={(action) => (action === "chatbot" ? askChatbot(query) : searchTransactions(query))}>
  {/* 화면의 칸 그대로 — field 를 펼치면 combobox · 화살표 · Enter · Esc 가 붙는다 */}
  <SearchableListAnchor className="w-[360px]">
    {(field) => <Input {...field} variant="outline" size="medium" prefixIcon={<Search />} clearable placeholder="거래 검색" aria-label="거래 검색" />}
  </SearchableListAnchor>
  {/* 칸 아래 8 · 왼쪽 끝 · 칸 폭. 열어도 초점은 칸에 그대로 */}
  <SearchableListPopover aria-label="거래 검색">
    <SearchableListResults aria-label="검색 동작">
      <SearchableListItem value="transactions" prefix={<Search />} title={`'${query.trim()}' 거래 찾기`} detail="Enter" />
      <SearchableListItem value="chatbot" prefix={<MessageCircle />} title="담다 챗봇에 묻기" />
    </SearchableListResults>
  </SearchableListPopover>
</SearchableList>
```

## Behavior

| 인터랙션 | 동작 |
|---|---|
| 열기(시트 · 팝오버) | 가장 높은 높이로 엽니다(시트 화면 높이의 90% · 팝오버 최대 높이) — 거르기 · 받는 중 · 0건 · 실패 동안 그대로입니다. 검색칸에 초점이 갑니다(시트 · 팝오버의 `onOpenAutoFocus` 로 받습니다) · 지금 값이 보이게 스크롤합니다. 강조는 없습니다 |
| 열기(바깥 칸) | 칸에 글자가 있으면 칸 아래 Popover 가 열립니다 — 초점은 칸에 그대로이고, 첫 줄이 짚여 있습니다. 칸이 비면 닫힙니다 |
| 치기 | 들고 있는 목록은 바로 거르고, 서버 검색은 마지막 입력 뒤 300ms 에 한 번 보냅니다 — 강조를 지웁니다. 거르는 규칙은 둘이 같습니다(NFC · 대소문자 · 공백 무시) |
| `↓` · `↑` | 강조를 옮깁니다(초점은 검색칸) |
| `Enter` | 강조한 줄을 고릅니다 — 시트 · 팝오버는 닫히고, 단계 안은 라디오만 바뀝니다 |
| 줄 누르기 · 클릭 | 그 줄을 고릅니다 — 마우스를 올린 줄은 강조와 같은 바탕입니다. 누르면 바로 더하는 목록(`selectionMark={false}`)은 그 줄을 더하고 닫습니다 |
| 마우스가 목록을 떠남 | 마우스로 짚은 강조를 지웁니다 — 키보드로 짚은 강조는 남습니다. 바깥 칸은 키보드로 짚었던 줄(없으면 첫 줄)로 돌아갑니다 |
| 지우기 버튼 | 검색어를 비우고 검색칸에 초점을 둡니다 — 전체 목록으로 돌아갑니다 |
| `Esc` | 검색어를 지웁니다 → 비었으면 닫습니다. 바깥 칸은 닫기만 합니다(글자 · 초점은 칸에 그대로) |
| 바깥 누르기(바깥 칸) | 닫습니다 — 칸을 누르는 것은 바깥이 아닙니다 |
| 0건 · 실패 | 목록 자리에 Result Section 을 둡니다 — 바뀌면 한 번 알립니다. 끝 흐림은 걸지 않습니다 |
| 글자 크기 설정 | 검색칸 글 · 결과 줄 제목 · 설명 · 분류 머리가 커집니다. 검색칸은 최소 높이라 글을 따라 높아지고 한 줄을 지킵니다(넘치면 칸 안에서 가로로 스크롤). 결과 줄은 줄을 바꿔 받고 높이가 늘어납니다. 오른쪽 라디오 · 앞 로고 타일 · 카드 그림 · 아바타 · 배지는 그대로입니다 |

## Accessibility

| 기준 | 검증 |
|---|---|
| **WCAG 1.4.3** Color contrast(글자 ≥ 4.5:1) | 제목 `fg-neutral` 시트 위 16.41 · 다크 11.62, 강조 바탕 위 15.48 · 10.32 ✓. 설명 · 분류 머리 `fg-neutral-subtle` 5.50 · 다크 5.27, 강조 바탕 위 5.18 · 4.68 ✓. placeholder `fg-placeholder` 같은 값 ✓ |
| **WCAG 1.4.4** Resize text | 검색칸 · 결과 줄 · 분류 머리 글이 글자 크기 설정을 따르고, 칸 · 줄이 글을 따라 높아져 잘리지 않습니다 ✓. 배지 글은 예외입니다 — 고정된 표식이라 커지지 않습니다([Badge](badge.md) 의 WCAG 1.4.4). 라디오는 컨트롤 모양이라 px 그대로입니다 |
| **WCAG 1.4.11** Non-text contrast(≥ 3:1) | 돋보기 `fg-neutral-muted` 7.11 · 6.67 ✓. 라디오 · 검색칸 테두리는 Radio · Input 의 검증. 강조 바탕(1.06 · 다크 1.13)은 장식입니다 — 강조는 `aria-activedescendant` 로 읽힙니다 |
| **WCAG 2.1.1** Keyboard | 치기 · ↓ · ↑ · `Enter` · `Esc` 로 모두 됩니다 ✓ — 줄마다 `Tab` 이 걸리지 않습니다 |
| **WCAG 4.1.3** Status messages | 0건 · 실패를 `role="status"` 로 한 번 알립니다 ✓ |
| **WCAG 2.5.8** Target Size — Minimum(AA ≥ 24×24) | 결과 줄 48 이상 · 지우기 44 ✓ |
| **WCAG 2.5.5** Target Size — Enhanced(AAA ≥ 44×44) | 결과 줄 전체 ✓ |
| **ARIA** | 검색칸 `role="combobox"` · `aria-expanded="true"` · `aria-controls`(목록) · `aria-autocomplete="list"` · `aria-activedescendant`(강조한 줄의 id, 없으면 비움) · 이름 "검색". 목록 `role="listbox"` + 이름, 분류 `role="group"` + `aria-labelledby`(머리), 줄 `role="option"` · `aria-selected`(지금 값). 라디오 · 로고 타일은 `aria-hidden` 입니다. 바깥 칸은 화면의 칸이 `role="combobox"` · `aria-expanded`(열림) · `aria-controls`(열린 동안 목록) · `aria-autocomplete="list"` · `aria-activedescendant`(짚은 줄 — 열린 동안 늘 있습니다)를 갖고, 이름 · placeholder 는 그 화면의 것입니다("거래 검색") |

## Do / Don't

### ✅ Do

- 검색칸은 Input 밑줄형 + 돋보기 · 지우기 · 이름 "검색" 으로 두고, 위에 붙입니다.
- 결과는 List 줄로 둡니다 — 물건은 로고 타일 40, 카드는 카드 그림 56, 지금 값은 오른쪽 라디오.
- 누르면 바로 더하고 닫는 목록(종목 추가)은 라디오를 끕니다(`selectionMark={false}`) — 줄 높이 48 · 좌우 24 는 그대로입니다.
- 초점은 검색칸에 두고, 화살표는 강조만 옮기고, `Enter` 로 고릅니다.
- 검색 시트 · 팝오버는 처음부터 가장 높은 높이로 열고(`fixedHeight`) 치는 동안 높이를 바꾸지 않습니다.
- 서버 검색은 300ms 뒤 한 번 보냅니다.
- 0건은 "'{검색어}'에 대한 검색 결과가 없어요" + 알림, 실패는 따로 + 다시 시도로 보입니다.
- 0건 · 실패 안내는 검색칸 바로 아래(결과 자리 위)에 붙입니다.
- 시트 · 팝오버의 끝 흐림은 결과(이전 결과 · 줄 스켈레톤 포함)에만 걸고, 0건 · 실패에서는 끕니다.
- 분류가 있으면 List Header 로 묶습니다.
- 바깥 칸은 1280 이상 머리 검색칸 아래 동작 줄에만 두고, 첫 줄을 짚은 채 열어 `Enter` 가 늘 짚은 줄을 실행하게 합니다.

### ❌ Don't

- 줄마다 `Tab` · 라디오 묶음처럼 목록에 들어가야 고르는 키보드.
- 목록 위 검색칸을 상자형(52)으로.
- 고른 줄을 브랜드 바탕으로 칠하기 · 단종을 흐리게.
- 글자마다 서버 요청.
- 검색 시트 · 팝오버를 내용만큼 두어 치는 대로 줄고 늘게 하기 — 검색칸이 오르내립니다.
- 실패를 "검색 결과가 없어요" 로.
- 높이를 고정한 시트 · 팝오버에서 0건 · 실패 안내를 남은 자리의 세로 가운데로 내리기 — 키보드에 가립니다.
- 0건 · 실패 자리에 끝 흐림을 걸어 안내 아래 "직접 추가" 줄을 흐리게 두기.
- 기관을 칩 묶음으로 고르기.
- 시트에서 하나를 고르는데 "완료" 를 한 번 더 누르게 하기.
- 누르면 바로 더하는 목록에 늘 빈 라디오를 두기 · 라디오를 빼며 줄 높이를 46 으로 줄이기 · 칸에 넣는 고르기(은행 · 카드 상품)에서 라디오를 빼기.
- 바깥 칸을 값을 고르는 칸(카테고리 · 기관 · 결재자)에 쓰기 · 1280 미만 · 앱에 쓰기 · 열 때 초점을 Popover 로 옮기기.

## Specification

`searchable-list.yaml` 의 규칙을 하나도 빼지 않고 조건마다 그립니다 — 웹 · 앱이 Searchable List 를 만들 때 이 값을 그대로 씁니다. 조건이 없는 `Base` 가 모든 조합에 걸리고, 뒤의 규칙이 앞의 같은 값을 덮습니다. 상태는 `enabled` 에서 바뀌는 값만 적습니다. 줄 · 검색칸의 나머지 값은 `list.yaml` · `input.yaml` 에 있습니다.

[그림: Specification — searchable-list.yaml 의 규칙 전부](../../site/components/specs/spec-sheet.tsx#searchable-list)
