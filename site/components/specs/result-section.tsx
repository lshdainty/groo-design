// Result Section 페이지의 그림 — specs/components/result-section.md 의 `[그림: …](../../site/components/specs/result-section.tsx#<id>)` 자리.
// 결과는 result-section.yaml 을 푼 값(resultSectionLook)으로, 버튼은 button.yaml(neutralWeak medium · ghost small · 바닥 버튼 large)로 그린다.
// large 는 화면 전체(폰 화면의 본문 영역), medium 은 카드 · 섹션 · 시트 안이다. 결과는 놓인 자리의 가로 · 세로 가운데에 선다.
import type { ReactNode } from 'react';
import { Figure, Panel, MARK, MARK_LINE } from '../foundations/ui';
import { buttonLook } from './button-look';
import { resultSectionLook, snackbarLook, type ResultKind, type ResultSectionLook } from './feedback-look';
import { ResultDoneDemo, ResultEmptyDemo, ResultFailureDemo } from './feedback-demos';
import { ResultSectionPlayground } from './feedback-playground';
import { Band, FilterStrip, Legend, Muted, Pair, Pin, markBox, type Fig } from './feedback-screens';
import { ResultSectionView, type ResultSectionViewProps } from './feedback-view';
import { Card, Phone, ScreenBand, Stat, Verdict, bandStack, rc, type Mode } from './kit';
import { Cap, cta, tf } from './select-screens';
import { SheetOverlay, SheetPanel } from './input-button-pickers';
import { PHONE_SAFE, ov } from './overlay-screens';
import { cardFace } from './card-face';
import { DeskDesktop, NK, ScreenTitle } from './nav-screens';

const rl = (brand: 'desk' | 'hr' = 'desk') => resultSectionLook(brand);
const px = (v: string) => parseFloat(v);

// 멈춘 결과 하나 — 수치 · 색은 resultSectionLook 에서
function R(p: Omit<ResultSectionViewProps, 'look'> & { look?: ResultSectionLook }) {
  const { look, ...rest } = p;
  return <ResultSectionView look={look ?? rl()} {...rest} />;
}

// 결과 글의 예
const EMPTY = { kind: 'empty' as const, icon: 'receipt-text' as const, title: '이번 달 거래가 없어요', description: '거래를 기록하면 여기에 모여요.', primary: { label: '거래 추가' } };
const FAILURE = { kind: 'failure' as const, title: '거래를 불러오지 못했어요', description: '잠시 뒤 다시 시도해주세요.', primary: { label: '다시 시도' } };
const DONE = { kind: 'done' as const, title: '1,204건을 가져왔어요', description: '건너뛴 줄 3 · 실패 0', primary: { label: '가계부로 가기' }, secondary: { label: '다른 파일 가져오기' } };
const NOT_FOUND = { kind: 'empty' as const, icon: 'search-x' as const, title: '페이지를 찾을 수 없어요', primary: { label: '홈으로' } };

// 화면 전체(large) — 폰 본문을 채운다
function ResultPhone({ mode, title, scale = 0.65, h = 620, tabs = true, bottom, overlay, children }: { mode: Mode; title?: string; scale?: number; h?: number; tabs?: boolean; bottom?: ReactNode; overlay?: ReactNode; children: ReactNode }) {
  return (
    <Phone title={title} back={!tabs} mode={mode} scale={scale} h={h} bg="bg-layer-default" tabs={tabs} bottom={bottom} overlay={overlay}>
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
    </Phone>
  );
}
// 화면 일부(medium) — 홈의 구역 안. Desk 폰 홈은 띠 화면이다(구역마다 화면 폭 흰 띠, 띠 안 값은 카드 안과 같다 — DESIGN.md Layout "화면 바탕")
function HomePhone({ mode, scale = 0.65, h = 620, children }: { mode: Mode; scale?: number; h?: number; children: ReactNode }) {
  return (
    <Phone title="홈" back={false} mode={mode} scale={scale} h={h} bg="bg-layer-basement" tabs>
      <div style={bandStack()}>
        <ScreenBand mode={mode}>
          <Stat mode={mode} label="10월 지출" value="412,300원" />
        </ScreenBand>
        <ScreenBand mode={mode} body="list" title="최근 거래" style={{ minHeight: 280 }}>
          {/* 구역 안 결과 — 결과 자리의 좌우 0, 띠(카드) 안의 24 는 감싼 칸이 맡는다(result-section.yaml root.paddingX 비고) */}
          <div style={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto', paddingLeft: cardFace().head.x, paddingRight: cardFace().head.x }}>{children}</div>
        </ScreenBand>
      </div>
    </Phone>
  );
}

// ── Overview ──────────────────────────────────────────────
// 라이트 — 이번 달 거래 없음(large) · 불러오기 실패(medium 카드), 다크 — 가져오기 완료(large) · 불러오기 실패
const Hero: Fig = ({ caption }) => (
  <Figure caption={caption}>
    <div className="flex flex-col gap-4">
      <div className="flex items-start gap-4">
        <ResultPhone mode="light" title="가계부">
          <R mode="light" size="large" {...EMPTY} />
        </ResultPhone>
        <HomePhone mode="light">
          <R mode="light" size="medium" inCard {...FAILURE} />
        </HomePhone>
      </div>
      <div className="flex items-start gap-4">
        <ResultPhone mode="dark" title="가져오기" tabs={false}>
          <R mode="dark" size="large" {...DONE} />
        </ResultPhone>
        <HomePhone mode="dark">
          <R mode="dark" size="medium" inCard {...FAILURE} />
        </HomePhone>
      </div>
    </div>
  </Figure>
);

const Playground: Fig = () => <ResultSectionPlayground looks={{ desk: rl('desk'), hr: rl('hr') }} />;

// ── Anatomy ───────────────────────────────────────────────
const Anatomy: Fig = ({ caption }) => (
  <Figure caption={caption}>
    <div className="flex flex-col items-center gap-6 rounded-xl pk-surface px-14 py-8">
      <div className="rounded-2xl py-6" style={{ width: 360, boxShadow: `inset 0 0 0 1px ${rc('stroke-neutral-subtle')}` }}>
        <R
          size="large"
          {...DONE}
          zone={{ asset: markBox, title: markBox, description: markBox, primary: markBox, secondary: markBox }}
          pins={{ asset: <Pin n="ⓐ" />, title: <Pin n="ⓑ" />, description: <Pin n="ⓒ" />, primary: <Pin n="ⓓ" />, secondary: <Pin n="ⓔ" /> }}
          pinLine={MARK_LINE}
        />
      </div>
      <Legend
        items={[
          ['ⓐ', 'Asset'],
          ['ⓑ', 'Title'],
          ['ⓒ', 'Description'],
          ['ⓓ', 'First Button'],
          ['ⓔ', 'Second Button'],
        ]}
      />
      <span className="max-w-[460px] text-center text-[12px] leading-5 pk-muted">가져오기 완료(large) — 아이콘 · 제목 · 설명 · 버튼 둘이 가운데로 쌓입니다. 바탕은 놓인 자리의 것입니다(결과 자체에는 바탕이 없습니다)</span>
    </div>
  </Figure>
);

// ── Properties ────────────────────────────────────────────
// 크기 둘 — 치수 표시(분홍): 좌우 48 · 위아래 16 · 아이콘 아래 16 · 제목–설명 · 버튼 위
function Measured({ size }: { size: 'large' | 'medium' }) {
  const l = rl();
  const s = l.sizes[size];
  const mark = (y: number) => `0 ${y}px 0 0 ${MARK}`;
  const overlay = (
    <>
      <Band style={{ left: 0, top: 0, bottom: 0, width: l.root.padX }} label={String(l.root.padX)} />
      <Band style={{ right: 0, top: 0, bottom: 0, width: l.root.padX }} />
      <Band style={{ left: l.root.padX, right: l.root.padX, top: 0, height: l.root.padY }} label={String(l.root.padY)} />
      <Band style={{ left: l.root.padX, right: l.root.padX, bottom: 0, height: l.root.padY }} />
    </>
  );
  return (
    <R
      size={size}
      {...(size === 'large' ? EMPTY : FAILURE)}
      overlay={overlay}
      zone={{ asset: { boxShadow: mark(l.asset.marginBottom) }, description: { boxShadow: mark(-s.descGap) }, actions: { boxShadow: mark(-s.actionsTop) } }}
      grow={false}
    />
  );
}
const Sizes: Fig = ({ caption }) => {
  const l = rl();
  const line = (size: 'large' | 'medium') => {
    const s = l.sizes[size];
    return `제목 ${px(s.title.fontSize)} / ${px(s.title.lineHeight)} · 설명 ${px(s.description.fontSize)} / ${px(s.description.lineHeight)} · 사이 ${s.descGap} · 버튼 위 ${s.actionsTop}`;
  };
  return (
    <Panel caption={caption}>
      <div className="flex flex-wrap items-start justify-center gap-6">
        <div className="flex w-[344px] max-w-full flex-col gap-2">
          <div className="flex min-h-[420px] flex-col justify-center rounded-2xl pk-surface">
            <Measured size="large" />
          </div>
          <Cap strong="large(기본) — 화면 전체">{line('large')}</Cap>
        </div>
        <div className="flex w-[344px] max-w-full flex-col gap-2">
          <div className="flex flex-col rounded-2xl pk-surface">
            <Measured size="medium" />
          </div>
          <Cap strong="medium — 섹션 · 시트 안">{line('medium')}</Cap>
        </div>
        <div className="flex w-[344px] max-w-full flex-col gap-2">
          {/* 폰 폭이라 카드 없이 띠(card.md) — 띠 안 여백은 카드 안과 같아 셈이 같다 */}
          <div className="overflow-hidden rounded-2xl pk-basement" style={{ ...bandStack(), paddingTop: 24, paddingBottom: 24 }}>
            <ScreenBand title="최근 거래">
              <R size="medium" inCard grow={false} {...FAILURE} />
            </ScreenBand>
          </div>
          <Cap strong="medium — 카드 · 띠 안">결과 자리의 좌우 {l.root.padXInCard} — 카드 · 띠 안 여백 {cardFace().pad} 이 가장자리를 맡습니다(둘 다 두면 {cardFace().pad + l.root.padX})</Cap>
        </div>
      </div>
      <p className="mt-4 text-center text-[12px] leading-5 text-fd-muted-foreground">
        두 크기 모두 좌우 {l.root.padX}(카드 안에서는 {l.root.padXInCard}) · 위아래 {l.root.padY} · 아이콘 {l.asset.size}(굵기 {l.asset.strokeWidth}) + 아래 {l.asset.marginBottom} — 첫 버튼 {l.primary.variant} {l.primary.size} {l.primary.height}, 둘째 버튼 {l.secondary.variant} {l.secondary.size} {l.secondary.height}. 버튼 사이 {l.actions.gap} — 둘째 버튼이 위아래로 {l.secondary.padY} 블리드해 글 자리만 차지하므로 상자 사이는 {l.actions.gap - l.secondary.padY} 입니다
      </p>
    </Panel>
  );
};

// 결과 셋 — 아이콘 색이 갈린다(비어 있음은 그 내용의 아이콘)
const KIND_TEXT: Record<ResultKind, Omit<ResultSectionViewProps, 'look'>> = {
  empty: { kind: 'empty', icon: 'search', title: '검색 결과가 없어요', description: '다른 말로 찾아 보세요.' },
  failure: { kind: 'failure', title: '불러오지 못했어요', description: '잠시 뒤 다시 시도해주세요.', primary: { label: '다시 시도' } },
  done: { kind: 'done', title: '1,204건을 가져왔어요', description: '건너뛴 줄 3 · 실패 0', primary: { label: '가계부로 가기' } },
};
const Kinds: Fig = ({ caption }) => {
  const l = rl();
  const col = (mode: 'light' | 'dark') => (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex flex-col gap-3 rounded-xl p-3" style={{ background: rc('bg-layer-basement', mode) }}>
        {(Object.keys(KIND_TEXT) as ResultKind[]).map((k) => (
          <div key={k} className="flex flex-col gap-1">
            {/* 카드 안의 결과 — 좌우는 카드 여백 24 만(결과 자리의 좌우 0) */}
            <Card mode={mode}>
              <R mode={mode} size="medium" inCard {...KIND_TEXT[k]} />
            </Card>
            <Muted mode={mode} className="px-1">
              <b>{k}</b> — {l.asset.color[k].name} {l.asset.color[k][mode].toUpperCase()}
            </Muted>
          </div>
        ))}
      </div>
      <Cap strong={mode === 'light' ? '라이트' : '다크'}>실패는 느낌표 · 완료는 체크(lucide 선) — 아이콘은 장식이고, 상태는 제목이 말합니다</Cap>
    </div>
  );
  return (
    <Panel caption={caption}>
      <div className="grid gap-4 md:grid-cols-2">
        {col('light')}
        {col('dark')}
      </div>
    </Panel>
  );
};

// ── Guidelines ────────────────────────────────────────────
// 실패를 비어 있음으로 보이지 않는다
const FailureGuide: Fig = ({ caption }) => (
  <Panel caption={caption}>
    <Pair>
      <Verdict ok note="불러오기 실패는 실패로 — 무엇을 불러오지 못했는지와 다시 시도">
        <ResultPhone mode="auto" title="가계부" scale={0.6}>
          <R size="medium" {...FAILURE} />
        </ResultPhone>
      </Verdict>
      <Verdict ok={false} note='불러오기에 실패했는데 "내역이 없어요" — 비어 있다고 믿으면 기록을 다시 넣거나 떠납니다'>
        <ResultPhone mode="auto" title="가계부" scale={0.6}>
          <R size="large" {...EMPTY} title="내역이 없어요" />
        </ResultPhone>
      </Verdict>
    </Pair>
  </Panel>
);

// 버튼 — 두 표(버튼의 위계 · 실패에서 나가는 길):
// 화면 전체의 핵심 행동은 바닥 버튼(Bottom CTA) · 그 상태를 푸는 동작은 안 버튼(Contained) · 잠깐 연 시트는 머리 ✕ · 돌아갈 곳이 없으면 홈으로
const SHEET_FAILURE = { kind: 'failure' as const, title: '혜택을 불러오지 못했어요', description: '잠시 뒤 다시 시도해주세요.', primary: { label: '다시 시도' } };
const ButtonsGuide: Fig = ({ caption }) => {
  const cell = (strong: string, note: string, node: ReactNode) => (
    <div className="flex w-[198px] flex-col items-center gap-2">
      {node}
      <Cap strong={strong}>{note}</Cap>
    </div>
  );
  return (
    <Panel caption={caption}>
      <div className="mx-auto flex max-w-[420px] flex-wrap items-start justify-center gap-2">
        {cell(
          'Bottom CTA — 바닥 버튼',
          '화면 전체 결과 — 다음 여정의 핵심 행동은 바닥 버튼(Button large), 보조는 안 글 버튼',
          <ResultPhone mode="auto" title="가져오기" scale={0.55} tabs={false} bottom={cta('가계부로 가기', 'auto')}>
            <R size="large" {...DONE} primary={undefined} secondary={{ label: '다른 파일 가져오기' }} />
          </ResultPhone>,
        )}
        {cell(
          'Contained — 안 버튼',
          '화면 일부(카드 · 띠 안) — 그 상태를 푸는 동작은 결과 안 버튼',
          <HomePhone mode="auto" scale={0.55}>
            <R size="medium" inCard {...EMPTY} title="이번 달 거래가 없어요" />
          </HomePhone>,
        )}
        {cell(
          '✕ 닫기 — 잠깐 연 시트',
          '나가는 길은 시트 머리 ✕, 같은 일을 다시는 안 버튼 "다시 시도"',
          <ResultPhone
            mode="auto"
            title="지어낸카드 플러스"
            scale={0.55}
            tabs={false}
            overlay={
              <SheetOverlay ov={ov()} mode="auto">
                <SheetPanel ov={ov()} mode="auto" title="카드 혜택 불러오기" safe={PHONE_SAFE}>
                  <R size="medium" {...SHEET_FAILURE} grow={false} />
                </SheetPanel>
              </SheetOverlay>
            }
          >
            <span />
          </ResultPhone>,
        )}
        {cell(
          '홈으로',
          '없는 주소 · 바로 들어온 링크 — 돌아갈 곳이 없으면',
          <ResultPhone mode="auto" scale={0.55} tabs={false}>
            <R size="large" {...NOT_FOUND} />
          </ResultPhone>,
        )}
      </div>
    </Panel>
  );
};

// 화면 오류 — 셸 안은 본문 자리에(앱 틀은 남긴다), 앱 첫 실행의 로그인 확인 실패는 스플래시 자리(셸 밖 흰 면)에 결과 + 바닥 large 버튼 하나.
// 셸 밖 실패의 글은 까닭마다 — 연결 없음은 인터넷 연결 확인, 서버 쪽 실패는 잠시 뒤 다시 시도
const SCREEN_ERROR = { kind: 'failure' as const, title: '문제가 생겼어요', primary: { label: '다시 시도' } };
const OFFLINE_START = { kind: 'failure' as const, title: '연결할 수 없어요', description: '인터넷 연결을 확인하고 다시 시도해주세요.' };
const SERVER_START = { kind: 'failure' as const, title: '서버에 연결할 수 없어요', description: '잠시 뒤 다시 시도해주세요.' };
const ScreenErrorGuide: Fig = ({ caption }) => (
  <Panel caption={caption}>
    <div className="mx-auto grid w-full max-w-[560px] gap-4 sm:grid-cols-2">
      <Verdict ok note="셸 안 — 상단 바 · 탭 바는 두고 본문 자리에만 실패를 그립니다. 다른 메뉴로 갈 수 있습니다">
        <ResultPhone mode="auto" title="캘린더" scale={0.5}>
          <R size="large" {...SCREEN_ERROR} />
        </ResultPhone>
      </Verdict>
      <Verdict ok={false} note="셸 안 화면의 실패가 앱 틀까지 덮습니다 — 탭 바가 사라져 다른 메뉴로 갈 길이 없습니다">
        <ResultPhone mode="auto" scale={0.5} tabs={false}>
          <R size="large" {...SCREEN_ERROR} />
        </ResultPhone>
      </Verdict>
      <Verdict ok note="앱 첫 실행 · 연결 없음 — 스플래시 자리(셸 밖)에 결과와 바닥 버튼 하나. 망이 돌아오면 저절로 다시 확인합니다">
        <ResultPhone mode="auto" scale={0.5} tabs={false} bottom={cta('다시 시도', 'auto')}>
          <R size="large" {...OFFLINE_START} />
        </ResultPhone>
      </Verdict>
      <Verdict ok note="앱 첫 실행 · 서버 쪽 실패 — 같은 틀에 글만 다릅니다. 망은 있으니 인터넷 연결을 확인하라고 하지 않습니다">
        <ResultPhone mode="auto" scale={0.5} tabs={false} bottom={cta('다시 시도', 'auto')}>
          <R size="large" {...SERVER_START} />
        </ResultPhone>
      </Verdict>
    </div>
  </Panel>
);

// 결과만 남은 화면 — 결과는 흰 면 위에(회색 바닥 위에서는 다시 시도의 neutralWeak 채움이 바닥색에 묻힌다).
// 데스크톱은 머리 없는 카드 한 장(내용만큼) 안에 medium, 폰 띠 화면은 흰 면 하나가 남은 높이를 채우고 large 를 세로 가운데에
const BUDGET_FAILURE = { kind: 'failure' as const, title: '예산을 불러오지 못했어요', description: '잠시 뒤 다시 시도해주세요.', primary: { label: '다시 시도' } };
const SKY_FAILURE = { kind: 'failure' as const, title: '밤하늘을 불러오지 못했어요', description: '잠시 뒤 다시 시도해주세요.', primary: { label: '다시 시도' } };
function BudgetDesktop({ card }: { card: boolean }) {
  const k = NK('desk');
  return (
    <DeskDesktop s={0.4} h={600} current="budget">
      <div className="flex h-full flex-col">
        <ScreenTitle>예산</ScreenTitle>
        {card ? (
          <div style={{ paddingTop: 20, paddingLeft: k.margin, paddingRight: k.margin }}>
            <Card>
              <R size="medium" inCard grow={false} {...BUDGET_FAILURE} />
            </Card>
          </div>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col">
            <R size="large" {...BUDGET_FAILURE} />
          </div>
        )}
      </div>
    </DeskDesktop>
  );
}
const PlacementGuide: Fig = ({ caption }) => (
  <Panel caption={caption}>
    <div className="mx-auto flex w-full max-w-[560px] flex-col gap-4">
      <Verdict ok note="데스크톱 — 회색 바닥 위에 카드를 놓는 화면이라 결과도 머리 없는 카드 한 장 안에 둡니다. 카드 높이는 내용만큼입니다">
        <BudgetDesktop card />
      </Verdict>
      <Verdict ok={false} note="결과를 회색 바닥 위에 바로 둡니다 — 다시 시도 버튼의 채움이 바닥색에 묻혀 글처럼 보입니다">
        <BudgetDesktop card={false} />
      </Verdict>
      <div className="grid gap-4 sm:grid-cols-2">
        <Verdict ok note="폰 띠 화면 — 결과 하나만 남으면 흰 면 하나가 남은 높이를 채우고, 결과는 그 세로 가운데에 섭니다">
          <ResultPhone mode="auto" title="밤하늘" scale={0.5} tabs={false}>
            <R size="large" {...SKY_FAILURE} />
          </ResultPhone>
        </Verdict>
        <Verdict ok={false} note="띠 하나에 결과를 담고 그 아래는 회색 바닥 — 화면이 띠 하나와 빈 바닥으로 갈려 보입니다">
          <Phone title="밤하늘" mode="auto" scale={0.5} h={620}>
            <div style={bandStack()}>
              <ScreenBand>
                <R size="medium" inCard grow={false} {...SKY_FAILURE} />
              </ScreenBand>
            </div>
          </Phone>
        </Verdict>
      </div>
    </div>
  </Panel>
);

// 비어 있는 까닭마다 — 처음은 할 일 + 첫 버튼, 걸러서 0건은 조건 탓을 말하고 버튼 없이(지우기는 필터 바 맨 앞), 검색 0건은 검색어로
const FIRST = { kind: 'empty' as const, icon: 'receipt-text' as const, title: '아직 기록한 거래가 없어요', description: '거래를 기록하면 날짜별로 여기에 모여요.', primary: { label: '거래 추가' } };
const FILTERED = { kind: 'empty' as const, icon: 'funnel-x' as const, title: '조건에 맞는 거래가 없어요', description: '조건을 바꾸거나 지워 보세요.' };
const SEARCHED = { kind: 'empty' as const, icon: 'search-x' as const, title: "'지어낸마트'에 대한 검색 결과가 없어요", description: '가맹점 이름으로도 찾아보세요.' };
const EmptyGuide: Fig = ({ caption }) => {
  const cell = (strong: string, note: string, node: ReactNode) => (
    <div className="flex w-[198px] flex-col items-center gap-2">
      {node}
      <Cap strong={strong}>{note}</Cap>
    </div>
  );
  return (
    <Panel caption={caption}>
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-center gap-2">
          {cell(
            '처음 — 하나도 없음',
            '할 일 + 첫 버튼',
            <ResultPhone mode="auto" title="가계부" scale={0.55}>
              <R size="large" {...FIRST} />
            </ResultPhone>,
          )}
          {cell(
            '걸러서 0건',
            '조건 탓을 제목이 말합니다 · 버튼 없음 — 지우기는 필터 바 맨 앞',
            <ResultPhone mode="auto" title="가계부" scale={0.55}>
              <FilterStrip on />
              <R size="large" {...FILTERED} />
            </ResultPhone>,
          )}
          {cell(
            '검색 0건',
            '검색어로 — 할 수 있는 일 한 줄 · 버튼 없음',
            <ResultPhone mode="auto" title="거래 검색" scale={0.55} tabs={false}>
              <R size="medium" {...SEARCHED} />
            </ResultPhone>,
          )}
        </div>
        <Pair>
          <Verdict ok note="걸러서 0건 — 조건 탓이라고 말합니다 · 지우기는 필터 바 맨 앞">
            <ResultPhone mode="auto" title="가계부" scale={0.5}>
              <FilterStrip on />
              <R size="large" {...FILTERED} />
            </ResultPhone>
          </Verdict>
          <Verdict ok={false} note='걸러서 0건에 "거래를 기록하면 여기에 모여요" + "거래 추가" — 할 일이 틀립니다'>
            <ResultPhone mode="auto" title="가계부" scale={0.5}>
              <FilterStrip on />
              <R size="large" {...EMPTY} />
            </ResultPhone>
          </Verdict>
        </Pair>
      </div>
    </Panel>
  );
};

// ── 코드 미리보기(실제로 누를 수 있다) ───────────────────
const ExEmpty: Fig = () => <ResultEmptyDemo look={rl()} snack={snackbarLook()} field={tf().field} input={tf().input} cta={buttonLook({ variant: 'neutralSolid', size: 'large' })} />;
const ExFailure: Fig = () => <ResultFailureDemo look={rl()} />;
const ExDone: Fig = () => <ResultDoneDemo look={rl()} />;

// 개요 카드 — 라이트 결과 하나(이번 달 거래 없음, large)를 흰 면 위에. 340 × 약 220 → zoom 0.8 로 272 × 176
const Thumb: Fig = () => (
  <div style={{ width: 340, zoom: 0.8, borderRadius: 16, background: rc('bg-layer-default', 'light') }}>
    <R mode="light" size="large" grow={false} {...EMPTY} />
  </div>
);

export const resultSectionFigures: Record<string, Fig> = {
  thumb: Thumb,
  hero: Hero,
  playground: Playground,
  anatomy: Anatomy,
  sizes: Sizes,
  kinds: Kinds,
  'failure-guide': FailureGuide,
  'buttons-guide': ButtonsGuide,
  'screen-error-guide': ScreenErrorGuide,
  'placement-guide': PlacementGuide,
  'empty-guide': EmptyGuide,
  'ex-empty': ExEmpty,
  'ex-failure': ExFailure,
  'ex-done': ExDone,
};
