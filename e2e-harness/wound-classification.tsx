/** Test-only page: the shared acute/chronic wound picker. The stored value is shown in #out. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { WoundClassificationSelect } from '../src/components/wound/WoundClassificationSelect';

function App() {
  const initial = new URLSearchParams(location.search).get('v') ?? '';
  const [v, setV] = React.useState(initial);
  return (
    <div className="p-4 max-w-md">
      <WoundClassificationSelect value={v} onChange={(x) => setV(x)} required />
      <output data-testid="out">{v}</output>
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<App />);
