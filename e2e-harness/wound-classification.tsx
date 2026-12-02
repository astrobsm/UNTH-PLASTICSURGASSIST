/** Test-only page: the shared acute/chronic wound picker and the cause list that follows it. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { WoundClassificationSelect } from '../src/components/wound/WoundClassificationSelect';
import { TaxonomySelect } from '../src/components/wound/TaxonomySelect';
import { chronicityOf, etiologiesFor, etiologyStillApplies } from '../src/data/woundTaxonomy';

function App() {
  const initial = new URLSearchParams(location.search).get('v') ?? '';
  const [v, setV] = React.useState(initial);
  const [cause, setCause] = React.useState('');
  const [cls, setCls] = React.useState(() => chronicityOf(initial));
  const groups = React.useMemo(() => etiologiesFor(cls), [cls]);
  return (
    <div className="p-4 max-w-md space-y-3">
      <WoundClassificationSelect
        value={v}
        onChange={(x, c) => { setV(x); setCls(c); if (!etiologyStillApplies(cause, c)) setCause(''); }}
        required
      />
      <TaxonomySelect id="cause" groups={groups} value={cause} onChange={setCause} placeholder="Select the cause…" otherPlaceholder="Describe the cause" />
      <output data-testid="out">{v}</output>
      <output data-testid="cause">{cause}</output>
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<App />);
