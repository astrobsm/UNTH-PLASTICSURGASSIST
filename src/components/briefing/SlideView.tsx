/**
 * One briefing slide on a fixed 1280 × 720 stage (the deck scales it to the
 * screen). Text shrinks step by step until the slide's content fits, so
 * nothing ever runs off the slide.
 */
import { useLayoutEffect, useRef, useState } from 'react';
import type { Briefing, ChartSeries, Slide, SlideBlock } from '../../services/briefing/types';
import { SECTION_LABEL, briefingKind } from '../../services/briefing/types';
import { SECTION_COLOUR, SERIES_COLOURS, TONE } from '../../services/briefing/theme';

export const STAGE_W = 1280;
export const STAGE_H = 720;
const HEAD_H = 140;
const FOOT_H = 46;
const BODY_H = STAGE_H - HEAD_H - FOOT_H;
const PAD_X = 56;
const FONT_STEPS = [28, 26, 24, 22, 20, 18, 16, 14];

const day = (t: number) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const label = (n: number) => (Math.abs(n) >= 100 ? String(Math.round(n)) : String(Math.round(n * 10) / 10));

/** A line graph over time as SVG; the normal range (band) is shaded. */
export function ChartView({ heading, unit, series, band, height, colour }: {
  heading?: string; unit: string; series: ChartSeries[]; band?: { low?: number; high?: number }; height: number; colour: string;
}) {
  const W = 560; const H = Math.max(110, height - 36); const L = 56; const R = 16; const T = 12; const B = 28;
  const pts = series.flatMap((s) => s.points);
  if (!pts.length) return null;
  let t0 = Math.min(...pts.map((p) => p.t)); let t1 = Math.max(...pts.map((p) => p.t));
  if (t1 === t0) { t0 -= 3_600_000; t1 += 3_600_000; }
  const vs = [...pts.map((p) => p.v), ...(band?.low != null ? [band.low] : []), ...(band?.high != null ? [band.high] : [])];
  let v0 = Math.min(...vs); let v1 = Math.max(...vs);
  const pad = (v1 - v0) * 0.12 || Math.abs(v1) * 0.1 || 1;
  v0 -= pad; v1 += pad;
  const x = (t: number) => L + ((t - t0) / (t1 - t0)) * (W - L - R);
  const y = (v: number) => T + (1 - (v - v0) / (v1 - v0)) * (H - T - B);
  const grid = [0, 1, 2, 3].map((i) => v0 + ((v1 - v0) * (i + 0.5)) / 4);
  const ticks = t1 - t0 > 2 * 86_400_000 ? [t0, (t0 + t1) / 2, t1] : [t0, t1];
  const top = band?.high != null ? Math.min(v1, band.high) : v1;
  const bottom = band?.low != null ? Math.max(v0, band.low) : v0;
  return (
    <div data-testid="slide-chart" style={{ minWidth: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12, height: 28, overflow: 'hidden' }}>
        <div style={{ fontWeight: 700, color: colour, fontSize: 18, textTransform: 'uppercase', letterSpacing: '0.04em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {heading}{unit ? <span style={{ color: '#667085', textTransform: 'none', fontWeight: 500 }}> ({unit})</span> : null}
        </div>
        {series.length > 1 && (
          <div style={{ display: 'flex', gap: 12, fontSize: 14, color: '#475467', whiteSpace: 'nowrap' }}>
            {series.map((s, i) => (
              <span key={s.name}><span style={{ display: 'inline-block', width: 14, height: 4, background: SERIES_COLOURS[i % SERIES_COLOURS.length], marginRight: 6, verticalAlign: 'middle' }} />{s.name}</span>
            ))}
          </div>
        )}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} preserveAspectRatio="none" style={{ display: 'block' }} role="img" aria-label={`${heading ?? 'Values'} over time`}>
        {band && (band.low != null || band.high != null) && (
          <rect x={L} width={W - L - R} y={y(top)} height={Math.max(0, y(bottom) - y(top))} fill="#ecfdf3" data-testid="chart-band" />
        )}
        {grid.map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke="#eaecf0" />
            <text x={L - 8} y={y(v) + 5} textAnchor="end" fontSize="14" fill="#667085">{label(v)}</text>
          </g>
        ))}
        {ticks.map((tk, i) => (
          <text key={tk} x={x(tk)} y={H - 6} textAnchor={i === 0 ? 'start' : i === ticks.length - 1 ? 'end' : 'middle'} fontSize="14" fill="#667085">{day(tk)}</text>
        ))}
        {series.map((s, i) => {
          const c = SERIES_COLOURS[i % SERIES_COLOURS.length];
          const last = s.points[s.points.length - 1];
          return (
            <g key={s.name}>
              <polyline fill="none" stroke={c} strokeWidth="3" strokeLinejoin="round" points={s.points.map((p) => `${x(p.t)},${y(p.v)}`).join(' ')} />
              {s.points.length <= 40 && s.points.map((p, j) => <circle key={j} cx={x(p.t)} cy={y(p.v)} r="4" fill={c} />)}
              {last && (
                <text x={x(last.t) > W - 80 ? x(last.t) - 6 : x(last.t) + 6} y={Math.max(16, y(last.v) - 8)} textAnchor={x(last.t) > W - 80 ? 'end' : 'start'} fontSize="15" fontWeight="700" fill={c}>{label(last.v)}</text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function Heading({ text, colour }: { text?: string; colour: string }) {
  if (!text) return null;
  return <div style={{ fontWeight: 700, color: colour, fontSize: '0.8em', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>{text}</div>;
}

function Block({ b, colour, height }: { b: SlideBlock; colour: string; height: number }) {
  switch (b.kind) {
    case 'chart':
      return <ChartView heading={b.heading} unit={b.unit} series={b.series} band={b.band} height={height} colour={colour} />;
    case 'photos': {
      const cols = Math.min(3, Math.max(1, b.photos.length));
      const rows = Math.ceil(b.photos.length / cols);
      const imgH = Math.max(80, Math.floor((height - (b.heading ? 34 : 0) - rows * 34) / rows));
      return (
        <div>
          <Heading text={b.heading} colour={colour} />
          <div data-testid="slide-photos" style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 16 }}>
            {b.photos.map((p, i) => (
              <figure key={i} style={{ margin: 0, minWidth: 0 }}>
                <img src={p.src} alt={p.caption || 'Clinical photograph'} style={{ width: '100%', height: imgH, objectFit: 'contain', background: '#f2f4f7', borderRadius: 8, display: 'block' }} />
                <figcaption style={{ fontSize: 15, color: '#475467', marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      );
    }
    case 'callout': {
      const t = TONE[b.tone];
      return <div data-testid={`callout-${b.tone}`} style={{ background: t.bg, borderLeft: `10px solid ${t.border}`, color: t.text, padding: '14px 22px', borderRadius: 10, fontWeight: 600 }}>{b.text}</div>;
    }
    case 'bullets':
      return (
        <div>
          <Heading text={b.heading} colour={colour} />
          <ul style={{ margin: 0, paddingLeft: '1.2em', lineHeight: 1.32, listStyle: 'disc' }}>
            {b.items.map((x, i) => <li key={i} style={{ marginBottom: '0.3em', whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{x}</li>)}
          </ul>
        </div>
      );
    case 'steps':
      return (
        <div>
          <Heading text={b.heading} colour={colour} />
          <ol style={{ margin: 0, padding: 0, listStyle: 'none', lineHeight: 1.3 }}>
            {b.items.map((x, i) => (
              <li key={i} style={{ display: 'flex', gap: 14, marginBottom: '0.35em', alignItems: 'flex-start' }}>
                <span style={{ flex: '0 0 auto', width: '1.5em', height: '1.5em', borderRadius: '50%', background: colour, color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75em', fontWeight: 700 }}>{i + 1}</span>
                <span style={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{x}</span>
              </li>
            ))}
          </ol>
        </div>
      );
    case 'kv':
      return (
        <div>
          <Heading text={b.heading} colour={colour} />
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <tbody>
              {b.rows.map(([k, v], i) => (
                <tr key={i} style={{ borderBottom: '1px solid #eaecf0' }}>
                  <th style={{ textAlign: 'left', verticalAlign: 'top', padding: '0.3em 1em 0.3em 0', color: '#475467', fontWeight: 600, width: '30%' }}>{k}</th>
                  <td style={{ padding: '0.3em 0', whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'table':
      return (
        <div>
          <Heading text={b.heading} colour={colour} />
          <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.85em', tableLayout: 'fixed' }}>
            <thead>
              <tr>{b.head.map((h, i) => <th key={i} style={{ textAlign: 'left', padding: '0.35em 0.5em', background: colour, color: '#fff', fontWeight: 600 }}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} style={{ background: i % 2 ? '#f9fafb' : '#fff' }}>
                  {r.map((c, j) => <td key={j} style={{ padding: '0.35em 0.5em', verticalAlign: 'top', borderBottom: '1px solid #eaecf0', overflowWrap: 'anywhere' }}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function SlideView({ slide, index, total, briefing }: { slide: Slide; index: number; total: number; briefing: Briefing }) {
  const colour = SECTION_COLOUR[slide.section] ?? '#0f3d5e';
  const bodyRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const charts = slide.blocks.filter((b) => b.kind === 'chart');
  const others = slide.blocks.filter((b) => b.kind !== 'chart');
  const textBlocks = others.filter((b) => b.kind !== 'photos');
  const chartH = charts.length ? Math.floor((BODY_H - 24 - (textBlocks.length ? 150 : 0)) / Math.ceil(charts.length / 2)) : 0;
  const photoH = BODY_H - 24 - (textBlocks.length ? 120 : 0) - (charts.length ? chartH : 0);

  // Start large; shrink until the body fits.
  useLayoutEffect(() => { setStep(0); }, [slide]);
  useLayoutEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    if (el.scrollHeight > el.clientHeight + 1 && step < FONT_STEPS.length - 1) setStep((s) => s + 1);
  }, [step, slide]);

  const isTitle = slide.section === 'title';
  return (
    <div data-testid="briefing-slide" data-slide-id={slide.id}
      style={{ width: STAGE_W, height: STAGE_H, background: '#fff', color: '#101828', fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif', position: 'relative', overflow: 'hidden' }}>
      <div style={{ height: HEAD_H, background: colour, color: '#fff', padding: `22px ${PAD_X}px 0`, boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 17, opacity: 0.85, textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
          <span>{isTitle ? (slide.subtitle ? '' : briefingKind(briefing)) : SECTION_LABEL[slide.section]}</span>
          {slide.draft && <span data-testid="slide-draft" style={{ background: '#fef0c7', color: '#93370d', borderRadius: 6, padding: '2px 10px', letterSpacing: '0.08em' }}>Draft: awaiting sign-off</span>}
        </div>
        <div style={{ fontSize: isTitle ? 44 : 38, fontWeight: 800, lineHeight: 1.15, marginTop: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{slide.title}</div>
        {slide.subtitle && <div style={{ fontSize: 19, opacity: 0.9, marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{slide.subtitle}</div>}
      </div>
      <div ref={bodyRef} data-testid="slide-body" data-font={FONT_STEPS[step]}
        style={{ height: BODY_H, padding: `20px ${PAD_X}px 4px`, boxSizing: 'border-box', overflow: 'hidden', fontSize: FONT_STEPS[step], display: 'flex', flexDirection: 'column', gap: 14 }}>
        {others.map((b, i) => <Block key={`o${i}`} b={b} colour={colour} height={photoH} />)}
        {charts.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: charts.length > 1 ? '1fr 1fr' : '1fr', gap: 28 }}>
            {charts.map((b, i) => <Block key={`c${i}`} b={b} colour={colour} height={chartH} />)}
          </div>
        )}
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: FOOT_H, borderTop: `4px solid ${colour}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `0 ${PAD_X}px`, fontSize: 15, color: '#475467', boxSizing: 'border-box' }}>
        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '75%' }}>{briefing.patientName} · {briefing.where}</span>
        <span style={{ fontVariantNumeric: 'tabular-nums' }}>{index + 1} / {total}</span>
      </div>
    </div>
  );
}
