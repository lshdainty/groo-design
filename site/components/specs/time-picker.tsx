// Time Picker 페이지의 그림 — specs/components/time-picker.md 의 `[그림: …](../../site/components/specs/time-picker.tsx#<id>)` 자리.
// 휠은 time-picker · wheel-picker.yaml 을 푼 값(date-look — wheel-view 의 TimePickerView)으로, 시트 · 팝오버는 bottom-sheet · popover.yaml,
// 칸은 input-button · field.yaml 로 그린다. 칸 값은 International Design — "오후 3:00".
import type { CSSProperties, ReactNode } from 'react';
import { Calendar, StickyNote } from 'lucide-react';
import { tokenValue } from '@/lib/component-spec';
import { Figure, Panel, MARK, MARK_LINE } from '../foundations/ui';
import { DateFieldDemo, DateLive, FitZoom, TimeFieldDemo, TimePickerPlayground } from './date-demos';
import { fogHeight, formatDay, formatTime, type Time } from './date-shared';
import { D, DONE, DateTimeRow, DeskPopover, Field, Floating, HeightTag, PhoneSheet, PickerPopover, PickerSheet, ROW_GAP, SCREEN, dk, popFooter, sheetFooter, timeCol } from './date-screens';
import { Band, Legend, Note, overlayKit, pinStyle } from './overlay-screens';
import { Cap, F, desk, hr, tf } from './select-screens';
import { TfInputView } from './text-field-view';
import { SelectTriggerView } from './select-view';
import { TimePickerView } from './wheel-view';
import { Verdict, type Mode } from './kit';
import { ListView } from './list-view';
import { listLook } from './list-look';
import type { RowSpec } from './list-shared';

type Fig = (p: { caption?: string }) => ReactNode;
const T = (hour: number, minute: number): Time => ({ hour, minute });
const dashed: CSSProperties = { outline: `1px dashed ${MARK_LINE}`, outlineOffset: -1 };
const START = D(10, 15);

function TimeWheel({ mode, value = T(15, 0), step, focusColumn, columnDecor, marks, showFog, decor }: { mode: Mode; value?: Time; step?: number; focusColumn?: string; columnDecor?: Record<string, ReactNode>; marks?: Parameters<typeof TimePickerView>[0]['marks']; showFog?: boolean; decor?: ReactNode }) {
  const k = dk();
  return <TimePickerView wheel={k.wheel} time={k.time} mode={mode} value={value} step={step} focusColumn={focusColumn} columnDecor={columnDecor} marks={marks} showFog={showFog} decor={decor} />;
}
// 매수 · 매도 폼(폰) — 고르는 칸이 상자인 폼(time-picker.md "날짜와 함께"). 결제 계좌(Select) · 거래대금 · 수수료 · 거래 일시(날짜 칸 + 시각 칸) · 메모
const TRADE_LABEL = '거래 일시';
function TradeAmounts({ mode }: { mode: Mode }) {
  return (
    <>
      <F mode={mode} label="결제 계좌">
        <SelectTriggerView look={desk()} mode={mode} size="large" state="enabled" labels={['신한 주거래 통장']} />
      </F>
      <F mode={mode} label="거래대금">
        <TfInputView look={tf().input} mode={mode} size="large" state="enabled" value="1,250,000원" />
      </F>
      <F mode={mode} label="수수료">
        <TfInputView look={tf().input} mode={mode} size="large" state="enabled" value="1,250원" />
      </F>
    </>
  );
}
function TradeMemo({ mode }: { mode: Mode }) {
  return (
    <F mode={mode} label="메모">
      <TfInputView look={tf().input} mode={mode} size="large" state="enabled" value="분할 매수" />
    </F>
  );
}
function TradeForm({ mode, date = START, time = T(15, 0) }: { mode: Mode; date?: ReturnType<typeof D>; time?: Time }) {
  return (
    <>
      <TradeAmounts mode={mode} />
      <DateTimeRow mode={mode} label={TRADE_LABEL} date={date} time={time} />
      <TradeMemo mode={mode} />
    </>
  );
}
// 매수(데스크톱) — 시각 칸 아래 8 에 팝오버(칸 왼쪽에 맞춘다)
function DeskTime({ mode, scale = 1 }: { mode: Mode; scale?: number }) {
  const o = overlayKit().ov.popover;
  const fieldW = 300;
  const popH = o.body.padTop + dk().time.height + o.footer.padTop + o.footer.button.height + o.footer.padBottom;
  return (
    <DeskPopover
      mode={mode}
      w={560}
      title="매수"
      scale={scale}
      fieldW={fieldW}
      field={<DateTimeRow mode={mode} size="medium" label={TRADE_LABEL} date={START} time={T(15, 0)} />}
      popLeft={fieldW - timeCol()}
      popH={popH}
      popover={
        <PickerPopover mode={mode} footer={popFooter(mode, [DONE])}>
          <TimeWheel mode={mode} />
        </PickerPopover>
      }
    />
  );
}

// ── Overview ──────────────────────────────────────────────
const Hero: Fig = ({ caption }) => (
  <Figure caption={caption}>
    <div className="flex flex-col gap-4">
      {(['light', 'dark'] as const).map((mode) => (
        <div key={mode} className="flex items-start gap-4">
          <PhoneSheet
            mode={mode}
            app="매수"
            h={900}
            scale={0.6}
            form={<TradeForm mode={mode} />}
            sheet={
              <PickerSheet mode={mode} title="시간 선택" footer={sheetFooter(mode, [DONE])}>
                <TimeWheel mode={mode} />
              </PickerSheet>
            }
          />
          <DeskTime mode={mode} scale={0.66} />
        </div>
      ))}
    </div>
  </Figure>
);

const Playground: Fig = () => <TimePickerPlayground kits={{ desk: dk('desk'), hr: dk('hr') }} ovs={{ desk: overlayKit('desk'), hr: overlayKit('hr') }} sels={{ desk: desk(), hr: hr() }} field={tf().field} />;

// ── Anatomy ───────────────────────────────────────────────
const Anatomy: Fig = ({ caption }) => {
  const k = dk();
  const item = k.wheel.sizes[k.time.size].item;
  const half = Math.floor(k.time.visible / 2);
  const pinTop = (n: string) => pinStyle(n, { left: '50%', top: -30, marginLeft: -10 });
  return (
    <Panel caption={caption}>
      <div className="flex flex-col items-center gap-6">
        <div className="max-w-full overflow-x-auto" style={{ padding: '40px 40px 8px' }}>
          <Floating mode="auto" pad={0} style={{ width: 340 }}>
            <TimeWheel
              mode="auto"
              marks={{ band: dashed, column: { period: dashed, hour: dashed, minute: dashed } }}
              columnDecor={{ period: pinTop('ⓐ'), hour: pinTop('ⓑ'), minute: pinTop('ⓒ') }}
              decor={pinStyle('ⓓ', { left: -30, top: half * item + item / 2 - 10 })}
            />
          </Floating>
        </div>
        <Legend
          items={[
            ['ⓐ', 'Period Column — 오전 · 오후'],
            ['ⓑ', 'Hour Column — 1~12, 오른쪽 정렬'],
            ['ⓒ', 'Minute Column — 2자리'],
            ['ⓓ', 'Indicator — 가운데 띠'],
          ]}
        />
      </div>
    </Panel>
  );
};

// ── 칼럼 · 띠 · 안개 ────────────────────────────────────────
const Layout: Fig = ({ caption }) => {
  const k = dk();
  const w = k.wheel;
  const size = k.time.size;
  const item = w.sizes[size].item;
  const visible = k.time.visible;
  const h = item * visible;
  const half = Math.floor(visible / 2);
  const fog = fogHeight(w, size, visible);
  const W = 340;
  const fogMark: CSSProperties = { background: 'repeating-linear-gradient(135deg, rgba(219,39,119,0.18) 0 6px, transparent 6px 12px)' };
  const pad = (side: 'left' | 'right') => <span aria-hidden className="absolute" style={side === 'left' ? { left: 0, top: half * item, width: w.item.padX, height: item, background: MARK } : { right: 0, top: half * item, width: w.item.padX, height: item, background: MARK }} />;
  return (
    <Panel caption={caption}>
      <div className="flex flex-col items-center gap-5">
        <div className="max-w-full overflow-x-auto">
          <div style={{ padding: '28px 120px 12px 90px' }}>
            <Floating mode="auto" pad={0} style={{ width: W }}>
              <TimeWheel
                mode="auto"
                showFog
                marks={{ fogTop: fogMark, fogBottom: fogMark, band: { outline: `1px dashed ${MARK_LINE}`, outlineOffset: 0 } }}
                columnDecor={{ period: <>{pad('left')}{pad('right')}</>, hour: <>{pad('left')}{pad('right')}</>, minute: <>{pad('left')}{pad('right')}</> }}
                decor={
                  <>
                    <HeightTag top={0} h={h} label={`${h} = ${item} × ${visible}`} />
                    <HeightTag top={half * item} h={item} label={`항목 ${item}`} side="left" />
                    <HeightTag top={0} h={fog} label={`안개 ${Math.round(fog)}`} side="left" />
                    <HeightTag top={h - fog} h={fog} label={`안개 ${Math.round(fog)}`} side="left" />
                    <Band style={{ left: 0, top: half * item - 16, width: w.band.insetX, height: 12 }} label={String(w.band.insetX)} />
                    <Band style={{ right: 0, top: half * item - 16, width: w.band.insetX, height: 12 }} label={String(w.band.insetX)} />
                  </>
                }
              />
            </Floating>
          </div>
        </div>
        <Note>
          칼럼은 오전·오후 → 시 → 분 순서이고, 칼럼 폭은 항목 글 폭 + 좌우 {w.item.padX}(분홍)이며 칼럼 묶음은 휠 가운데에 둡니다. 글자는 {parseFloat(w.sizes[size].text.fontSize)} / {parseFloat(w.sizes[size].text.lineHeight)} · {w.item.weight} 이고, 글자 크기 설정을 따르지 않는 px 입니다. 띠는 좌우 {w.band.insetX} 를 들인 모서리 {w.band.radius} 이고, 띠에 걸친 글자만 짙게 그립니다. 안개는 min(휠 높이 × {w.fog.ratio * 100}%, 항목 {w.fog.maxItems}칸) = {Math.round(fog)} 입니다.
        </Note>
      </div>
    </Panel>
  );
};

// ── 날짜와 함께 — 날짜 칸 + 시각 칸 ───────────────────────────
// 매수 · 매도 폼(360 폰 — 좌우 24, 칸 312)으로 그린다: 날짜 칸은 글이 다 들어가는 폭 이상, 시각 칸은 md 의 폭.
// 한 줄에 들어가지 않으면 시각 칸이 다음 줄로 내려간다 — 올해 날짜도 360 에서는 거의 꽉 찬다(가장 긴 "12월 28일 (월)" 이
// 1px 남는다 — 글꼴에 따라 내려갈 수 있다). 올해 거래("10월 15일 (목)")는 한 줄, 다른 해 거래는 시각 칸이 다음 줄.
// 라벨은 짝마다 하나(날짜 칸 위) — 시각 칸은 라벨 없이 아래를 맞춘다(DateTimeRow)
const PAST_YEAR = D(12, 28, 2025);
function PhoneForm({ children }: { children: ReactNode }) {
  return (
    <div className="flex max-w-full flex-col rounded-xl" style={{ width: SCREEN, padding: '20px 24px', gap: tf().field.form.gapY, background: 'var(--p-bg-layer-default)' }}>
      {children}
    </div>
  );
}
const DatetimeGuide: Fig = ({ caption }) => (
  <Panel caption={caption}>
    <div className="mx-auto flex w-full max-w-[440px] flex-col gap-4">
      <Verdict ok note="날짜 칸 옆에 시각 칸을 둡니다. 한 줄에 다 들어가지 않으면(다른 해 날짜 · 큰 글자 · 좁은 폰) 시각 칸이 다음 줄로 내려가고, 칸의 글은 자르지 않습니다">
        <div className="flex w-full flex-col items-center gap-2">
          {/* 폰 폭(360) 그대로 그리고 판이 좁으면 통째로 줄인다 — 판 폭에 맞춰 칸을 좁히면 줄바꿈이 360 폰과 달라진다 */}
          <FitZoom w={SCREEN}>
            <PhoneForm>
              <TradeForm mode="auto" />
            </PhoneForm>
          </FitZoom>
          <Cap>360 폰 — 결제 계좌(Select) · 거래대금 · 수수료 · 거래 일시 · 메모. 고르는 칸이 모두 상자라 날짜 · 시각도 칸 둘입니다</Cap>
          <FitZoom w={SCREEN}>
            <PhoneForm>
              <DateTimeRow mode="auto" label={TRADE_LABEL} date={PAST_YEAR} time={T(12, 30)} />
            </PhoneForm>
          </FitZoom>
          <Cap>한 줄에 들어가지 않으면(다른 해 날짜 {formatDay(PAST_YEAR)}) 시각 칸이 다음 줄로 내려갑니다. 라벨은 짝마다 하나입니다</Cap>
        </div>
      </Verdict>
      <Verdict ok={false} note="한 칸에 날짜 · 시각을 넣으면 시각만 바꿀 때도 날짜부터 지나야 합니다">
        <FitZoom w={SCREEN}>
          <PhoneForm>
            <Field mode="auto" label={TRADE_LABEL} value={`${formatDay(START)} ${formatTime(T(15, 0))}`} />
          </PhoneForm>
        </FitZoom>
      </Verdict>
    </div>
  </Panel>
);

// ── 날짜와 함께 — 고르는 칸이 List 줄인 폼 ───────────────────────
// 거래 추가 2단계의 한 토막(360 폰): "계좌 · 카드" · "날짜" · "메모" 줄. 날짜 줄 끝에 날짜 조각 · 시각 조각을 따로 둔다.
// 조각 글은 줄의 값 글자(list.yaml suffix), 두 조각의 글 사이는 spacing-x2, 줄이 나뉘면 줄 사이는 값 글 한 줄 높이(글자 100% 의 22)다.
// 좁은 줄(320 · 글자 200%)은 list.md "큰 글자에서 값을 본문 아래로" 대로 조각이 제목 아래로 내려가 왼쪽에 맞추고, 시각 조각이 다음 줄로 간다.
const lst = () => listLook('desk');
const ROW_DATE = D(12, 22);
const ROW_TIME = T(13, 35);
const PIECE_GAP = String(tokenValue('$spacing-x2'));
const NARROW_ROW_W = 320;
const NARROW_ROW_SCALE = 2;
function Pieces({ align = 'end', style }: { align?: 'start' | 'end'; style?: CSSProperties }) {
  const f = lst().faces.none.light.enabled;
  return (
    <span style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: align === 'end' ? 'flex-end' : 'flex-start', columnGap: PIECE_GAP, rowGap: f.suffix.lineHeight, ...style }}>
      <span>{formatDay(ROW_DATE)}</span>
      <span>{formatTime(ROW_TIME)}</span>
    </span>
  );
}
function memoIcon() {
  const f = lst().faces.none.light.enabled;
  return <StickyNote aria-hidden size={f.prefix.iconSize} strokeWidth={2} style={{ color: 'var(--pl-icon)' }} />;
}
const accountRow: RowSpec = { kind: 'button', prefix: { icon: 'wallet' }, title: '계좌 · 카드', suffix: { text: '생활비 카드' } };
const memoRow = (): RowSpec => ({ kind: 'button', prefix: { node: memoIcon() }, title: '메모', suffix: { text: '점심 회식', chevron: true } });
function RowForm({ children }: { children: ReactNode }) {
  return (
    <div className="flex max-w-full flex-col rounded-xl py-2" style={{ width: SCREEN, background: 'var(--p-bg-layer-default)' }}>
      {children}
    </div>
  );
}
// 좁은 줄 — 값(조각 묶음)이 제목 아래로. 앞 아이콘 · 여백은 그대로 두고 글자만 배율로 키운다(list.tsx 의 Narrow 와 같다)
function NarrowDateRow() {
  const lk = lst();
  const L = lk.faces.none.light.enabled;
  const K = lk.faces.none.dark.enabled;
  const n = lk.narrow;
  const s = NARROW_ROW_SCALE;
  const px = (v?: string) => `${parseFloat(v ?? '0') * s}px`;
  const vars = { '--pl-title-l': L.title.color, '--pl-title-d': K.title.color, '--pl-stext-l': L.suffix.color, '--pl-stext-d': K.suffix.color, '--pl-icon-l': L.prefix.iconColor, '--pl-icon-d': K.prefix.iconColor } as CSSProperties;
  return (
    <div className="plst rounded-xl py-2" data-mode="auto" style={{ ...vars, width: NARROW_ROW_W, fontFamily: L.title.fontFamily, background: 'var(--p-bg-layer-default)' }}>
      <div style={{ display: 'flex', alignItems: n.alignItems, padding: `${L.pad.y}px ${L.pad.x}px` }}>
        <span style={{ display: 'flex', flexShrink: 0, paddingRight: L.prefix.padRight }}>
          <Calendar aria-hidden size={L.prefix.iconSize} strokeWidth={2} style={{ color: 'var(--pl-icon)' }} />
        </span>
        <span style={{ display: 'flex', flex: 1, minWidth: 0, flexDirection: 'column', alignItems: 'flex-start', gap: L.body.gap, paddingRight: n.bodyPadRight }}>
          <span style={{ fontSize: px(L.title.fontSize), lineHeight: px(L.title.lineHeight ?? L.title.fontSize), fontWeight: L.title.fontWeight, color: 'var(--pl-title)' }}>날짜</span>
          <Pieces align="start" style={{ marginTop: n.marginTop, maxWidth: '100%', fontSize: px(L.suffix.fontSize), lineHeight: px(L.suffix.lineHeight ?? L.suffix.fontSize), fontWeight: L.suffix.fontWeight, color: 'var(--pl-stext)' }} />
        </span>
      </div>
    </div>
  );
}
const DatetimeRowFig: Fig = ({ caption }) => {
  const pad = lst().faces.none.light.enabled.pad;
  const dateRow: RowSpec = { kind: 'view', prefix: { icon: 'calendar' }, title: '날짜', suffixNode: <Pieces /> };
  return (
    <Panel caption={caption}>
      <div className="mx-auto flex w-full max-w-[440px] flex-col gap-4">
        <Verdict ok note="고르는 칸이 List 줄이면 날짜 · 시각도 줄 하나입니다. 줄 끝 날짜 조각 · 시각 조각을 저마다 눌러 날짜 시트 · 시각 시트를 엽니다">
          <div className="flex w-full flex-col items-center gap-2">
            <FitZoom w={SCREEN}>
              <RowForm>
                <ListView look={lst()} live={false} rows={[accountRow, dateRow, memoRow()]} ariaLabel="거래 추가" />
              </RowForm>
            </FitZoom>
            <Cap>360 폰 — 읽는 이름은 조각마다 &quot;날짜, {formatDay(ROW_DATE)}&quot; · &quot;시각, {formatTime(ROW_TIME)}&quot; 입니다</Cap>
          </div>
        </Verdict>
        <Verdict ok note="값 자리가 좁으면 시각 조각이 다음 줄로 내려갑니다. 조각의 글은 자르지 않습니다">
          <div className="flex w-full flex-col items-center gap-2">
            <FitZoom w={NARROW_ROW_W}>
              <NarrowDateRow />
            </FitZoom>
            <Cap>폭 {NARROW_ROW_W} · 글자 {NARROW_ROW_SCALE * 100}% — 조각이 제목 아래로 내려가 왼쪽에 맞추고, 시각 조각이 다음 줄로 갑니다</Cap>
          </div>
        </Verdict>
        <Verdict ok={false} note="다른 고르는 칸이 List 줄인데 날짜 · 시각만 상자로 두면 한 폼에서 고르는 칸의 모양이 갈립니다">
          <FitZoom w={SCREEN}>
            <RowForm>
              <ListView look={lst()} live={false} rows={[accountRow]} />
              <div style={{ padding: `${pad.y}px ${pad.x}px` }}>
                <DateTimeRow mode="auto" label="날짜" date={ROW_DATE} time={ROW_TIME} />
              </div>
              <ListView look={lst()} live={false} rows={[memoRow()]} />
            </RowForm>
          </FitZoom>
        </Verdict>
      </div>
    </Panel>
  );
};

// ── 코드 미리보기 ─────────────────────────────────────────
const live = () => ({ kit: dk(), ov: overlayKit(), sel: desk(), field: tf().field });
const NOTE = '이 창의 폭으로 엽니다 — 1280 미만은 아래 시트, 이상은 칸 아래 팝오버입니다. 휠을 굴려도 칸의 값은 "완료" 를 누를 때 바뀝니다.';
const ExTime: Fig = () => (
  <DateLive ov={overlayKit()} note={NOTE}>
    <TimeFieldDemo {...live()} label="시작 시각" placeholder="시간 선택" initial={T(15, 0)} />
  </DateLive>
);
// 날짜 + 시각 한 짝 — flex-wrap, 날짜 칸은 글이 다 들어가는 폭 이상, 시각 칸은 md 의 폭. 한 줄에 다 들어가지 않으면
// (다른 해 날짜 · 큰 글자 · 좁은 폰) 시각 칸이 다음 줄로. 라벨은 짝마다 하나(날짜 칸 위), 시각 칸은 라벨 없이 아래를 맞추고
// 이름은 접근성 "날짜 칸 · 시각 칸 짝" — 짝은 라벨("시작")을 이름으로 한 group, 한 폼에 짝이 둘이라 칸은 "시작 날짜" · "시작 시각"
function LivePair({ label, date, time }: { label: string; date: ReturnType<typeof D>; time: Time }) {
  return (
    <div role="group" aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: ROW_GAP, alignItems: 'flex-end' }}>
      <div style={{ flex: '1 1 0%', minWidth: 'max-content' }}>
        <DateFieldDemo {...live()} label={label} ariaName={`${label} 날짜`} placeholder="날짜 선택" initial={date} />
      </div>
      <div style={{ width: timeCol(), flexShrink: 0 }}>
        <TimeFieldDemo {...live()} bare label={`${label} 시각`} placeholder="시간 선택" initial={time} />
      </div>
    </div>
  );
}
const ExDatetime: Fig = () => (
  <DateLive ov={overlayKit()} note={NOTE}>
    <LivePair label="시작" date={D(10, 2)} time={T(12, 30)} />
    <LivePair label="종료" date={D(1, 3, 2027)} time={T(13, 30)} />
  </DateLive>
);

// 개요 카드 — 라이트 휠 하나(오후 3:00 을 고른 모습)
const Thumb: Fig = () => (
  <div style={{ width: 320, zoom: 0.8 }}>
    <Floating mode="light" pad={0}>
      <TimeWheel mode="light" value={T(15, 0)} />
    </Floating>
  </div>
);

export const timePickerFigures: Record<string, Fig> = {
  thumb: Thumb,
  hero: Hero,
  playground: Playground,
  anatomy: Anatomy,
  layout: Layout,
  'datetime-guide': DatetimeGuide,
  'datetime-row': DatetimeRowFig,
  'ex-time': ExTime,
  'ex-datetime': ExDatetime,
};

