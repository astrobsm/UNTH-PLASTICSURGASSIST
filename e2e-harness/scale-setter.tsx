/**
 * Test-only page: the graft/donor tracer in its scale-only mode over a
 * synthetic photograph with a ruler. The scale it hands back is exposed on
 * window.__scaleOut for the spec to read.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { RegionTracer } from '../src/components/wound/RegionTracer';

const W = 1200, H = 900;
const c = document.createElement('canvas');
c.width = W; c.height = H;
const g = c.getContext('2d')!;
g.fillStyle = '#e8c4a8'; g.fillRect(0, 0, W, H);
g.fillStyle = '#fff'; g.fillRect(100, 700, 1000, 60);            // ruler
g.strokeStyle = '#000'; g.lineWidth = 3;
for (let i = 0; i <= 10; i++) { g.beginPath(); g.moveTo(100 + i * 100, 700); g.lineTo(100 + i * 100, 740); g.stroke(); }
const url = c.toDataURL('image/png');

declare global { interface Window { __scaleOut?: unknown } }

function App() {
  const [out, setOut] = React.useState<{ s: number; cm: number } | 'cancelled' | null>(null);
  if (out) {
    window.__scaleOut = out;
    return <pre data-testid="scale-out">{JSON.stringify(out)}</pre>;
  }
  return (
    <RegionTracer
      imageUrl={url}
      purpose="scale"
      siteRole="donor"
      onCancel={() => setOut('cancelled')}
      onScale={(s, cm) => setOut({ s, cm })}
    />
  );
}

createRoot(document.getElementById('root')!).render(<App />);
