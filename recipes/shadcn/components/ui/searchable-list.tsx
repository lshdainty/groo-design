import * as React from "react";
import { Search, SearchX } from "lucide-react";

import { cn } from "@/lib/utils";
import { Input, type InputProps } from "@/components/ui/input";
import { listHeaderVariants } from "@/components/ui/list";
import { Popover, PopoverAnchor, PopoverContent, type PopoverContentProps } from "@/components/ui/popover";
import { radiomarkDotVariants, radiomarkVariants } from "@/components/ui/radio-group";
import { ResultSection } from "@/components/ui/result-section";
import { LoadingRegion, Skeleton, type WaitPhase } from "@/components/ui/skeleton";
import { imageFrameRadius } from "@/components/ui/image-frame";

/*
 * Groo Searchable List — 위 검색칸에 치는 대로 아래 목록이 걸러지고 하나를 고르는 묶음. 수치 원본은
 * specs/components/searchable-list.yaml(줄 · 검색칸의 나머지 값은 list.yaml · input.yaml).
 * 부품: 검색칸은 Text Input 밑줄형, 결과는 List 줄 +
 * 오른쪽 Radiomark, 결과 없음은 Result Section, 키보드는 콤보박스(초점은 입력칸, 화살표는 강조만 옮긴다).
 *
 *   SearchableList          묶음. value · onValueChange(value — 고르면. 시트는 여기서 닫는다) · query · onQueryChange(query — 치는 대로) ·
 *                           onSearch(query — 서버 검색, 마지막 입력 뒤 searchDelay 기본 300ms 에 한 번) · placement "sheet"(기본 —
 *                           Input Button 의 검색 시트 · 팝오버, 고르면 닫힌다) · "inline"(화면 · 단계 안 — 라디오만 바뀐다) ·
 *                           "anchored"(바깥 칸 — 화면에 이미 있는 Input 에 붙은 Popover, 1280 이상 웹만. 열림은 묶음이 쥔다) ·
 *                           size "responsive"(기본 — 1280 미만 large 40 · 이상 medium 34, 앱은 large) · selectionMark(기본 true — 줄 오른쪽
 *                           라디오. 누르면 바로 더하고 닫는 목록(종목 추가)은 false — 지금 값이 없어 라디오를 그리지 않는다, value 를 주지 않는다)
 *   SearchableListInput     검색칸 — Input variant="underline" 을 스스로 건다(앞 돋보기 · 지우기). placeholder("{무엇} 검색") · aria-label(기본 "검색").
 *                           role="combobox" · aria-expanded · aria-controls · aria-autocomplete="list" · aria-activedescendant(강조한 줄, 없으면 비움).
 *                           ↓ ↑ 강조 · Enter 고름 · Esc 지움(비었으면 시트 · 팝오버를 닫게 둔다). 스스로 초점을 옮기지 않는다 —
 *                           시트 · 팝오버가 열릴 때 focusSearchableList 로 넘겨받는다. 키보드 · ARIA 는 useSearchableListField 그대로다
 *   useSearchableListField  검색칸의 키보드 · ARIA 를 다른 입력에 펼쳐 쓰는 훅 — ref · value · onChange · onKeyDown · role="combobox" ·
 *                           aria-expanded · aria-controls · aria-autocomplete · aria-activedescendant 를 돌려준다. SearchableList 안에서 부른다
 *   SearchableListAnchor    바깥 칸(anchored) — 화면의 Input 을 감싸 Popover 의 기준으로 삼는다. children 은 (field) => 입력 — field 를
 *                           Input 에 펼친다(useSearchableListField 와 같은 값). 칸을 눌러도 Popover 는 닫히지 않는다
 *   SearchableListPopover   바깥 칸(anchored)의 표면 — Popover 를 칸 아래 · 왼쪽 끝에 칸 폭(최소 320 · 최대 480)으로, 위아래 8.
 *                           열 때 · 닫을 때 초점을 옮기지 않는다(onOpenAutoFocus · onCloseAutoFocus 를 막는다 — 초점은 칸에 그대로)
 *   SearchableListResults   결과 목록 — role="listbox", aria-label(대상 — "은행")
 *   SearchableListGroup     분류 — label(List Header mediumWeak — 14 · 500 · fg-neutral-subtle), role="group" 의 이름. 줄이 없으면 머리째 숨긴다
 *   SearchableListItem      결과 줄 — role="option" · aria-selected(지금 값). value · title · detail · prefix(Logo Tile 40 · 카드 그림 56 · Avatar).
 *                           오른쪽 라디오(24)는 스스로 그린다(보는 표시 — 보조 기술에 숨긴다). selectionMark false 면 그리지 않는다 — 줄은 최소 48 그대로
 *   SearchableListEmpty     0건 — Result Section medium "'{검색어}'에 대한 검색 결과가 없어요"(제목은 검색어로 만든다 · role="status" 로 알린다) · description
 *   SearchableListError     실패 — Result Section failure "검색 결과를 불러오지 못했어요" + "다시 시도"(onRetry) · 0건과 따로
 *                           둘 다 결과 자리 위(검색칸 바로 아래)에 붙는다 — 남는 높이를 채워 세로 가운데로 내리지 않는다(높이를 고정한 시트 · 팝오버도)
 *   SearchableListSkeleton  불러오는 줄 — rows(기본 5) · prefix "logo" · "cardArt" · "avatar" · "none"(기본). 줄 높이 그대로.
 *                           phase(서버 검색 — 요청을 보낸 때부터 센 useWaitPhase)를 주면 기다리는 영역(LoadingRegion)으로 감싸 그 시계로
 *                           그린다 — 0 ~ 1초 보이지 않게 · 1초 줄 · 5초 오래 걸림 글(줄과 같은 좌우 24)
 *   focusSearchableList     시트 · 팝오버의 onOpenAutoFocus 에 건다 — 첫 초점을 표면 대신 검색칸에, 지금 값을 가운데로(열린 뒤 다시 옮기지 않는다)
 *                           검색 시트 · 팝오버 표면(BottomSheetContent · PopoverContent)에는 fixedHeight 도 함께 준다 — 처음부터 가장 높은
 *                           높이(시트 화면 높이의 90% · 팝오버 600 과 남은 공간 중 작은 쪽)로 열고 거르는 동안 바꾸지 않는다(searchable-list.md)
 *   matchesSearch           거르는 규칙 — 검색어와 이름 · 별칭을 NFC 로 맞추고 대소문자 · 공백을 무시해, 하나에 들어 있으면 true. 들고 있는 목록 ·
 *                           서버 검색이 같은 규칙이다. 초성 검색은 아직 정하지 않았다
 *
 * 검색칸: Input 밑줄형(화면에 입력이 하나뿐인 목록 위 검색) — 아래 1px stroke-neutral-weak,
 *   치는 동안 2px stroke-neutral-contrast, 모서리 · 좌우 여백 없음. 좌우 24 안에 두어 돋보기와 줄의 앞 붙이개가 한 줄에 선다. 목록이
 *   스크롤해도 위에 붙어 있다(sticky — 바탕은 놓인 자리의 면: 시트 · 팝오버 bg-layer-floating, 화면 · 단계 bg-layer-default). 칸 ↔ 목록 8.
 * 결과 줄: List 의 누르는 줄 — 위아래 12 · 좌우 24, 제목 16 / 22 · 400 · fg-neutral, 설명 13 / 18 · fg-neutral-subtle, 앞 붙이개 ↔ 글 12.
 *   고른 줄의 바탕은 칠하지 않는다 — 오른쪽 라디오만 켠다(채운 원 + 점, radio-group.yaml). 단종처럼 알릴 것은 흐리지 않고 Badge 를 단다.
 * 강조: 화살표로 짚은 줄 · 마우스를 올린 줄이 같은 바탕 — 좌우 6 들어온 bg-layer-default-pressed · 모서리 10(List 의 누름 바탕). 한 번에
 *   한 줄, 초점은 검색칸에 그대로다. 누르면 같은 바탕 + 콘텐츠만 2px 거리 축소(기준 max(높이, 폭 ÷ 4, 24) — 모션 줄이기면 하지 않는다).
 *   마우스 · 누름은 바탕이 좌우 0 → 6 들어오며 모서리 0 → 10 으로 150ms 에 둥글어진다(Menu 알약과 같다).
 *   화살표로 옮길 때는 바로 바뀐다(전환 없음). 마우스로 짚은 강조는 포인터가 목록을 떠나면 지운다 — 키보드로 짚은 강조는 남는다.
 *   강조한 줄은 붙은 검색칸에 가리지 않게 보이도록 스크롤한다.
 * 키보드(콤보박스): 글자는 거르고 강조를 지운다 · ↓ ↑ 는 한 줄씩(강조가 없으면 ↓ 첫 줄 · ↑ 마지막 줄, 끝에서 멈춘다 —
 *   분류 머리는 건너뛴다) · Enter 는 강조한 줄을 고른다(강조가 없으면 아무것도 하지 않고 폼을 제출하지 않는다) · Esc 는 검색어가 있으면 지우고
 *   (시트 · 팝오버는 그대로) 비었으면 시트 · 팝오버의 Esc 로 닫힌다 · Tab 은 검색칸을 떠난다. 줄은 Tab 으로 들어가지 않는다.
 *   글자를 조합하는 동안(한글 입력)의 화살표 · Enter · Esc 는 조합의 것이다.
 * 바깥 칸(anchored): 칸에 글자(공백 아닌)가 있으면 열리고 비면 닫힌다. Esc · 바깥 누르기 · 줄 고르기도 닫는다(Esc 는 글자 · 초점을 칸에 남긴다).
 *   이 자리만 강조가 비지 않는다 — 열면 첫 줄을 짚고 칠 때마다 첫 줄로 돌아가, Enter 는 늘 짚은 줄(기본 첫 줄)을 실행한다. 마우스로 짚었다가
 *   포인터가 목록을 떠나면 지우지 않고 키보드로 짚었던 줄(없으면 첫 줄)로 돌아간다. 줄은 라디오 없음(selectionMark false) · 분류 머리 없음.
 * 서버 검색은 마지막 입력 뒤 300ms 에 한 번 — 글자마다 보내지 않는다. 들고 있는 목록은 onQueryChange 로 바로 거른다.
 *   받는 중 = 치는 300ms(아직 보내지 않았다) 또는 질의 중 — 그동안 0건 안내 · 실패를 띄우지 않는다(1초까지 빈 자리(높이만) 또는 이전 결과).
 *   한글 조합 중은 받는 중으로 세지 않는다 — 조합 중에 글자가 바뀌면 입력으로 세어 300ms 를 다시 센다.
 *   받는 동안은 이전 결과를 남기고(강조만 지운다) 1초가 넘으면 줄 스켈레톤으로 바꾼다. 시계는 요청을 보낸 때부터 하나다(치는 동안은 늘 "quiet") —
 *   쓰는 쪽이 useWaitPhase(질의 중)로 세어 SearchableListSkeleton 의 phase 로 넘긴다(이전 결과를 1초 둔 뒤 붙어도 바로 줄 · 5초 글 · 10초 실패가 같은 시계).
 * 결과 개수는 알리지 않는다 — 0건 · 실패만 Result Section 의 role="status" 가 한 번 알린다.
 * 끝 흐림(Scroll Fog overlayBody)은 이 레시피가 걸지 않는다 — 시트 · 팝오버에서 부르는 쪽이 결과 자리를 ScrollFog use="overlayBody" 로
 *   감싼다. 결과가 있을 때만(받는 동안 남긴 이전 결과 · 줄 스켈레톤도) 흐리고, 0건 · 실패(안내와 그 아래 "직접 추가" 줄)에는 같은 상자에서
 *   fog={false} 로 흐림만 끈다(fog={results.length > 0} 식) — 상자 · 여백(위 20 · 아래 80) · 스크롤 여유는 그대로라 결과 ↔ 0건에 상자를
 *   갈아 끼우지 않는다.
 */

export type SearchableListPlacement = "sheet" | "inline" | "anchored";
export type SearchableListSize = "large" | "medium" | "responsive";

type HighlightSource = "keyboard" | "pointer";

type SearchableListContextValue = {
  value: string | undefined;
  select: (value: string) => void;
  query: string;
  changeQuery: (query: string) => void;
  placement: SearchableListPlacement;
  size: SearchableListSize;
  selectionMark: boolean;
  listboxId: string;
  inputRef: React.MutableRefObject<HTMLInputElement | null>;
  listboxRef: React.MutableRefObject<HTMLElement | null>;
  highlighted: string | null;
  highlightSource: HighlightSource;
  highlight: (id: string | null, source: HighlightSource) => void;
  /** 줄이 빠질 때 — 그 줄이 강조돼 있었으면 강조를 지운다 */
  release: (id: string) => void;
  /** 바깥 칸(anchored) — Popover 가 열렸는지 · 닫기 */
  open: boolean;
  setOpen: (open: boolean) => void;
  /** 바깥 칸(anchored) — 칸을 감싼 기준(누르면 닫지 않는다) */
  anchorRef: React.MutableRefObject<HTMLDivElement | null>;
  /** 바깥 칸(anchored) — 키보드로 짚었던 줄(없으면 첫 줄)로 돌아간다 */
  restore: () => void;
};

const SearchableListContext = React.createContext<SearchableListContextValue | null>(null);

function useSearchableList(name: string) {
  const ctx = React.useContext(SearchableListContext);
  if (!ctx) throw new Error(`${name} 는 SearchableList 안에 둔다.`);
  return ctx;
}

function mergeRefs<T>(...refs: (React.Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<T | null>).current = node;
    }
  };
}

// 결과 줄 — 문서 순서대로(분류 머리는 줄이 아니라 건너뛴다)
const optionsOf = (listbox: HTMLElement | null) =>
  listbox ? Array.from(listbox.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])')) : [];

// 스크롤하는 조상 — 시트 본문 · 팝오버 · 화면
function scrollParentOf(el: HTMLElement): HTMLElement | null {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const { overflowY } = getComputedStyle(p);
    if ((overflowY === "auto" || overflowY === "scroll") && p.scrollHeight > p.clientHeight) return p;
  }
  return null;
}

// 줄이 보이게 스크롤한다 — 위에 붙은 검색칸 아래로(가리지 않게). center 는 처음 열 때 지금 값을 가운데로
function revealOption(option: HTMLElement, field: HTMLElement | null, block: "nearest" | "center") {
  const scroller = scrollParentOf(option);
  if (!scroller) return;
  const box = scroller.getBoundingClientRect();
  const rect = option.getBoundingClientRect();
  const covered = field && scroller.contains(field) ? Math.max(0, field.getBoundingClientRect().bottom - box.top) : 0;
  const top = box.top + covered;
  if (block === "center") {
    scroller.scrollTop += rect.top + rect.height / 2 - (top + (box.bottom - top) / 2);
    return;
  }
  if (rect.top < top) scroller.scrollTop -= top - rect.top;
  else if (rect.bottom > box.bottom) scroller.scrollTop += rect.bottom - box.bottom;
}

// ── 거르는 규칙 ───────────────────────────────────────────────
// NFC 로 맞추고 소문자로 바꾸고 공백을 모두 지운다 — "kx 은행" · "KX은행" · 조합형 한글이 같은 글이 된다
const foldForSearch = (text: string) => text.normalize("NFC").toLowerCase().replace(/\s+/g, "");

/** 거르는 규칙 — 이름 · 별칭 중 하나에 검색어가 들어 있으면 true(빈 검색어는 모두 남긴다). 초성 검색은 하지 않는다 */
export function matchesSearch(query: string, ...names: (string | null | undefined)[]): boolean {
  const q = foldForSearch(query);
  if (q === "") return true;
  return names.some((name) => name != null && foldForSearch(name).includes(q));
}

// ── 첫 초점 ──────────────────────────────────────────────────
/**
 * 시트 · 팝오버의 onOpenAutoFocus 에 건다 — 표면 대신 검색칸에 첫 초점을 주고, 지금 값이 보이게 가운데로 스크롤한다.
 * 열린 뒤 다시 옮기지 않는다(시트가 넘겨주는 한 번뿐이다).
 */
export function focusSearchableList(event: Event) {
  const surface = event.currentTarget instanceof HTMLElement ? event.currentTarget : null;
  const input = surface?.querySelector<HTMLInputElement>('[data-slot="searchable-list-field"] input');
  if (!surface || !input) return;
  event.preventDefault();
  input.focus({ preventScroll: true });
  const current = surface.querySelector<HTMLElement>('[data-slot="searchable-list-item"][aria-selected="true"]');
  const field = input.closest<HTMLElement>('[data-slot="searchable-list-field"]');
  if (current) revealOption(current, field, "center");
}

// ── 묶음 ─────────────────────────────────────────────────────
export interface SearchableListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** 지금 고른 값 — 오른쪽 라디오가 켜진 줄 */
  value?: string;
  defaultValue?: string;
  /** 고르면 — 시트는 여기서 닫는다(placement "sheet") */
  onValueChange?: (value: string) => void;
  /** 검색어(제어) */
  query?: string;
  defaultQuery?: string;
  /** 치는 대로 — 들고 있는 목록은 여기서 바로 거른다 */
  onQueryChange?: (query: string) => void;
  /** 서버 검색 — 마지막 입력 뒤 searchDelay 에 한 번 */
  onSearch?: (query: string) => void;
  /** 서버 검색을 기다리는 시간(ms) — 기본 300 */
  searchDelay?: number;
  /**
   * "sheet"(기본 — 검색 시트 · 팝오버, 고르면 닫힌다) · "inline"(화면 · 단계 안, 라디오만 바뀐다) ·
   * "anchored"(바깥 칸 — 화면의 Input 에 붙은 Popover, 1280 이상 웹만. SearchableListAnchor · SearchableListPopover 와 함께 쓴다)
   */
  placement?: SearchableListPlacement;
  /** "responsive"(기본 — 1280 미만 large 40 · 이상 medium 34) · "large"(앱) · "medium" */
  size?: SearchableListSize;
  /**
   * 줄 오른쪽 라디오(지금 값 표시, 기본 true). 누르면 바로 더하고 닫는 목록(종목 추가)은 false — 지금 값이 없어 라디오를 그리지 않는다.
   * 그때는 value 를 주지 않는다. 줄 높이(최소 48) · 좌우 24 · 키보드는 그대로(searchable-list.md "누르면 바로 더하는 목록")
   */
  selectionMark?: boolean;
}

const SearchableList = React.forwardRef<HTMLDivElement, SearchableListProps>(
  (
    {
      value: valueProp,
      defaultValue,
      onValueChange,
      query: queryProp,
      defaultQuery = "",
      onQueryChange,
      onSearch,
      searchDelay = 300,
      placement = "sheet",
      size = "responsive",
      selectionMark = true,
      className,
      ...props
    },
    ref,
  ) => {
    const [innerValue, setInnerValue] = React.useState(defaultValue);
    const [innerQuery, setInnerQuery] = React.useState(defaultQuery);
    const value = valueProp !== undefined ? valueProp : innerValue;
    const query = queryProp !== undefined ? queryProp : innerQuery;
    const [highlighted, setHighlighted] = React.useState<string | null>(null);
    const [highlightSource, setHighlightSource] = React.useState<HighlightSource>("keyboard");
    // 바깥 칸(anchored)의 열림 — 칸에 글자가 있으면 열리고 비면 닫힌다
    const [open, setOpen] = React.useState(false);
    const listboxId = `${React.useId()}listbox`;
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const listboxRef = React.useRef<HTMLElement | null>(null);
    const anchorRef = React.useRef<HTMLDivElement | null>(null);
    // 키보드로 짚었던 줄 — 바깥 칸에서 마우스가 목록을 떠나면 이 줄로 돌아간다
    const keyboardRef = React.useRef<string | null>(null);
    const anchored = placement === "anchored";
    const timer = React.useRef<number | undefined>(undefined);
    const latest = React.useRef({ onValueChange, onQueryChange, onSearch, searchDelay, controlledValue: valueProp !== undefined, controlledQuery: queryProp !== undefined });
    React.useLayoutEffect(() => {
      latest.current = { onValueChange, onQueryChange, onSearch, searchDelay, controlledValue: valueProp !== undefined, controlledQuery: queryProp !== undefined };
    });
    React.useEffect(() => () => window.clearTimeout(timer.current), []);

    const select = React.useCallback(
      (next: string) => {
        if (!latest.current.controlledValue) setInnerValue(next);
        latest.current.onValueChange?.(next);
        // 바깥 칸은 줄을 고르면(동작을 실행하면) 닫는다 — 시트 · 팝오버는 부르는 자리가 닫는다
        if (anchored) setOpen(false);
      },
      [anchored],
    );

    // 치기 · 지우기 · Esc — 강조는 지우고, 서버 검색은 마지막 입력 뒤 한 번
    const changeQuery = React.useCallback(
      (next: string) => {
        setHighlighted(null);
        keyboardRef.current = null;
        // 바깥 칸 — 글자가 있으면 열고 비면 닫는다. 강조는 결과가 첫 줄로 다시 짚는다
        if (anchored) setOpen(next.trim() !== "");
        if (!latest.current.controlledQuery) setInnerQuery(next);
        latest.current.onQueryChange?.(next);
        if (latest.current.onSearch) {
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => latest.current.onSearch?.(next), latest.current.searchDelay);
        }
      },
      [anchored],
    );

    const highlight = React.useCallback((id: string | null, source: HighlightSource) => {
      if (source === "keyboard") keyboardRef.current = id;
      setHighlighted(id);
      setHighlightSource(source);
    }, []);

    // 바깥 칸 — 마우스가 목록을 떠나면 지우지 않고 키보드로 짚었던 줄(없으면 첫 줄)로 돌아간다
    const restore = React.useCallback(() => {
      const options = optionsOf(listboxRef.current);
      const back = options.find((o) => o.id === keyboardRef.current) ?? options[0];
      highlight(back ? back.id : null, "keyboard");
    }, [highlight]);

    // 강조한 줄이 사라지면(걸러짐 · 새 결과) 강조도 지운다 — aria-activedescendant 가 없는 줄을 가리키지 않게. 줄이 빠질 때 알린다
    const highlightedRef = React.useRef<string | null>(null);
    React.useLayoutEffect(() => {
      highlightedRef.current = highlighted;
    });
    const release = React.useCallback((id: string) => {
      if (highlightedRef.current === id) setHighlighted(null);
    }, []);

    const ctx = React.useMemo<SearchableListContextValue>(
      () => ({ value, select, query, changeQuery, placement, size, selectionMark, listboxId, inputRef, listboxRef, highlighted, highlightSource, highlight, release, open, setOpen, anchorRef, restore }),
      [value, select, query, changeQuery, placement, size, selectionMark, listboxId, highlighted, highlightSource, highlight, release, open, restore],
    );

    const root = (
      <div
        ref={ref}
        data-slot="searchable-list"
        data-placement={placement}
        data-selection-mark={selectionMark ? undefined : "off"}
        // 바깥 칸은 칸이 화면(머리)에 있고 목록은 Popover 로 뜬다 — 묶음은 자리를 차지하지 않는다
        className={cn(anchored ? "contents font-sans" : "flex flex-col gap-x2 font-sans", className)}
        {...props}
      />
    );
    return (
      <SearchableListContext.Provider value={ctx}>
        {anchored ? (
          <Popover open={open} onOpenChange={setOpen}>
            {root}
          </Popover>
        ) : (
          root
        )}
      </SearchableListContext.Provider>
    );
  },
);
SearchableList.displayName = "SearchableList";

// ── 검색칸의 키보드 · ARIA ────────────────────────────────────
/** useSearchableListField 가 돌려주는 값 — 입력(<input> · Input)에 그대로 펼친다 */
export interface SearchableListFieldProps {
  ref: (node: HTMLInputElement | null) => void;
  value: string;
  onChange: React.ChangeEventHandler<HTMLInputElement>;
  onKeyDown: React.KeyboardEventHandler<HTMLInputElement>;
  role: "combobox";
  "aria-expanded": boolean;
  "aria-controls": string | undefined;
  "aria-autocomplete": "list";
  "aria-activedescendant": string | undefined;
  autoComplete: "off";
  spellCheck: false;
}

export interface UseSearchableListFieldOptions {
  /** 입력의 ref — 돌려주는 ref 와 합친다 */
  ref?: React.Ref<HTMLInputElement>;
  /** 먼저 받는 키 — preventDefault 하면 묶음의 키 처리를 건너뛴다 */
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
}

/**
 * 검색칸의 키보드 · ARIA — SearchableListInput 과 바깥 칸(SearchableListAnchor)이 함께 쓴다. SearchableList 안에서 부른다.
 * 글자는 거르고 · ↓ ↑ 는 강조만 옮기고(끝에서 멈춘다) · Enter 는 강조한 줄을 고른다(강조가 없으면 아무것도 하지 않고 폼을 제출하지 않는다).
 * Esc 는 놓인 자리를 따른다 — sheet · inline 은 검색어가 있으면 지우고(비었으면 시트 · 팝오버가 닫는다), anchored 는 Popover 만 닫고
 * 글자 · 초점을 칸에 남긴다. 글자를 조합하는 동안(한글)의 키는 조합의 것이다.
 */
export function useSearchableListField(options: UseSearchableListFieldOptions = {}): SearchableListFieldProps {
  const ctx = useSearchableList("useSearchableListField");
  const { inputRef, changeQuery, placement } = ctx;
  const { ref: outerRef, onKeyDown } = options;
  const anchored = placement === "anchored";
  const queryRef = React.useRef(ctx.query);
  React.useLayoutEffect(() => {
    queryRef.current = ctx.query;
  });

  // Esc(sheet · inline) — 검색어가 있으면 지운다. 시트 · 팝오버(Radix)는 문서에서 먼저 Esc 를 받아 닫으므로 창(window)에서 더 먼저 받아
  // 막아 둔다(막힌 Esc 는 닫지 않는다). 비었으면 그대로 두어 시트 · 팝오버가 닫힌다. 바깥 칸은 Popover 가 Esc 로 닫히게 둔다
  React.useEffect(() => {
    if (anchored) return;
    const onEscape = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.isComposing || e.target !== inputRef.current || queryRef.current === "") return;
      e.preventDefault();
      changeQuery("");
    };
    window.addEventListener("keydown", onEscape, true);
    return () => window.removeEventListener("keydown", onEscape, true);
  }, [anchored, inputRef, changeQuery]);

  const ref = React.useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node;
      if (typeof outerRef === "function") outerRef(node);
      else if (outerRef) (outerRef as React.MutableRefObject<HTMLInputElement | null>).current = node;
    },
    [inputRef, outerRef],
  );

  const move = (step: 1 | -1) => {
    const options = optionsOf(ctx.listboxRef.current);
    if (options.length === 0) return;
    const at = options.findIndex((o) => o.id === ctx.highlighted);
    const next = at < 0 ? (step === 1 ? 0 : options.length - 1) : Math.min(options.length - 1, Math.max(0, at + step));
    const option = options[next];
    if (!option) return;
    ctx.highlight(option.id, "keyboard");
    // 묶음 안 검색칸은 목록 위에 붙어 있다 — 그 아래로 보이게
    revealOption(option, inputRef.current?.closest<HTMLElement>('[data-slot="searchable-list-field"]') ?? null, "nearest");
  };

  // 바깥 칸은 열린 동안만 목록이 문서에 있다
  const expanded = anchored ? ctx.open : true;
  return {
    ref,
    value: ctx.query,
    onChange: (e) => changeQuery(e.target.value),
    onKeyDown: (e) => {
      onKeyDown?.(e);
      // 글자를 조합하는 동안(한글)의 키는 조합의 것이다
      if (e.defaultPrevented || e.nativeEvent.isComposing || e.keyCode === 229) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        move(e.key === "ArrowDown" ? 1 : -1);
      } else if (e.key === "Enter") {
        // 강조가 없으면 아무것도 하지 않는다 — 폼을 제출하지 않는다
        e.preventDefault();
        const option = ctx.highlighted ? document.getElementById(ctx.highlighted) : null;
        const value = option?.getAttribute("data-value");
        if (value != null) ctx.select(value);
      } else if (e.key === "Escape" && anchored && ctx.open) {
        // 바깥 칸 — Popover 만 닫는다(글자 · 초점은 칸에 그대로)
        e.preventDefault();
        ctx.setOpen(false);
      }
    },
    role: "combobox",
    "aria-expanded": expanded,
    "aria-controls": expanded ? ctx.listboxId : undefined,
    "aria-autocomplete": "list",
    "aria-activedescendant": ctx.highlighted ?? undefined,
    autoComplete: "off",
    spellCheck: false,
  };
}

// ── 검색칸 ───────────────────────────────────────────────────
export interface SearchableListInputProps
  extends Omit<InputProps, "variant" | "size" | "prefixIcon" | "clearable" | "value" | "defaultValue" | "onChange" | "type" | "role"> {
  /** 이름 — 기본 "검색"(라벨이 없으니 aria-label) */
  "aria-label"?: string;
}

const SearchableListInput = React.forwardRef<HTMLInputElement, SearchableListInputProps>(
  ({ "aria-label": ariaLabel = "검색", onKeyDown, className, ...props }, ref) => {
    const ctx = useSearchableList("SearchableListInput");
    const { ref: fieldRef, value, onChange, onKeyDown: onFieldKeyDown, ...aria } = useSearchableListField({ ref, onKeyDown });

    return (
      <div
        data-slot="searchable-list-field"
        className={cn("sticky top-0 z-[1] px-x6", ctx.placement === "sheet" ? "bg-bg-layer-floating" : "bg-bg-layer-default")}
      >
        <Input
          ref={fieldRef}
          variant="underline"
          size={ctx.size}
          prefixIcon={<Search />}
          clearable
          type="text"
          {...aria}
          aria-label={ariaLabel}
          className={className}
          {...props}
          value={value}
          onChange={onChange}
          onKeyDown={onFieldKeyDown}
        />
      </div>
    );
  },
);
SearchableListInput.displayName = "SearchableListInput";

// ── 바깥 칸 ──────────────────────────────────────────────────
export interface SearchableListAnchorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** 화면의 Input — field 를 펼친다(`(field) => <Input {...field} … />`) */
  children: (field: SearchableListFieldProps) => React.ReactNode;
}

/** 바깥 칸(anchored) — 화면에 이미 있는 Input 을 감싸 Popover 의 기준으로 삼는다. 칸 상자 폭이 Popover 폭이다 */
const SearchableListAnchor = React.forwardRef<HTMLDivElement, SearchableListAnchorProps>(({ children, className, ...props }, ref) => {
  const ctx = useSearchableList("SearchableListAnchor");
  const field = useSearchableListField();
  return (
    <PopoverAnchor asChild>
      <div ref={mergeRefs(ref, ctx.anchorRef)} data-slot="searchable-list-anchor" className={cn("min-w-0", className)} {...props}>
        {children(field)}
      </div>
    </PopoverAnchor>
  );
});
SearchableListAnchor.displayName = "SearchableListAnchor";

export type SearchableListPopoverProps = Omit<PopoverContentProps, "title" | "description">;

// 표면 — Popover 를 칸 아래 8 · 칸 왼쪽 끝에, 폭은 칸 폭(Popover 의 320 ~ 480 안). 목록은 위아래 8 안에서 스크롤한다
const SearchableListPopover = React.forwardRef<HTMLDivElement, SearchableListPopoverProps>(
  ({ className, children, onOpenAutoFocus, onCloseAutoFocus, onInteractOutside, ...props }, ref) => {
    const ctx = useSearchableList("SearchableListPopover");
    return (
      <PopoverContent
        ref={ref}
        data-slot="searchable-list-popover"
        side="bottom"
        align="start"
        className={cn("w-(--radix-popover-trigger-width)", className)}
        // 열어도 초점은 칸에 그대로 — Popover 의 첫 초점 옮기기를 막는다
        onOpenAutoFocus={(e) => {
          onOpenAutoFocus?.(e);
          e.preventDefault();
        }}
        // 닫아도 초점을 옮기지 않는다 — Esc · 줄 고르기 뒤에도 칸에 남는다
        onCloseAutoFocus={(e) => {
          onCloseAutoFocus?.(e);
          e.preventDefault();
        }}
        // 칸(지우기 포함)을 누르는 것은 바깥이 아니다
        onInteractOutside={(e) => {
          onInteractOutside?.(e);
          if (ctx.anchorRef.current?.contains(e.target as Node)) e.preventDefault();
        }}
        {...props}
      >
        <div data-slot="searchable-list-popover-body" className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-x2">
          {children}
        </div>
      </PopoverContent>
    );
  },
);
SearchableListPopover.displayName = "SearchableListPopover";

// ── 결과 ─────────────────────────────────────────────────────
const SearchableListResults = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, onPointerLeave, ...props }, ref) => {
  const ctx = useSearchableList("SearchableListResults");
  const { placement, highlighted, highlight, listboxRef } = ctx;
  // 바깥 칸은 강조가 비지 않는다 — 열 때 · 칠 때(강조를 지운 뒤) · 짚은 줄이 사라졌을 때 첫 줄을 짚는다
  React.useLayoutEffect(() => {
    if (placement !== "anchored") return;
    const options = optionsOf(listboxRef.current);
    if (options.length === 0 || options.some((o) => o.id === highlighted)) return;
    highlight(options[0].id, "keyboard");
  });
  return (
    <div
      ref={mergeRefs(ref, ctx.listboxRef as React.MutableRefObject<HTMLDivElement | null>)}
      id={ctx.listboxId}
      role="listbox"
      data-slot="searchable-list-results"
      // 화살표로 옮기는 동안은 바탕 전환을 끈다 — 떠나는 줄도 바로 지워진다
      data-highlight-source={ctx.highlightSource}
      className={cn("flex flex-col", className)}
      // 마우스가 목록을 떠나면 마우스로 짚은 강조를 지운다 — 키보드로 짚은 강조는 남는다. 바깥 칸은 지우지 않고 키보드로 짚었던 줄(없으면 첫 줄)로
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        if (e.pointerType !== "mouse" || ctx.highlightSource !== "pointer" || !ctx.highlighted) return;
        if (placement === "anchored") ctx.restore();
        else ctx.highlight(null, "pointer");
      }}
      {...props}
    />
  );
});
SearchableListResults.displayName = "SearchableListResults";

export interface SearchableListGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 분류 이름 — "시중은행" · "증권사"(짧은 명사) */
  label: React.ReactNode;
}

const SearchableListGroup = React.forwardRef<HTMLDivElement, SearchableListGroupProps>(({ label, className, children, ...props }, ref) => {
  const labelId = `${React.useId()}label`;
  // 걸러져 줄이 남지 않은 분류는 머리째 숨긴다
  if (React.Children.toArray(children).length === 0) return null;
  return (
    <div ref={ref} role="group" aria-labelledby={labelId} data-slot="searchable-list-group" className={cn("flex flex-col", className)} {...props}>
      <div id={labelId} role="presentation" data-slot="searchable-list-group-label" className={listHeaderVariants({ variant: "mediumWeak" })}>
        {label}
      </div>
      {children}
    </div>
  );
});
SearchableListGroup.displayName = "SearchableListGroup";

// 줄 — 바탕 층(::before — 강조 · 누름, 줄지 않는다)과 콘텐츠 층(누르면 2px 거리 축소). 바탕은 줄 폭 전체(0 · 모서리 0)에서
// 짚으면 좌우 6 · 모서리 10 으로 들어오며 150ms 에 색과 함께 바뀐다(Menu · List). 화살표로 옮기는 동안은 전환 없이 바로
const OPTION = [
  "group/sl-option relative flex w-full cursor-pointer select-none outline-none",
  "before:pointer-events-none before:absolute before:inset-y-0 before:inset-x-0 before:rounded-none before:bg-transparent before:content-['']",
  "data-[highlighted]:before:inset-x-x1_5 data-[highlighted]:before:rounded-r2_5 data-[highlighted]:before:bg-bg-layer-default-pressed",
  "active:before:inset-x-x1_5 active:before:rounded-r2_5 active:before:bg-bg-layer-default-pressed",
  "before:[transition:background-color_var(--motion-duration-color-transition)_var(--motion-ease-easing),inset_var(--motion-duration-color-transition)_var(--motion-ease-easing),border-radius_var(--motion-duration-color-transition)_var(--motion-ease-easing)]",
  "[[data-highlight-source=keyboard]_&]:before:transition-none",
].join(" ");
// 콘텐츠 — 위아래 12 · 좌우 24, 최소 48(라디오 24 가 있으면 내용이 채우고, 라디오가 없는 줄 — selectionMark false — 도 46 으로 줄지 않는다)
const OPTION_CONTENT = [
  "relative flex min-h-x12 w-full items-center px-global-gutter py-x3",
  "[transition:scale_var(--motion-duration-pressed-scale)_var(--motion-ease-pressed-scale)]",
  "group-active/sl-option:[scale:calc(1-2/var(--press-basis))] motion-reduce:group-active/sl-option:[scale:1]",
].join(" ");

export interface SearchableListItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "prefix"> {
  /** 고르면 onValueChange 로 가는 값 */
  value: string;
  /** 제목 — 16 / 22 */
  title: React.ReactNode;
  /** 설명 — 13 / 18 · fg-neutral-subtle(카드사 · 종류 — 여럿이면 " · ") */
  detail?: React.ReactNode;
  /** 앞 붙이개 — Logo Tile 40(기관) · 카드 그림 56(카드 상품) · Avatar 36 · 42(사람). 이름 옆이라 보조 기술에 숨긴다 */
  prefix?: React.ReactNode;
}

const SearchableListItem = React.forwardRef<HTMLDivElement, SearchableListItemProps>(
  ({ value, title, detail, prefix, className, onClick, onPointerDown, onPointerMove, onMouseDown, ...props }, ref) => {
    const ctx = useSearchableList("SearchableListItem");
    const id = `${React.useId()}option`;
    const { release } = ctx;
    React.useLayoutEffect(() => () => release(id), [release, id]);
    const selected = ctx.value === value;
    const highlighted = ctx.highlighted === id;
    const state = selected ? "checked" : "unchecked";
    return (
      <div
        ref={ref}
        id={id}
        role="option"
        aria-selected={selected}
        data-value={value}
        data-slot="searchable-list-item"
        data-highlighted={highlighted ? ctx.highlightSource : undefined}
        className={cn(OPTION, className)}
        // 줄을 눌러도 초점은 검색칸에 남는다
        onMouseDown={(e) => {
          onMouseDown?.(e);
          e.preventDefault();
        }}
        onPointerDown={(e) => {
          const el = e.currentTarget;
          el.style.setProperty("--press-basis", String(Math.max(el.offsetHeight, el.offsetWidth / 4, 24)));
          onPointerDown?.(e);
        }}
        // 마우스를 움직여 올린 줄만 강조한다 — 화살표로 스크롤해 줄이 마우스 밑으로 지나가도 강조가 튀지 않게
        onPointerMove={(e) => {
          onPointerMove?.(e);
          if (e.pointerType === "mouse" && !highlighted) ctx.highlight(id, "pointer");
        }}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) ctx.select(value);
        }}
        {...props}
      >
        <div data-slot="searchable-list-item-content" className={OPTION_CONTENT}>
          {prefix != null && (
            <span aria-hidden data-slot="searchable-list-item-prefix" className="flex shrink-0 items-center pr-x3">
              {prefix}
            </span>
          )}
          <span className="flex min-w-0 flex-1 flex-col items-start gap-x0_5 pr-x2_5 text-left">
            <span data-slot="searchable-list-item-title" className="text-t5 font-normal text-fg-neutral">
              {title}
            </span>
            {detail != null && (
              <span data-slot="searchable-list-item-detail" className="text-t3 text-fg-neutral-subtle">
                {detail}
              </span>
            )}
          </span>
          {/* 지금 값 — 라디오 모양(보는 표시). 고름은 줄의 aria-selected 가 알린다. 누르면 바로 더하는 목록(selectionMark false)은 두지 않는다 */}
          {ctx.selectionMark && (
            <span aria-hidden data-slot="searchable-list-item-radio" data-state={state} className={cn(radiomarkVariants({ size: "large" }), "pointer-events-none")}>
              <span data-state={state} className={radiomarkDotVariants({ size: "large" })} />
            </span>
          )}
        </div>
      </div>
    );
  },
);
SearchableListItem.displayName = "SearchableListItem";

// ── 0건 · 실패 · 불러오는 동안 ────────────────────────────────
export interface SearchableListEmptyProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** 제목 — 기본 "'{검색어}'에 대한 검색 결과가 없어요" */
  title?: React.ReactNode;
  /** 할 수 있는 일 — "카드사 이름으로도 찾아보세요." */
  description?: React.ReactNode;
}

// 0건 · 실패는 결과 자리 위(검색칸 바로 아래)에 붙인다 — Result Section 의 남는 높이 채우기(grow · 세로 가운데)를 끈다.
// 높이를 고정한 시트 · 팝오버에서도 세로 가운데로 내리지 않는다(폰 키보드에 가리지 않고, 치는 손 바로 위에 뜬다). 위아래 16 · 가로 가운데는 그대로
const STATUS_TOP = "grow-0";

const SearchableListEmpty = React.forwardRef<HTMLDivElement, SearchableListEmptyProps>(({ title, description, className, ...props }, ref) => {
  const ctx = useSearchableList("SearchableListEmpty");
  const query = ctx.query.trim();
  return (
    <ResultSection
      ref={ref}
      kind="empty"
      size="medium"
      icon={<SearchX />}
      data-slot="searchable-list-empty"
      className={cn(STATUS_TOP, className)}
      title={title ?? (query ? `'${query}'에 대한 검색 결과가 없어요` : "검색 결과가 없어요")}
      description={description}
      {...props}
    />
  );
});
SearchableListEmpty.displayName = "SearchableListEmpty";

export interface SearchableListErrorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** 다시 시도 */
  onRetry: () => void;
  /** 다시 시도하는 동안 — 버튼 로딩 */
  retrying?: boolean;
  /** 제목 — 기본 "검색 결과를 불러오지 못했어요" */
  title?: React.ReactNode;
  description?: React.ReactNode;
}

const SearchableListError = React.forwardRef<HTMLDivElement, SearchableListErrorProps>(({ onRetry, retrying, title, description, className, ...props }, ref) => (
  <ResultSection
    ref={ref}
    kind="failure"
    size="medium"
    data-slot="searchable-list-error"
    className={cn(STATUS_TOP, className)}
    title={title ?? "검색 결과를 불러오지 못했어요"}
    description={description}
    primaryAction={{ label: "다시 시도", onClick: () => onRetry(), loading: retrying }}
    {...props}
  />
));
SearchableListError.displayName = "SearchableListError";

export type SearchableListSkeletonPrefix = "logo" | "cardArt" | "avatar" | "none";

export interface SearchableListSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 줄 수 — 기본 5 */
  rows?: number;
  /** 앞 자리 — "logo"(Logo Tile 40 · 모서리 12) · "cardArt"(카드 그림 56 · 그 폭의 모서리) · "avatar"(42 원) · "none"(기본) */
  prefix?: SearchableListSkeletonPrefix;
  /**
   * 받는 중인 시간을 밖에서 센 값(서버 검색 — 요청을 보낸 때부터 센 useWaitPhase). 주면 기다리는 영역으로 감싸 그 시계로 그린다 — 이전 결과를
   * 1초 둔 뒤 붙어도 바로 줄 · 5초 오래 걸림 글. 주지 않으면 줄만 그린다(감싸는 LoadingRegion 이 붙은 때부터 센다)
   */
  phase?: WaitPhase;
}

// 카드 그림 56 — 카드 비율 1.586, 모서리는 그 폭의 Image Frame 모서리
const CARD_ART_RADIUS = imageFrameRadius(56);

// 줄 높이 그대로 — 위아래 12 · 좌우 24, 제목 t5(22) 40% + 설명 t3(18) 60%. 보조 기술에는 숨긴다
const SearchableListSkeleton = React.forwardRef<HTMLDivElement, SearchableListSkeletonProps>(({ rows = 5, prefix = "none", phase, className, ...props }, ref) => {
  const lines = (
    <div ref={ref} aria-hidden="true" data-slot="searchable-list-skeleton" className={cn("flex flex-col", className)} {...props}>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} data-slot="searchable-list-skeleton-row" className="flex w-full items-center px-global-gutter py-x3">
          {prefix !== "none" && (
            <span className="flex shrink-0 items-center pr-x3">
              {prefix === "logo" && <Skeleton radius="12" className="size-[40px]" />}
              {prefix === "cardArt" && <Skeleton radius={CARD_ART_RADIUS} className="aspect-[1.586] w-[56px]" />}
              {prefix === "avatar" && <Skeleton radius="full" className="size-[42px]" />}
            </span>
          )}
          <span className="flex min-w-0 flex-1 flex-col gap-x0_5">
            <Skeleton text="t5" className="w-[40%]" />
            <Skeleton text="t3" className="w-[60%]" />
          </span>
        </div>
      ))}
    </div>
  );
  if (phase === undefined) return lines;
  // 밖에서 센 시계로 — 오래 걸림 글(영역의 바로 아래 p)은 첫 줄 위에 줄과 같은 좌우 24 로(skeleton.md — 첫 스켈레톤 위 왼쪽 맞춤)
  return <LoadingRegion pending phase={phase} fallback={lines} className="[&>p]:px-global-gutter" />;
});
SearchableListSkeleton.displayName = "SearchableListSkeleton";

export {
  SearchableList,
  SearchableListInput,
  SearchableListAnchor,
  SearchableListPopover,
  SearchableListResults,
  SearchableListGroup,
  SearchableListItem,
  SearchableListEmpty,
  SearchableListError,
  SearchableListSkeleton,
};
