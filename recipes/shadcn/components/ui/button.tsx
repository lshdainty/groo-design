import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { ProgressCircle } from "@/components/ui/progress-circle";

/*
 * Groo Button — 수치 원본은 specs/components/button.yaml.
 *
 * Variants(7) — 한 화면의 강조 버튼(Solid)은 하나
 *   brandSolid     브랜드 색 채움 — 서비스 핵심 액션 하나(Desk 거래 추가 · HR 휴가 신청)
 *   neutralSolid   짙은 회색 채움 — 대부분의 CTA(저장 · 확인 · 다음). 기본값
 *   neutralWeak    옅은 회색 채움 — 대부분의 액션, CTA 옆 보조(취소)
 *   criticalSolid  빨강 채움 — 되돌릴 수 없는 작업의 확정(Alert Dialog)
 *   brandOutline   테두리 + 브랜드 글자 — neutralOutline 과 짝
 *   neutralOutline 테두리 + 본문 글자 — 가장 낮은 위계
 *   ghost          배경 없음 — ghostColor 로 글자색(neutral · neutralSubtle · brand · critical)
 *
 * Sizes(4) × layout(withText · iconOnly)
 *   xsmall 32(알약) · small 36 · medium 40(기본) · large 48 — 크기는 이름이 아니라 높이로 고른다.
 *   높이는 최소 높이(min-h)라 글자 크기 설정으로 라벨이 커지면 상자도 따라 커진다. 아이콘 · 아이콘만 있는 버튼의 폭은 px 다.
 *   라벨은 한 줄이 기본이고, 놓인 자리의 폭을 다 써도 들지 않을 때만 낱말 사이에서 줄을 바꿔 다 보인다(가운데 맞춤, 높이는 줄만큼) —
 *   이어진 글 자식은 span[data-slot=button-label] 로 묶인다(wrapLabel). 버튼은 놓인 자리보다 넓어지지 않는다(max-w-full).
 *   한 줄을 지켜야 하는 자리(날짜 기간 · 상단 바)는 className="whitespace-nowrap" 을 준다 — 넘치면 끝이 "…" 이다.
 *
 * States
 *   hover = 누름 색(Tailwind v4 의 hover 는 hover 가능한 기기에서만). 누름은 누름 색 + 세로 2px 거리 축소 —
 *   배율 = (기준 − 2) ÷ 기준, 기준 = max(높이, 폭 ÷ 4, 24). 누르는 순간 크기를 재서 --press-basis 로 넘기고,
 *   크기마다 높이를 기본값으로 둔다. 모션 줄이기면 축소하지 않는다.
 *   disabled 는 전용 색(bg-disabled · fg-disabled) — 흐리게 하지 않는다.
 *   누름은 누른 동작이 끝날 때까지 한 번이다 — onClick 이 Promise 를 돌려주면 이행 · 거부될 때까지 다음 누름(포인터 · Enter · Space)을
 *   버린다(시간 창은 없다). 비동기 동작은 Promise 를 돌려준다(mutateAsync). 돌려주지 않으면 잠그지 않는다.
 *   loading 은 누름 색 위 로딩 원 + 누르기 막기 + aria-busy. 라벨은 글자 · 아이콘 색만 투명하게 해 폭을 그대로 둔다 —
 *   글은 라벨 span, 아이콘은 svg 그대로 버튼의 바로 아래 자식이라 부르는 쪽의 [&>span] · [&>svg] 규칙이 먹는다. asChild 와 함께 쓰지 않는다.
 *   로딩 원은 Progress Circle(progress-circle.tsx) — size · tone inherit 로 이 버튼이 정한 --progress-size(14 · 14 · 16 · 18) ·
 *   --progress-thickness(2) · --progress-track · --progress-range 를 따른다. 장식이다(aria-hidden) — 버튼의 aria-busy 가 알린다.
 *   Brand Outline 의 원은 stroke-brand-solid(Progress Circle brand 톤 — 다크는 밝은 짝, 다크 바탕 위 Desk 6.10:1). 채움 색 bg-brand-solid 는
 *   다크에서도 짙어 투명한 버튼 위에서 1.73:1 이라 쓰지 않는다.
 *
 * 누르는 영역은 보이는 크기와 따로 44×44 까지 넓힌다(::before).
 */
const buttonVariants = cva(
  [
    "relative inline-flex max-w-full items-center justify-center whitespace-normal text-center font-sans font-bold",
    // 누르는 영역 44 — 보이는 상자보다 작으면 ::before 가 넓힌다
    "before:absolute before:left-1/2 before:top-1/2 before:h-full before:min-h-[44px] before:w-full before:min-w-[44px] before:-translate-x-1/2 before:-translate-y-1/2 before:content-['']",
    // 색은 color-transition, 축소는 pressed-scale
    "[transition:background-color_var(--motion-duration-color-transition)_var(--motion-ease-easing),color_var(--motion-duration-color-transition)_var(--motion-ease-easing),scale_var(--motion-duration-pressed-scale)_var(--motion-ease-pressed-scale)]",
    "active:[scale:calc(1-2/var(--press-basis))] motion-reduce:active:[scale:1]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stroke-focus-ring",
    "disabled:cursor-not-allowed disabled:[scale:1] disabled:bg-bg-disabled disabled:text-fg-disabled",
    // 로딩 — 라벨은 투명하게(폭 유지), 누름 축소 없음. 누르기는 onClick 에서 삼킨다. 로딩 원(Progress Circle)도 svg 지만 숨기지 않는다
    "aria-busy:cursor-progress aria-busy:text-transparent aria-busy:[&>svg:not([data-slot=progress-circle])]:invisible aria-busy:active:[scale:1]",
    // 로딩 원의 두께 — 크기와 상관없이 2(button.yaml progressCircle). 크기는 size 마다 --progress-size
    "[--progress-thickness:2px]",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    // 라벨이 여러 줄이면 앞 · 뒤 아이콘은 첫 줄 가운데 — 늘어난 줄만큼 아래를 비워 위로 올린다. 줄 수는 라벨이 알린다(ButtonLabel), 한 줄이면 0
    "[&>svg:not([data-slot=progress-circle])]:mb-[calc((var(--button-lines,1)-1)*1lh)]",
    // 여러 줄 라벨은 가장 긴 줄보다 칸이 넓다 — 남는 폭만큼 아이콘을 글 쪽으로 당겨 원래 간격으로 붙인다. 당길 거리는 라벨이 알린다(ButtonLabel), 한 줄이면 none
    "[&>svg:has(~[data-slot=button-label])]:[translate:var(--button-icon-before,none)]",
    "[&>[data-slot=button-label]~svg:not([data-slot=progress-circle])]:[translate:var(--button-icon-after,none)]",
  ].join(" "),
  {
    variants: {
      variant: {
        brandSolid:
          "bg-bg-brand-solid text-static-white hover:bg-bg-brand-solid-pressed active:bg-bg-brand-solid-pressed aria-busy:bg-bg-brand-solid-pressed [--progress-track:color-mix(in_srgb,var(--color-static-white)_30%,transparent)] [--progress-range:var(--color-static-white)]",
        neutralSolid:
          "bg-bg-neutral-inverted text-fg-neutral-inverted hover:bg-bg-neutral-inverted-pressed active:bg-bg-neutral-inverted-pressed aria-busy:bg-bg-neutral-inverted-pressed [--progress-track:color-mix(in_srgb,var(--color-fg-neutral-inverted)_30%,transparent)] [--progress-range:var(--color-fg-neutral-inverted)]",
        neutralWeak:
          "bg-bg-neutral-weak text-fg-neutral hover:bg-bg-neutral-weak-pressed active:bg-bg-neutral-weak-pressed aria-busy:bg-bg-neutral-weak-pressed [--progress-track:var(--color-gray-500)] [--progress-range:var(--color-fg-neutral)]",
        criticalSolid:
          "bg-bg-critical-solid text-static-white hover:bg-bg-critical-solid-pressed active:bg-bg-critical-solid-pressed aria-busy:bg-bg-critical-solid-pressed [--progress-track:color-mix(in_srgb,var(--color-static-white)_30%,transparent)] [--progress-range:var(--color-static-white)]",
        brandOutline:
          "border border-stroke-neutral-weak bg-transparent text-fg-brand hover:bg-bg-layer-default-pressed active:bg-bg-layer-default-pressed aria-busy:bg-transparent disabled:bg-transparent [--progress-track:var(--color-bg-brand-weak-pressed)] [--progress-range:var(--color-stroke-brand-solid)]",
        neutralOutline:
          "border border-stroke-neutral-weak bg-transparent text-fg-neutral hover:bg-bg-layer-default-pressed active:bg-bg-layer-default-pressed aria-busy:bg-transparent disabled:bg-transparent [--progress-track:var(--color-gray-500)] [--progress-range:var(--color-fg-neutral)]",
        ghost:
          "bg-transparent text-fg-neutral hover:bg-bg-layer-default-pressed active:bg-bg-layer-default-pressed aria-busy:bg-bg-layer-default-pressed disabled:bg-transparent [--progress-track:var(--color-gray-500)] [--progress-range:var(--color-fg-neutral)]",
      },
      size: {
        xsmall: "min-h-[32px] rounded-full [--press-basis:32] [--progress-size:14px]",
        small: "min-h-[36px] rounded-r2 [--press-basis:36] [--progress-size:14px]",
        medium: "min-h-[40px] rounded-r2 [--press-basis:40] [--progress-size:16px]",
        // large 는 48
        large: "min-h-[48px] rounded-r3 [--press-basis:48] [--progress-size:18px]",
      },
      layout: {
        withText: "",
        iconOnly: "",
      },
      // ghost 의 글자색
      ghostColor: {
        neutral: "",
        neutralSubtle: "",
        brand: "",
        critical: "",
      },
      // 가장자리 맞춤(bleed) — 그 방향 가로 여백만 0. 여백은 크기 × 배치 조합 뒤에서 뺀다(아래)
      flush: {
        left: "",
        right: "",
      },
    },
    compoundVariants: [
      // 크기 × 배치 — 여백 · 간격 · 글자 · 아이콘(button.yaml)
      { size: "xsmall", layout: "withText", className: "px-x3_5 py-x1_5 gap-x1 text-t3 [&_svg]:size-[14px]" },
      { size: "small", layout: "withText", className: "px-x3_5 py-x2 gap-x1 text-t4 [&_svg]:size-[14px]" },
      { size: "medium", layout: "withText", className: "px-x4 py-x2_5 gap-x1_5 text-t4 [&_svg]:size-[16px]" },
      { size: "large", layout: "withText", className: "px-x5 py-x3 gap-x2 text-t6 [&_svg]:size-[22px]" },
      { size: "xsmall", layout: "iconOnly", className: "w-[32px] p-x1_5 [&_svg]:size-[14px]" },
      { size: "small", layout: "iconOnly", className: "w-[36px] p-x2 [&_svg]:size-[16px]" },
      { size: "medium", layout: "iconOnly", className: "w-[40px] p-x2_5 [&_svg]:size-[18px]" },
      { size: "large", layout: "iconOnly", className: "w-[48px] p-x3 [&_svg]:size-[22px]" },
      // 가장자리 맞춤 — 크기 × 배치의 px 보다 뒤에 둬야 tailwind-merge 가 pl-0 · pr-0 을 남긴다
      { flush: "left", className: "pl-0" },
      { flush: "right", className: "pr-0" },
      // ghost 글자색
      { variant: "ghost", ghostColor: "neutralSubtle", className: "text-fg-neutral-subtle" },
      { variant: "ghost", ghostColor: "brand", className: "text-fg-brand" },
      { variant: "ghost", ghostColor: "critical", className: "text-fg-critical" },
      // flush ghost 는 텍스트 버튼 — 배경 없이 글자색으로만 반응한다(button.md "groo 에만 있는 것")
      {
        variant: "ghost",
        flush: ["left", "right"],
        className:
          "text-fg-neutral-subtle hover:bg-transparent hover:text-fg-neutral active:bg-transparent active:text-fg-neutral focus-visible:text-fg-neutral",
      },
    ],
    defaultVariants: {
      variant: "neutralSolid",
      size: "medium",
      layout: "withText",
      ghostColor: "neutral",
    },
  },
);

// 짝 버튼(ResponsivePair) — 한 라벨이 반 폭을 넘으면 세로로 쌓고 주 버튼이 위(button.md "긴 라벨").
// 사이 8 · 버튼마다 반 폭 바탕. 버튼은 글 폭보다 줄지 않되(flex 의 자동 최소 = 라벨 한 줄 폭 — BUTTON_LABEL 의 w-max) 짝의 폭은
// 넘지 않는다(max-w-full — 자동 최소도 이 값에서 멈춘다). 라벨이 반 폭을 넘으면 줄이 넘어가고 wrap-reverse 라 뒤(주) 버튼이 위로 가며,
// 쌓은 뒤에도 짝 폭보다 길 때만 라벨이 줄을 바꾼다 — 나란한 채로 두 줄이 되지 않는다
// 글자만큼 버튼(data-fit="content" — 시트 바닥의 [삭제])은 반 폭 바탕을 받지 않고 글 폭이며, 남은 폭은 주 버튼이 채운다(bottom-sheet.md "머리 · 본문 · 바닥")
const RESPONSIVE_PAIR =
  "flex flex-wrap-reverse gap-x2 [&>*]:max-w-full [&>*]:grow [&>*]:basis-[calc(50%-var(--spacing-x2)/2)] [&>[data-fit=content]]:grow-0 [&>[data-fit=content]]:basis-auto";

// 라벨 — 폭은 한 줄 폭(w-max)이고 버튼이 그보다 좁을 때만 줄어(min-w-0) 낱말 사이에서 줄을 바꾼다(button.md "긴 라벨"). w-max 라 버튼이
// 밖에 알리는 최소 폭이 가장 긴 낱말이 아니라 한 줄 폭이다 — 짝의 쌓기 판정과, 줄 안에서 옆 글보다 버튼이 먼저 줄지 않는 것이 여기에 기댄다.
// 버튼보다 긴 낱말은 칸 끝에서 끊는다. overflow-hidden · text-ellipsis 는 부르는 쪽이 whitespace-nowrap 을 줬을 때만 일한다
const BUTTON_LABEL = "w-max min-w-0 overflow-hidden text-ellipsis break-keep [overflow-wrap:break-word]";

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick">,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  /** 누름 색 위 로딩 원 + 누르기 막기 + aria-busy. asChild 와 함께 쓰지 않는다(Slot 은 자식 하나). */
  loading?: boolean;
  /** 누름. Promise 를 돌려주면 그것이 끝날 때(이행 · 거부)까지 다음 누름을 버린다 — 비동기 동작은 Promise 를 돌려준다(mutateAsync). */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => unknown;
}

// 버리는 누르기(로딩 중 · 누른 동작이 끝나기 전) — 제출도, 부모로 올라가는 것도 막는다
function swallow(e: React.MouseEvent<HTMLButtonElement>) {
  e.preventDefault();
  e.stopPropagation();
}

const isThenable = (v: unknown): v is PromiseLike<unknown> => typeof (v as PromiseLike<unknown> | null)?.then === "function";

// 누르는 순간 기준 길이 max(높이, 폭 ÷ 4, 24) 를 --press-basis 로 — 폭이 넓은 버튼(w-full)도 세로 2px 만 준다.
function setPressBasis(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const basis = Math.max(el.offsetHeight, el.offsetWidth / 4, 24);
  el.style.setProperty("--press-basis", String(basis));
}

const LABEL_VARS = ["--button-lines", "--button-icon-before", "--button-icon-after"];

/**
 * 라벨 span. 아이콘과 함께면 두 가지를 재서 버튼에 알린다 — CSS 로는 형제의 높이도, 줄이 바뀐 글의 가장 긴 줄 폭도 읽을 수 없다.
 *   --button-lines                       줄 수 — 아이콘이 첫 줄 가운데에 선다
 *   --button-icon-before · -after        글 양옆에 남는 폭 — 앞 · 뒤 아이콘을 그만큼 글 쪽으로 옮긴다(translate). 양옆이 같아 묶음은 가운데에 선다
 * 라벨 칸의 폭은 건드리지 않는다 — 폭을 줄이면 줄이 더 꺾이거나, 넓어져도 한 줄로 돌아오지 않거나, 짝의 쌓기 판정(한 줄 폭)이 바뀐다.
 * 옮기기는 배치를 바꾸지 않아 잰 값이 다시 재기를 부르지 않는다. 줄바꿈 · 쌓기 판정은 CSS 가 한다.
 */
function ButtonLabel({ withIcon, children }: { withIcon: boolean; children: React.ReactNode }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    const root = el?.parentElement;
    if (!withIcon || !el || !root || typeof ResizeObserver === "undefined") return;
    const clear = () => LABEL_VARS.forEach((name) => root.style.removeProperty(name));
    let live = true;
    let fontAwaited = false;
    const measure = () => {
      if (!live) return;
      const { lineHeight, fontWeight, fontSize, fontFamily } = getComputedStyle(el);
      const lines = Math.round(el.offsetHeight / parseFloat(lineHeight));
      if (!(lines > 1)) return clear();
      const box = el.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(el);
      const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0);
      // 누름 축소 · 창 열림의 배율이 걸린 채 재도 배율 없는 px 로
      const scale = box.width / el.offsetWidth || 1;
      const before = Math.max(0, (Math.min(...rects.map((r) => r.left)) - box.left) / scale);
      const after = Math.max(0, (box.right - Math.max(...rects.map((r) => r.right))) / scale);
      root.style.setProperty("--button-lines", String(lines));
      root.style.setProperty("--button-icon-before", `${before}px`);
      root.style.setProperty("--button-icon-after", `${-after}px`);
      // 글꼴이 늦게 오면 라벨 칸의 크기는 그대로인 채 줄 폭만 바뀔 수 있어 한 번 더 잰다. WebKit 은 loadingdone 을 알리지 않아
      // 이 글의 글꼴을 직접 기다린다
      if (!fontAwaited && document.fonts?.status === "loading") {
        fontAwaited = true;
        document.fonts.load(`${fontWeight} ${fontSize} ${fontFamily}`, el.textContent ?? "").then(measure, () => {});
      }
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      live = false;
      observer.disconnect();
      clear();
    };
    // children — 글이 바뀌어도 칸의 크기가 같으면 ResizeObserver 가 부르지 않는다
  }, [withIcon, children]);
  return (
    <span ref={ref} data-slot="button-label" className={BUTTON_LABEL}>
      {children}
    </span>
  );
}

/**
 * 라벨 감싸기 — 이어진 글(문자열 · 숫자)을 한 덩어리 span 으로 묶는다. 아이콘 · 요소는 그대로 둔다(아이콘은 px).
 * 글을 나눠 쓴 자식({"총 "}{n}{"개"})도 한 span 이라 한 글로 줄을 바꾼다.
 */
function wrapLabel(children: React.ReactNode): React.ReactNode {
  const out: React.ReactNode[] = [];
  // toArray — 요소에 열쇠를 달고 빈 값(null · 참거짓)을 걷는다
  const list = React.Children.toArray(children);
  const withIcon = list.some((c) => React.isValidElement(c));
  let text: (string | number)[] = [];
  const flush = () => {
    if (text.length === 0) return;
    out.push(
      <ButtonLabel key={`label-${out.length}`} withIcon={withIcon}>
        {text.join("")}
      </ButtonLabel>,
    );
    text = [];
  };
  for (const c of list) {
    if (typeof c === "string" || typeof c === "number") text.push(c);
    else {
      flush();
      out.push(c);
    }
  }
  flush();
  return out;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, layout, ghostColor, flush, asChild = false, loading = false, disabled, children, onPointerDown, onClick, ...props },
    ref,
  ) => {
    const classes = cn(buttonVariants({ variant, size, layout, ghostColor, flush, className }));
    const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
      setPressBasis(e);
      onPointerDown?.(e);
    };
    // 누른 동작이 끝날 때까지 한 번 — onClick 이 돌려준 Promise 가 끝나기 전의 누름은 버린다. finally 는 거부를 그대로 넘긴다
    // (부르는 쪽이 잡지 않은 오류는 전처럼 한 번 알려진다)
    const inFlight = React.useRef(false);
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (inFlight.current) return swallow(e);
      const result = onClick?.(e);
      if (!isThenable(result)) return;
      inFlight.current = true;
      void Promise.resolve(result).finally(() => {
        inFlight.current = false;
      });
    };
    if (asChild) {
      // 바꿔 넣는 요소(<a>)의 글도 같은 라벨 span 으로 묶는다 — 자식이 없거나 함수면 그대로 둔다
      const child = React.isValidElement<{ children?: React.ReactNode }>(children) ? children : null;
      const inner = child?.props.children;
      return (
        <Slot ref={ref} className={classes} onPointerDown={handlePointerDown} onClick={handleClick} {...props}>
          {child && inner != null && typeof inner !== "function" ? React.cloneElement(child, undefined, wrapLabel(inner)) : children}
        </Slot>
      );
    }
    return (
      <button
        ref={ref}
        className={classes}
        disabled={disabled}
        aria-busy={loading || undefined}
        onPointerDown={handlePointerDown}
        // 로딩 중엔 포인터뿐 아니라 키보드(Enter · Space) 누르기도 삼킨다 — 두 번 제출 방지(submit 도 막는다)
        onClick={loading ? swallow : handleClick}
        {...props}
      >
        {wrapLabel(children)}
        {loading && (
          <ProgressCircle
            size="inherit"
            tone="inherit"
            aria-hidden
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          />
        )}
      </button>
    );
  },
);
Button.displayName = "Button";

// ── 짝 버튼 ──────────────────────────────────────────────────
function mergeRefs<T>(...refs: (React.Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<T | null>).current = node;
    }
  };
}

/** Fragment 를 펼친 자식들 — null · false 는 빠지고 key 는 처음 자리로 정해져, 차례를 바꿔도 같은 자식이다 */
function flatten(children: React.ReactNode): React.ReactNode[] {
  return React.Children.toArray(
    React.Children.map(children, (child) =>
      React.isValidElement<{ children?: React.ReactNode }>(child) &&
      child.type === React.Fragment
        ? flatten(child.props.children)
        : child,
    ),
  );
}

/** 보이는 줄 — 위에서 아래로, 한 줄 안은 왼쪽에서 오른쪽으로. 값은 els 의 번호다 */
function visibleLines(els: HTMLElement[]): number[][] {
  const boxes = els
    .map((el, i) => ({ i, rect: el.getBoundingClientRect() }))
    .sort((a, b) => a.rect.top - b.rect.top);
  const lines: (typeof boxes)[] = [];
  let bottom = 0;
  for (const box of boxes) {
    const last = lines[lines.length - 1];
    if (last && (box.rect.height === 0 || box.rect.top < bottom)) {
      last.push(box);
      bottom = Math.max(bottom, box.rect.bottom);
    } else {
      lines.push([box]);
      bottom = box.rect.bottom;
    }
  }
  return lines.map((line) =>
    line.sort((a, b) => a.rect.left - b.rect.left).map((box) => box.i),
  );
}

const sameOrder = (a: number[] | null, b: number[] | null) =>
  a === b ||
  (a !== null &&
    b !== null &&
    a.length === b.length &&
    a.every((v, i) => v === b[i]));

/**
 * 줄바꿈 거꾸로(flex-wrap-reverse)로 쌓이는 바닥의 Tab · 낭독 차례를 보이는 차례(위 → 아래, 왼쪽 → 오른쪽)에 맞춘다.
 * CSS 만으로 쌓으면 DOM 은 [취소] [확정] 그대로라 초점이 아래에서 위로 간다.
 *
 * - 쌓였는지는 그려진 자리를 재서 안다 — 그릴 때마다, 그리고 바닥의 크기가 바뀔 때마다(글자 크기 · 폭).
 * - 바꾸는 것은 DOM 차례뿐이다. 바꾼 동안에는 버튼마다 CSS `order` 로 처음 차례를 적어 두므로 쌓는 판정과 놓이는 자리는 CSS 가
 *   하던 그대로고, 다시 재기 전에도 화면은 움직이지 않는다.
 * - key 를 지킨 채 자리만 바꿔 버튼이 새로 만들어지지 않는다 — 로딩 · 막힘이 남고, 옮기는 동안 놓친 초점은 React 가 같은 버튼에
 *   되돌린다.
 */
function useVisualOrder(children: React.ReactNode) {
  const ref = React.useRef<HTMLDivElement>(null);
  const items = flatten(children);
  const count = items.length;
  // 바꾼 차례(처음 자리 번호의 줄) — 처음 차례 그대로면 null
  const [order, setOrder] = React.useState<number[] | null>(null);
  const applied = order?.length === count ? order : null;

  const sync = () => {
    const box = ref.current;
    if (!box) return;
    const els = [...box.children] as HTMLElement[];
    const natural = items.map((_, i) => i);
    // 아무것도 그리지 않는 자식(시트의 [취소])이 있으면 요소와 자식이 하나씩 맞지 않는다 — 그때는 통째로 뒤집기만 한다
    const matched = els.length === count;
    const ranks = !applied
      ? els.map((_, i) => i)
      : matched
        ? applied
        : els.map((_, i) => els.length - 1 - i);
    els.forEach((el, i) => {
      el.style.order = applied ? String(ranks[i] ?? i) : "";
    });

    const lines = visibleLines(els);
    let next: number[] = natural;
    if (lines.length > 1) {
      if (matched) next = lines.flat().map((i) => ranks[i] ?? i);
      else if (lines.every((line) => line.length === 1))
        next = [...natural].reverse();
    }
    const value = sameOrder(next, natural) ? null : next;
    setOrder((prev) => (sameOrder(prev, value) ? prev : value));
  };

  const syncRef = React.useRef(sync);
  React.useLayoutEffect(() => {
    syncRef.current = sync;
    sync();
  });
  // 쌓이고 풀리면 바닥의 높이가 바뀐다 — 버튼을 따로 보지 않아도 된다
  React.useEffect(() => {
    const box = ref.current;
    if (!box || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => syncRef.current());
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return { ref, children: applied ? applied.map((i) => items[i]) : items };
}

/**
 * ResponsivePair — 짝 버튼(보조 · 주 순서로 둔다). 어느 한 라벨이 짝 폭의 절반을 넘으면 둘 다 세로로 쌓고
 * 주 버튼이 위로 가며, 쌓은 뒤에도 들지 않는 라벨만 줄을 바꾼다(button.md "긴 라벨"). 판정은 CSS 가 한다 — 줄바꿈 거꾸로(flex-wrap-reverse) +
 * 버튼마다 반 폭 바탕(basis) + 글 폭보다 줄지 않음(flex 의 자동 최소). 시트 · 확인창 바닥도 이 부품을 쓴다.
 * 쌓이면 Tab · 낭독 차례도 보이는 차례(주 → 보조)를 따른다(useVisualOrder).
 */
const ResponsivePair = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => {
    const visual = useVisualOrder(children);
    return (
      <div ref={mergeRefs(ref, visual.ref)} data-slot="responsive-pair" className={cn(RESPONSIVE_PAIR, className)} {...props}>
        {visual.children}
      </div>
    );
  },
);
ResponsivePair.displayName = "ResponsivePair";

export { Button, buttonVariants, ResponsivePair, RESPONSIVE_PAIR, useVisualOrder };
