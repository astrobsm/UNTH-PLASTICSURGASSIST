/**
 * Test-only page (served by the Vite dev server, never built into the app):
 * MarginTracer over a synthetic 1200×900 photograph of known geometry —
 *   reference line 200 px  (100,100)→(300,100)
 *   wound           200×200 px at (500,400)
 *   slough patches  50×50 at (510,410) and (640,410)
 *   granulation     100×100 at (550,480)
 * The tracer's output is exposed on window.__traceOut for the spec to read.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { MarginTracer, type MarginTraceOutput } from '../src/components/wound/MarginTracer';

const W = 1200, H = 900;
const c = document.createElement('canvas');
c.width = W; c.height = H;
const g = c.getContext('2d')!;
g.fillStyle = '#e8c4a8'; g.fillRect(0, 0, W, H);                 // skin
g.strokeStyle = '#000'; g.lineWidth = 4;
g.beginPath(); g.moveTo(100, 100); g.lineTo(300, 100); g.stroke(); // reference
g.fillStyle = '#b91c1c'; g.fillRect(500, 400, 200, 200);          // wound bed
g.fillStyle = '#eab308'; g.fillRect(510, 410, 50, 50); g.fillRect(640, 410, 50, 50); // slough
g.fillStyle = '#7f1d1d'; g.fillRect(550, 480, 100, 100);          // granulation

declare global { interface Window { __traceOut?: unknown } }

function App() {
  const [done, setDone] = React.useState<MarginTraceOutput | null>(null);
  if (done) {
    const r = done.result;
    const out = {
      areaCm2: r.margin.areaCm2, perimeterCm: r.margin.perimeterCm, pixelsPerCm: done.trace.pixelsPerCm,
      granulation: r.tissues.granulation.finalPct, slough: r.tissues.slough.finalPct,
      necrotic: r.tissues.necrotic.finalPct, epithelial: r.tissues.epithelial.finalPct,
      bone: r.tissues.bone.finalPct, foreignBody: r.tissues.foreign_body.finalPct,
      patches: done.trace.patches.length, overlay: !!done.overlay, overlayWidth: done.overlayWidth,
    };
    window.__traceOut = out;
    return <pre data-testid="trace-out">{JSON.stringify(out, null, 2)}</pre>;
  }
  return <MarginTracer source={c} width={W} height={H} onCancel={() => { window.__traceOut = 'cancelled'; }} onDone={setDone} />;
}

createRoot(document.getElementById('root')!).render(<App />);
