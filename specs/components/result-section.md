# Result Section

> 화면이나 그 영역 가운데에 놓는 결과입니다 — 비어 있음 · 불러오기 실패 · 완료 · 찾을 수 없는 페이지 · 화면 오류를 한 틀로 그립니다. 불러오기에 실패했는데 "내역이 없어요" 처럼 비어 있음으로 보이지 않게, 실패는 아이콘 · 글 · "다시 시도" 로 다르게 보입니다.

결과는 아이콘 · 제목 · 설명 · 버튼 둘로 이뤄지고, 크기는 둘(화면 전체 · 일부)입니다.

수치 원본은 [`result-section.yaml`](result-section.yaml)입니다. 수치 표 자리(`[표: …]`)와 그림 자리(`[그림: …]`)는 사이트가 그 파일로 그립니다 — GitHub 에서는 그 파일 · 그림 코드로 가는 링크로 보입니다.

[그림: 이번 달 거래 없음 · 불러오기 실패 · 가져오기 완료 — 라이트 · 다크](../../site/components/specs/result-section.tsx#hero)

### 직접 골라 보기

결과(비어 있음 · 실패 · 완료) · 크기 · 버튼을 고르면 스펙대로 그린 결과와 그 코드가 바뀝니다.

[그림: 플레이그라운드](../../site/components/specs/result-section.tsx#playground)

## Anatomy

[그림: 결과는 아이콘 · 제목 · 설명 · 버튼 둘](../../site/components/specs/result-section.tsx#anatomy)

| ⓐ Asset | 아이콘 — lucide 선 아이콘 40. 비어 있음은 그 내용을 말하는 아이콘, 실패는 느낌표, 완료는 체크입니다. 애니메이션 에셋(Lottie)은 두지 않습니다. |
| ⓑ Title | 제목 — 무슨 상태인지 한 줄로 적습니다. |
| ⓒ Description | 설명 — 왜 · 무엇을 하면 되는지 최대 두 줄로 적습니다. |
| ⓓ First Button | 첫 버튼 — 해결 · 다음 동작(다시 시도 · 거래 추가)입니다. |
| ⓔ Second Button | 둘째 버튼 — 보조 동작(홈으로 · 다른 파일 가져오기)입니다. 글 버튼(14 · 700 · `fg-neutral-muted` · 36)으로, Card 머리 동작 · 아코디언 모두 펼치기 · List Header 오른쪽 버튼과 한 벌입니다(DESIGN.md Typography 의 "글자 역할"). |

[표: 부위](result-section.yaml#slots)

## Properties

### 크기

`large`(기본)는 화면 전체를 차지하는 결과입니다 — 제목 22 / 30, 설명 16 / 22(사이 12), 버튼 위 28. `medium` 은 카드 · 섹션 · 시트 안의 결과입니다 — 제목 16 / 22, 설명 14 / 19(사이 8), 버튼 위 24. 둘 다 좌우 48 · 위아래 16 이고 놓인 자리의 가운데에 섭니다. 높이를 고정한 검색 시트 · 팝오버의 결과 자리에서는 위에 붙입니다([Searchable List](searchable-list.md)). 아이콘 40 과 제목 사이는 16 입니다. 카드 안에서는 좌우 여백이 0 입니다 — 카드의 안 여백 24 가 가장자리를 맡습니다([Card](card.md)). 둘 다 두면 72 가 되어 좁은 카드에서 제목이 두 줄로 넘어가기 때문입니다.

[그림: large · medium](../../site/components/specs/result-section.tsx#sizes)

[표: 크기](result-section.yaml#size)

[표: 공통](result-section.yaml#base.enabled)

### Kind

결과는 셋입니다 — `empty`(비어 있음 · 처음 — 회색 아이콘) · `failure`(불러오기 실패 · 화면 오류 — 위험 색 느낌표, 첫 버튼은 "다시 시도") · `done`(완료 — 성공 색 체크).

[그림: 비어 있음 · 실패 · 완료](../../site/components/specs/result-section.tsx#kinds)

[표: 결과](result-section.yaml#kind)

## Guidelines

### 실패를 비어 있음으로 보이지 않습니다

불러오기에 실패하면 "내역이 없어요" 가 아니라 실패를 보입니다 — 비어 있다고 믿으면 사람은 기록을 다시 넣거나 떠나기 때문입니다. 실패는 `failure` 로, 무엇을 불러오지 못했는지와 "다시 시도" 를 둡니다. 이미 불러온 내용이 있으면 지우지 않고, 다시 불러오기 실패는 [Snackbar](snackbar.md) 로 가볍게 알립니다.

실패 Result Section 이 화면에 보이는 동안은 보조 값의 참조 알림("일부 정보를 불러오지 못했어요." 스낵바)을 띄우지 않고 미룹니다 — 사라지면 다시 봅니다. 같은 실패를 두 자리에서 말하지 않습니다(시트가 열린 동안 미루는 것과 같은 꼴입니다 — [Snackbar](snackbar.md) 의 "참조 알림").

불러오기가 끝나지 않아도 실패입니다 — 요청 제한(10초)이 지나면 기다리던 자리가 이 `failure` 로 바뀝니다. 언제 스켈레톤 · 원 · 안내 글을 보이고 언제 실패로 바꾸는지(시간표), 요청 제한 · 다시 시도는 [Skeleton 의 "기다리는 동안"](skeleton.md#기다리는-동안) 한 곳에 있습니다.

[그림: 실패 — 비어 있음과 다르게 · 다시 시도](../../site/components/specs/result-section.tsx#failure-guide)

### 버튼 — 해결 하나, 보조 하나

첫 버튼은 그 상태를 푸는 동작(다시 시도 · 거래 추가 · 가계부로 가기), 둘째는 보조(홈으로 · 다른 파일 가져오기)입니다. 버튼은 그 화면이 할 수 있을 때만 둡니다 — 보기만 하는 화면 · 걸러서 0건은 버튼 없이 둘 수 있습니다.

**버튼의 위계** — 다음 여정을 이끄는 핵심 행동인지, 그 상태를 푸는 보조 행동인지에 따라 고릅니다.

| 버튼 | 쓰는 때 | Desk 예 |
|---|---|---|
| Bottom CTA — 바닥 버튼([Button](button.md) `large` 48) | 화면 전체 결과에서 다음 여정의 핵심 행동 | 가져오기 완료 → "가계부로 가기" |
| Contained — Result Section 안 버튼(`medium` 40 `neutralWeak`) | 그 상태를 푸는 동작 · 보조 | 카드 안 빈 목록 → "거래 추가" · 실패 → "다시 시도" |

**실패에서 나가는 길** — 화면의 성격에 맞춥니다. 버튼을 모두 쓰지 않을 수도 있습니다.

| 버튼 | 쓰는 때 | Desk 예 |
|---|---|---|
| ‹ 뒤로 | 입력이 틀려 직전 단계로 고치러 갈 때 | 가져오기 — 파일 형식이 맞지 않음 → 파일 고르는 단계로 |
| ✕ 닫기 | 시트 · 대화상자 · 풀스크린처럼 잠깐 연 화면 — 닫기는 그 부품의 닫기 버튼입니다 | 카드 혜택 시트에서 불러오기 실패 → 닫고 원래 화면 |
| 홈으로 | 돌아갈 곳이 없을 때(바로 들어온 링크 · 404) | "페이지를 찾을 수 없어요" → 홈으로 |
| 다시 시도 | 같은 일을 다시 할 때 — 위 셋과 함께 둘 수 있다 | 거래를 불러오지 못했어요 → 다시 시도 |

[그림: 버튼 — 바닥 버튼(Bottom CTA) · 안 버튼(Contained) · 시트의 ✕ · 홈으로](../../site/components/specs/result-section.tsx#buttons-guide)

### 찾을 수 없는 페이지 · 화면 오류

없는 주소는 몰래 다른 곳으로 돌리지 않고 `large` 결과로 알립니다 — "페이지를 찾을 수 없어요" + "홈으로". 화면이 그리다 멈추면 빈 화면 대신 "문제가 생겼어요" + "다시 시도" 를 보입니다.

- **셸 안 화면 오류는 본문 자리에 — 앱 틀은 남깁니다.** 화면을 그리지 못하거나 그 화면을 받지 못하면(웹에서 받아 둔 적 없는 화면을 오프라인에서 열 때) 사이드바 · 상단 바 · 탭 바는 그대로 두고 본문 자리에만 `large` `failure` "문제가 생겼어요" + "다시 시도" 를 보입니다. 다른 메뉴로 갈 수 있게 하기 위해서입니다. 다시 시도는 연결이 없으면 약 3초 망을 기다렸다가, 돌아오지 않으면 다시 이 결과입니다([Skeleton](skeleton.md) 의 "기다리는 동안" — 연결이 없을 때).
- **앱 첫 실행에서 연결이 안 되면 스플래시 자리에 — 셸 밖입니다.** 로그인 확인이 연결 오류로 실패하면 로그인 화면으로 보내지 않고, 스플래시 자리(셸 밖 흰 면)에 `large` `failure` 제목 "연결할 수 없어요" · 설명 "인터넷 연결을 확인하고 다시 시도해주세요." 와 바닥 large 버튼 [다시 시도] 하나를 둡니다 — 앱 잠금 · 해지 완료와 같은 틀입니다. 실패로 넘어가는 때는 연결이 없을 때의 약 3초이고, 그 전까지는 스플래시(로고 묶음 + 원)입니다. 망이 돌아오면 저절로 다시 확인합니다. 로그인으로 나가는 길은 두지 않습니다 — 로그인도 망이 있어야 되기 때문입니다. 로그인 화면으로 보내는 것은 로그인이 정말 풀렸을 때(401)뿐입니다.

[그림: 화면 오류 — 셸 안은 본문 자리에 · 앱 첫 실행의 연결 오류는 스플래시 자리에 · 앱 틀까지 덮은 실패](../../site/components/specs/result-section.tsx#screen-error-guide)

### 비어 있는 까닭마다

같은 `empty` 라도 왜 비었는지에 따라 제목 · 설명 · 버튼이 다릅니다 — 제목이 까닭을 말합니다. 무엇을 하면 되는지 알려 다음 행동으로 이끌고, 화면을 떠나지 않게 하기 위해서입니다. 모양 · 값은 `empty` 그대로입니다.

| 까닭 | 제목 | 설명 | 버튼 | 아이콘 |
|---|---|---|---|---|
| 처음 — 아직 하나도 없음 | "아직 기록한 거래가 없어요" | 할 일 — "거래를 기록하면 날짜별로 여기에 모여요." | 첫 버튼 "거래 추가" | 그 내용(영수증) |
| 이 기간에 없음 | "10월 거래가 없어요" | 할 일 — "거래를 기록하면 여기에 모여요." | 그 화면에서 만들 수 있으면 첫 버튼 | 그 내용 |
| 걸러서 0건 | "조건에 맞는 거래가 없어요" | "조건을 바꾸거나 지워 보세요." | **없음** — 지우기는 필터 바 맨 앞이 맡습니다 | 걸러진 것(lucide `funnel-x`) |
| 검색 0건 | "'{검색어}'에 대한 … 없어요" — [Icon Picker](icon-picker.md) "…아이콘이 없어요" · [Searchable List](searchable-list.md) "…검색 결과가 없어요"(정해 둔 글) | 할 수 있는 일이 있으면 한 줄("카드사 이름으로도 찾아보세요.") | 없음 | `search-x` |

걸러서 0건에 "거래 추가" 를 두면 할 일이 틀립니다 — 조건 탓인데 기록이 없는 것처럼 읽힙니다. "조건 지우기" 버튼을 결과 안에 또 두지 않습니다 — 바로 위 필터 바의 지우기와 같은 일이 두 자리가 됩니다. 그 밖의 대신 보이는 것(스켈레톤 · 대체 그림 · 이니셜)과 고르는 표는 [Content Placeholder 의 "대신 보이는 것 고르기"](content-placeholder.md#대신-보이는-것-고르기) 에 있습니다.

[그림: 비어 있는 까닭 — 처음 · 걸러서 0건 · 검색 0건](../../site/components/specs/result-section.tsx#empty-guide)

### 글

제목은 상태 한 줄입니다(큰 글씨라 마침표 없이) — "이번 달 거래가 없어요" · "거래를 불러오지 못했어요". 설명은 해요체 문장에 마침표를 찍고 최대 두 줄로 씁니다(글자 100% 기준 — 큰 글자에서 줄 수로 자르지 않습니다) — 비어 있으면 무엇을 하면 되는지("거래를 기록하면 여기에 모여요."), 실패면 할 수 있는 일("잠시 뒤 다시 시도해 주세요."). 비어 있는 까닭마다의 글은 위 표를 따릅니다. 서버가 보낸 글 · 예외 · 영어를 보이지 않습니다.

## 코드

레시피 `recipes/shadcn/components/ui/result-section.tsx` 를 씁니다. 아래 미리보기는 스펙 값으로 그린 모습입니다.

### 비어 있음

[그림: 이번 달 거래 없음](../../site/components/specs/result-section.tsx#ex-empty)

```tsx
import { ResultSection } from "@/components/ui/result-section"

<ResultSection
  kind="empty"
  icon={<ReceiptText />}
  title="이번 달 거래가 없어요"
  description="거래를 기록하면 여기에 모여요."
  primaryAction={{ label: "거래 추가", icon: <Plus />, onClick: openAddTx }}
/>
```

### 불러오기 실패 — 다시 시도

[그림: 거래를 불러오지 못함](../../site/components/specs/result-section.tsx#ex-failure)

```tsx
{query.isError && !query.data ? (
  <ResultSection
    kind="failure"
    size="medium"
    title="거래를 불러오지 못했어요"
    description="잠시 뒤 다시 시도해 주세요."
    primaryAction={{ label: "다시 시도", onClick: () => query.refetch() }}
  />
) : (
  <TransactionList items={query.data} />
)}
```

### 완료 · 찾을 수 없는 페이지

[그림: 가져오기 완료 · 404](../../site/components/specs/result-section.tsx#ex-done)

```tsx
<ResultSection
  kind="done"
  title="1,204건을 가져왔어요"
  description="건너뛴 줄 3 · 실패 0"
  primaryAction={{ label: "가계부로 가기", onClick: goLedger }}
  secondaryAction={{ label: "다른 파일 가져오기", onClick: reset }}
/>

<ResultSection kind="empty" icon={<SearchX />} title="페이지를 찾을 수 없어요" primaryAction={{ label: "홈으로", href: "/" }} />
```

## Behavior

| 인터랙션 | 동작 |
|---|---|
| 불러오는 중 → 결과 | 투명도로 바뀝니다(150ms). 결과는 보조 기술에 알립니다(`role="status"`) — 실패는 무엇이 안 됐는지까지 알립니다. 10초 안에 오지 않으면 실패입니다([Skeleton 의 시간표](skeleton.md#기다리는-동안)) |
| 다시 시도 | 다시 불러옵니다 — 그동안 버튼에 로딩을 걸고, 시간표를 처음부터 다시 셉니다(10초) |
| 이미 불러온 내용이 있는데 다시 불러오기 실패 | 내용을 지우지 않습니다 — [Snackbar](snackbar.md) 로 가볍게 알립니다 |
| 글자 크기 설정 | 제목 · 설명 · 버튼 글이 커지고 줄을 바꿔 받습니다 — 줄 수로 자르지 않습니다. 아이콘은 px 그대로입니다 |

## Accessibility

| 기준 | 검증 |
|---|---|
| **WCAG 1.4.3** Color contrast(글자 ≥ 4.5:1) | 제목 `fg-neutral` 16.41 · 13.42(바탕 `bg-layer-default`), 설명 · 둘째 버튼 `fg-neutral-muted` 7.11 · 6.67 ✓ |
| **WCAG 1.4.4** Resize text | 제목 · 설명 · 버튼 글이 글자 크기 설정을 따르고, 줄을 바꿔 받아 잘리지 않습니다 ✓. 아이콘은 장식이라 px 그대로입니다 |
| **WCAG 1.4.11** Non-text contrast(≥ 3:1) | 아이콘은 장식입니다 — 상태는 제목이 말합니다(실패 `fg-critical` 5.06 · 6.08, 완료 `fg-positive`) |
| **WCAG 1.3.1** Info and relationships | 제목은 제목 태그입니다(화면 전체면 그 화면의 제목 단계) |
| **WCAG 4.1.3** Status messages | 결과로 바뀌면 `role="status"` 로 알립니다 |
| **WCAG 2.5.8** Target Size — Minimum(AA ≥ 24×24) | 첫 버튼 40 · 둘째 버튼 36 ✓ |
| **ARIA** | 아이콘 `aria-hidden`. 버튼은 Button 그대로입니다 |

## Do / Don't

### ✅ Do

- 불러오기 실패는 `failure` + "다시 시도" 로 보입니다.
- 비어 있으면 무엇을 하면 되는지 한 줄 + 첫 동작을 둡니다 — 제목이 까닭(처음 · 이 기간 · 걸러서 · 검색)을 말합니다.
- 화면 전체의 핵심 행동은 바닥 버튼, 그 상태를 푸는 동작은 안 버튼으로 둡니다.
- 없는 주소 · 화면 오류도 같은 틀로 알립니다.

### ❌ Don't

- 실패를 "내역이 없어요" 로 보이지 않습니다.
- 버튼을 셋 이상 두지 않습니다.
- 걸러서 0건에 "거래 추가" 를 두거나, 필터 바가 있는데 "조건 지우기" 버튼을 또 두지 않습니다.
- 예외 · 서버 글 · 영어를 설명에 넣지 않습니다.
- 이미 보이는 내용을 지우고 실패 화면으로 덮지 않습니다.

## Specification

`result-section.yaml` 의 규칙을 하나도 빼지 않고 조건마다 그립니다 — 웹 · 앱이 Result Section 을 만들 때 이 값을 그대로 씁니다. 조건이 없는 `Base` 가 모든 조합에 걸리고, 뒤의 규칙이 앞의 같은 값을 덮습니다.

[그림: Specification — result-section.yaml 의 규칙 전부](../../site/components/specs/spec-sheet.tsx#result-section)
