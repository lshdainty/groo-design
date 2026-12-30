import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "@/lib/utils";

/*
 * Groo Scroll Auto Hide — 수치 원본은 specs/components/scroll-auto-hide.yaml.
 * 원본(Apache-2.0): github.com/daangn/seed-design docs/registry/react/breeze/scroll-auto-hide/scroll-auto-hide.tsx.
 * 원본과 바뀐 것 — 스냅 200ms · cubic-bezier(0, 0, 0.15, 1) 을
 * groo 토큰 motion-duration-d4 · motion-ease-enter 로(값이 같다), CSS 모듈(position: sticky · top: 0)을 Tailwind 로,
 * @radix-ui/react-compose-refs 를 이 파일의 mergeRefs 로.
 *
 *   ScrollAutoHide   숨는 영역 — scrollContainerRef(스크롤 상자의 ref — 필수) · asChild(자식 하나를 루트로), 나머지는 div 속성.
 *                    바탕 · z-index 는 className 으로 쓰는 쪽이 정한다(원장 머리는 bg-bg-layer-default · z-[2] — 스크롤 상자 안의 겹침 값,
 *                    층 토큰이 아니다). 스크롤 상자 맨 위에 둔다(sticky · top 0 은 부품이 건다)
 *                    keepRef(groo 확장) — 영역 안에서 숨지 않고 남는 아래 부분(원장 머리의 주 달력). 위에 고정 줄이 따로 있으면 style.top 으로
 *                    그 높이를 준다 — 남는 부분이 그 줄 바로 아래에 선다
 *
 * 스크롤 상자 맨 위에 붙은 영역이 아래로 스크롤하면 그 거리만큼 위로 숨고, 위로 스크롤하면 같은 거리만큼 드러난다(1:1). 맨 위 근처에서는
 * 스크롤한 거리보다 더 숨지 않는다. 스크롤이 끝나면(scrollend — 없는 브라우저는 마지막 스크롤 120ms 뒤) 영역 높이의 50% 를 기준으로
 * 다 숨거나 다 드러난다 — 200ms motion-ease-enter. 키보드로 스크롤한 뒤에는 움직임 없이 바로 스냅한다.
 * 머리 전체(sticky top + 남는 부분을 포함한 영역 전체)가 스크롤 상자보다 길거나 같으면 스냅하지 않고 손을 뗀 자리에 둔다.
 * 높이(레이아웃)를 바꾸지 않고 translate3d 로만 옮긴다 — 목록이 접히는 만큼 당겨지지 않는다. 루트의 transform 은 이 일에 쓰므로 다른
 * transform 은 자식에 건다. ScrollTimeline 이 있는 브라우저는 스크롤과 이동을 브라우저가 잇고, 없으면 scroll 이벤트로 같은 일을 한다.
 * 모션 줄이기면 자동 숨김을 끈다(늘 보인다). 숨은 영역 안으로 키보드 초점이 오면 바로 다 드러낸다 — 보이지 않는 단추에 초점이 머물지 않는다.
 * 숨겨도 aria-hidden · inert 를 걸지 않는다(초점이 오면 드러나므로). 상단 바 · Line Tabs · 시트 머리는 숨기지 않는다.
 *
 * groo 확장(스펙 "남는 부분 · 위에 붙은 줄") 두 가지. 둘 다 쓰지 않으면 원본 동작 그대로다.
 * - keepRef: 영역 안의 이 요소부터 아래는 숨지 않는다. 숨는 거리는 영역 맨 위에서 이 요소 윗변까지다(원장 머리 — 총액 · 요약은 숨고
 *   주 달력은 남는다). 남는 부분 안으로 오는 초점은 영역을 드러내지 않는다 — 드러내면 누르는 사이 남는 부분이 내려가 누름이 빗나간다.
 * - sticky top 이 0 이 아니면(위에 고정 줄이 따로 있다) 그 값만큼 일찍 붙으므로, 스크롤한 거리는 붙는 순간부터 센다.
 */

const SNAP_THRESHOLD_RATIO = 0.5;
const SCROLL_SETTLE_DELAY_MS = 120;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
// 스냅 — 200ms(motion-duration-d4) · cubic-bezier(0, 0, 0.15, 1)(motion-ease-enter)
const SNAP_TRANSITION = "transform var(--motion-duration-d4) var(--motion-ease-enter)";

type ScrollTimelineConstructor = new (options: { source: Element; axis: "block" }) => AnimationTimeline;

type ScrollAutoHideOwnProps = {
  /** 스크롤을 감지할 상자의 ref — 숨는 영역은 이 상자 안 맨 위에 둔다 */
  scrollContainerRef: React.RefObject<HTMLElement | null>;
  /** groo 확장 — 영역 안의 이 요소부터 아래는 숨지 않는다(숨는 거리 = 영역 맨 위 ~ 이 요소 윗변). 없으면 영역 전체가 숨는다 */
  keepRef?: React.RefObject<HTMLElement | null>;
};

type ScrollAutoHideAsChildProps = ScrollAutoHideOwnProps &
  Omit<React.HTMLAttributes<HTMLElement>, "children"> & {
    asChild: true;
    children: React.ReactElement;
  };

type ScrollAutoHideDefaultProps = ScrollAutoHideOwnProps &
  React.HTMLAttributes<HTMLDivElement> & {
    asChild?: false;
  };

export type ScrollAutoHideProps = ScrollAutoHideAsChildProps | ScrollAutoHideDefaultProps;

const SCROLL_KEYS = new Set(["ArrowDown", "ArrowUp", "End", "Home", "PageDown", "PageUp", " "]);

function mergeRefs<T>(...refs: (React.Ref<T> | undefined)[]) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<T | null>).current = node;
    }
  };
}

function parseTranslateY(value: string) {
  if (!value || value === "none") return 0;

  const values = value.slice(value.indexOf("(") + 1, -1).split(/[ ,]+/);
  const yIndex = value.startsWith("matrix3d(") ? 13 : value.startsWith("matrix(") ? 5 : 1;
  const y = Number.parseFloat(values[yIndex] ?? "0");
  return Number.isFinite(y) ? y : 0;
}

function hasTransitionDuration(value: string) {
  return value.split(",").some((duration) => Number.parseFloat(duration) > 0);
}

const ScrollAutoHide = React.forwardRef<HTMLElement, ScrollAutoHideProps>(function ScrollAutoHide({ asChild, scrollContainerRef, keepRef, className, ...props }, forwardedRef) {
  const rootRef = React.useRef<HTMLElement>(null);
  const composedRefs = React.useMemo(() => mergeRefs<HTMLElement>(forwardedRef, rootRef), [forwardedRef]);

  React.useEffect(() => {
    const root = rootRef.current;
    const scrollContainer = scrollContainerRef.current;
    if (!root || !scrollContainer) return;

    const initialTransform = root.style.transform;
    const initialTransition = root.style.transition;
    const initialWillChange = root.style.willChange;
    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    const supportsScrollEnd = typeof scrollContainer.onscrollend !== "undefined";
    const ScrollTimeline = Reflect.get(window, "ScrollTimeline") as unknown;
    let scrollTimeline: AnimationTimeline | undefined;

    if (typeof ScrollTimeline === "function") {
      try {
        scrollTimeline = new (ScrollTimeline as ScrollTimelineConstructor)({
          source: scrollContainer,
          axis: "block",
        });
      } catch {
        scrollTimeline = undefined;
      }
    }

    const getScrollTop = () => {
      const maxScrollTop = Math.max(0, scrollContainer.scrollHeight - scrollContainer.clientHeight);
      return Math.min(maxScrollTop, Math.max(0, scrollContainer.scrollTop));
    };

    let height = 0;
    // 머리 전체 — 위에 붙은 줄(sticky top) + 영역 전체(keepRef 포함)
    let headHeight = 0;
    let naturalOffset = 0;
    let translateY = 0;
    let previousScrollTop = getScrollTop();
    let isSettling = false;
    let isTouching = false;
    let trackingAnimation: Animation | undefined;
    let trackingDirection = 0;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    let settleTransition = initialTransition;
    let skipNextSettleAnimation = false;

    const clamp = (value: number, min: number) => Math.min(0, Math.max(min, value));

    // 스크롤한 거리보다 더 숨지 않는다 — 맨 위 근처에서는 스크롤한 만큼만
    const computeMinTranslate = (scrollTop: number) => {
      if (height === 0 || scrollTop <= naturalOffset) return 0;
      if (scrollTop >= naturalOffset + height) return -height;
      return -(scrollTop - naturalOffset);
    };

    const applyTranslate = (value: number) => {
      translateY = value;
      root.style.transform = `translate3d(0px, ${value}px, 0px)`;
    };

    const stopTracking = () => {
      trackingAnimation?.cancel();
      trackingAnimation = undefined;
      trackingDirection = 0;
    };

    const syncTracking = () => {
      if (!trackingAnimation) return;

      const renderedTranslateY = parseTranslateY(getComputedStyle(root).transform);
      stopTracking();
      applyTranslate(clamp(renderedTranslateY, computeMinTranslate(getScrollTop())));
    };

    // ScrollTimeline — 스크롤 방향마다 이동 구간을 브라우저에 맡긴다
    const startTracking = (direction: number, scrollTop: number) => {
      if (!scrollTimeline || direction === 0 || direction === trackingDirection) return;

      stopTracking();

      const maxScrollTop = Math.max(0, scrollContainer.scrollHeight - scrollContainer.clientHeight);
      if (maxScrollTop === 0) return;

      let rangeStart: number;
      let rangeEnd: number;
      let rangeStartTranslate: number;
      let rangeEndTranslate: number;

      if (direction > 0) {
        rangeStart = translateY === 0 ? Math.max(scrollTop, naturalOffset) : scrollTop;
        rangeEnd = Math.min(maxScrollTop, rangeStart + translateY + height);
        rangeStartTranslate = translateY;
        rangeEndTranslate = translateY - (rangeEnd - rangeStart);
      } else {
        rangeEnd = scrollTop;
        rangeStart = Math.max(0, rangeEnd + translateY);
        rangeStartTranslate = Math.min(0, translateY + rangeEnd - rangeStart);
        rangeEndTranslate = translateY;
      }

      if (rangeStart === rangeEnd) {
        applyTranslate(translateY);
        return;
      }

      const startOffset = rangeStart / maxScrollTop;
      const endOffset = rangeEnd / maxScrollTop;
      const startTransform = `translate3d(0px, ${rangeStartTranslate}px, 0px)`;
      const endTransform = `translate3d(0px, ${rangeEndTranslate}px, 0px)`;

      applyTranslate(translateY);
      try {
        trackingAnimation = root.animate(
          [
            { transform: startTransform, offset: 0 },
            { transform: startTransform, offset: startOffset },
            { transform: endTransform, offset: endOffset },
            { transform: endTransform, offset: 1 },
          ],
          { fill: "both", timeline: scrollTimeline },
        );
      } catch {
        scrollTimeline = undefined;
        applyTranslate(translateY);
        return;
      }
      trackingDirection = direction;
    };

    const clearSettleTimer = () => {
      if (settleTimer === undefined) return;
      clearTimeout(settleTimer);
      settleTimer = undefined;
    };

    const finishSettling = () => {
      if (isSettling) {
        isSettling = false;
        root.style.transition = settleTransition;
      }
      root.style.willChange = initialWillChange;
    };

    const cancelSettling = () => {
      if (!isSettling) return;
      const renderedTranslateY = parseTranslateY(getComputedStyle(root).transform);
      finishSettling();
      applyTranslate(clamp(renderedTranslateY, computeMinTranslate(getScrollTop())));
    };

    // 스크롤이 끝남 — 50% 를 기준으로 다 숨거나 다 드러난다
    const settle = () => {
      clearSettleTimer();
      syncTracking();
      if (height === 0) return;

      if (mediaQuery.matches) {
        finishSettling();
        root.style.transition = initialTransition;
        applyTranslate(0);
        skipNextSettleAnimation = false;
        return;
      }

      // 머리 전체가 상자 안에 들어가지 않으면 스냅하지 않는다 — 다 드러내도 아래쪽이 상자 밖이라, 되돌리면 거기에 멈출 수 없다
      if (headHeight >= scrollContainer.clientHeight) {
        finishSettling();
        skipNextSettleAnimation = false;
        return;
      }

      const visibleRatio = 1 + translateY / height;
      const minTranslate = computeMinTranslate(getScrollTop());
      const target = visibleRatio >= SNAP_THRESHOLD_RATIO ? 0 : clamp(-height, minTranslate);

      if (target === translateY) {
        finishSettling();
        skipNextSettleAnimation = false;
        return;
      }

      // 키보드로 스크롤한 뒤에는 움직임 없이 바로
      if (skipNextSettleAnimation) {
        finishSettling();
        root.style.transition = initialTransition;
        applyTranslate(target);
        skipNextSettleAnimation = false;
        return;
      }

      if (!isSettling) settleTransition = root.style.transition;
      const computedStyle = getComputedStyle(root);
      const computedTransition = computedStyle.transition;

      isSettling = true;
      root.style.willChange = "transform";
      root.style.transition = hasTransitionDuration(computedStyle.transitionDuration) ? `${computedTransition}, ${SNAP_TRANSITION}` : SNAP_TRANSITION;
      applyTranslate(target);
    };

    const scheduleSettle = () => {
      if (supportsScrollEnd || isTouching) return;
      clearSettleTimer();
      settleTimer = setTimeout(settle, SCROLL_SETTLE_DELAY_MS);
    };

    // 영역의 높이 · 스크롤 상자 안 제자리를 잰다 — sticky · transform 을 잠시 걷고
    const measure = () => {
      syncTracking();
      cancelSettling();

      const previousPosition = root.style.position;
      const previousTransition = root.style.transition;
      const previousTransform = root.style.transform;
      const visibleRatio = height === 0 ? 1 : 1 + translateY / height;

      root.style.position = "relative";
      root.style.transition = "none";
      root.style.transform = "none";

      const rootRect = root.getBoundingClientRect();
      const scrollRect = scrollContainer.getBoundingClientRect();
      const scrollTop = getScrollTop();
      // sticky top — relative 로 잴 때 그만큼 밀려 있고, 그만큼 일찍 붙는다(auto · 0 이면 원본 그대로)
      const stickyTop = Number.parseFloat(getComputedStyle(root).top) || 0;
      const keep = keepRef?.current;
      height = keep && root.contains(keep) ? Math.max(0, keep.getBoundingClientRect().top - rootRect.top) : rootRect.height;
      headHeight = stickyTop + rootRect.height;
      naturalOffset = scrollTop + rootRect.top - stickyTop - scrollRect.top - scrollContainer.clientTop - stickyTop;

      root.style.position = previousPosition;
      root.style.transition = previousTransition;
      root.style.transform = previousTransform;

      const nextTranslate = height === 0 ? 0 : -(1 - visibleRatio) * height;
      applyTranslate(clamp(nextTranslate, computeMinTranslate(scrollTop)));
    };

    // 스크롤하는 동안 — 거리를 1:1 로 따라간다
    const handleScroll = () => {
      clearSettleTimer();
      cancelSettling();

      const scrollTop = getScrollTop();
      const scrollDelta = scrollTop - previousScrollTop;
      previousScrollTop = scrollTop;

      if (mediaQuery.matches) {
        stopTracking();
        finishSettling();
        applyTranslate(0);
        return;
      }

      root.style.willChange = "transform";
      translateY = clamp(translateY - scrollDelta, computeMinTranslate(scrollTop));

      if (scrollTimeline && !skipNextSettleAnimation) {
        startTracking(Math.sign(scrollDelta), scrollTop);
      } else {
        stopTracking();
        applyTranslate(translateY);
      }
      scheduleSettle();
    };

    const handleInteractionStart = () => {
      clearSettleTimer();
      cancelSettling();
      syncTracking();
      skipNextSettleAnimation = false;
    };

    const handleTouchStart = () => {
      isTouching = true;
      handleInteractionStart();
    };

    const handleTouchEnd = () => {
      isTouching = false;
      if (!supportsScrollEnd) scheduleSettle();
    };

    // 숨은 영역 안으로 초점이 오면 바로 다 드러낸다. 남는 부분(keepRef)은 늘 보이므로 그 안의 초점은 드러낼 일이 아니다
    const handleFocusIn = (event: FocusEvent) => {
      if (event.target instanceof Node && keepRef?.current?.contains(event.target)) return;
      clearSettleTimer();
      cancelSettling();
      stopTracking();
      previousScrollTop = getScrollTop();
      root.style.transition = initialTransition;
      root.style.willChange = initialWillChange;
      applyTranslate(0);
    };

    // 키보드 스크롤 — 끝나면 움직임 없이 바로 스냅한다(칸 안의 글자 입력은 빼고)
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!SCROLL_KEYS.has(event.key)) return;
      if (!(event.target instanceof Node) || !scrollContainer.contains(event.target)) return;
      if (event.target instanceof HTMLElement && (event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName))) {
        return;
      }
      skipNextSettleAnimation = true;
      cancelSettling();
      syncTracking();
    };

    const handleTransitionComplete = (event: TransitionEvent) => {
      if (event.target !== root || event.propertyName !== "transform") return;
      finishSettling();
    };

    // 모션 줄이기를 켜고 끄면 — 켜면 늘 보이고, 끄면 다시 잰다
    const handleReducedMotionChange = () => {
      clearSettleTimer();
      cancelSettling();
      stopTracking();
      finishSettling();
      root.style.transition = initialTransition;
      applyTranslate(0);
      previousScrollTop = getScrollTop();
      skipNextSettleAnimation = false;

      if (!mediaQuery.matches) measure();
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(root);
    resizeObserver.observe(scrollContainer);
    if (keepRef?.current) resizeObserver.observe(keepRef.current);

    scrollContainer.addEventListener("scroll", handleScroll, { passive: true });
    scrollContainer.addEventListener("scrollend", settle);
    scrollContainer.addEventListener("touchstart", handleTouchStart, { passive: true });
    scrollContainer.addEventListener("touchend", handleTouchEnd, { passive: true });
    scrollContainer.addEventListener("touchcancel", handleTouchEnd, { passive: true });
    scrollContainer.addEventListener("wheel", handleInteractionStart, { passive: true });
    root.addEventListener("focusin", handleFocusIn);
    root.addEventListener("transitionend", handleTransitionComplete);
    root.ownerDocument.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleReducedMotionChange);

    return () => {
      clearSettleTimer();
      stopTracking();
      resizeObserver.disconnect();
      scrollContainer.removeEventListener("scroll", handleScroll);
      scrollContainer.removeEventListener("scrollend", settle);
      scrollContainer.removeEventListener("touchstart", handleTouchStart);
      scrollContainer.removeEventListener("touchend", handleTouchEnd);
      scrollContainer.removeEventListener("touchcancel", handleTouchEnd);
      scrollContainer.removeEventListener("wheel", handleInteractionStart);
      root.removeEventListener("focusin", handleFocusIn);
      root.removeEventListener("transitionend", handleTransitionComplete);
      root.ownerDocument.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleReducedMotionChange);
      root.style.transform = initialTransform;
      root.style.transition = initialTransition;
      root.style.willChange = initialWillChange;
    };
  }, [scrollContainerRef, keepRef]);

  const Component = asChild ? Slot : "div";

  // asChild 면 자식의 data-slot 을 덮지 않는다 — 자리 표시는 data-scroll-auto-hide 로
  return (
    <Component
      {...props}
      {...(asChild ? {} : { "data-slot": "scroll-auto-hide" })}
      data-scroll-auto-hide=""
      ref={composedRefs}
      className={cn("sticky top-0", className)}
    />
  );
});

ScrollAutoHide.displayName = "ScrollAutoHide";

export { ScrollAutoHide };
