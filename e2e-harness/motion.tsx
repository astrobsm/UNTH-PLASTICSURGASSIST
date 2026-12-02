/**
 * Test-only page for the motion system (served by the Vite dev server, never
 * built into the app): two routes inside PageTransition, a form in a Sheet,
 * the async button, toasts, skeletons and progress. Mount counts are kept on
 * window.__mounts so the spec can prove no page is ever mounted twice.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import '../src/index.css';
import '../src/components/motion/motion.css';
import {
  AsyncButton, MotionProvider, PageTransition, Sheet, SkeletonGroup, SkeletonRows, SkeletonText,
  TaskProgress, useActionStatus, useSheetClose,
} from '../src/components/motion';

declare global {
  interface Window {
    __mounts: Record<string, number>;
    __maxPages: number;
    __closed: number;
  }
}
window.__mounts = {};
window.__maxPages = 0;
window.__closed = 0;

function useMountCount(name: string) {
  React.useLayoutEffect(() => {
    window.__mounts[name] = (window.__mounts[name] ?? 0) + 1;
    const live = Object.values(window.__mounts).reduce((a, b) => a + b, 0);
    window.__maxPages = Math.max(window.__maxPages, live);
    return () => { window.__mounts[name] -= 1; };
  }, [name]);
}

function FormBody() {
  const close = useSheetClose();
  return (
    <div className="p-4 space-y-3">
      <label className="block text-sm">Note
        <input aria-label="Note" className="input mt-1" />
      </label>
      <div className="flex justify-end gap-2">
        <button type="button" className="btn-secondary" onClick={close}>Cancel</button>
      </div>
    </div>
  );
}

function Home() {
  useMountCount('home');
  const [form, setForm] = React.useState(false);
  const [plain, setPlain] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const action = useActionStatus();
  const [stage, setStage] = React.useState(0);
  const save = async (fail = false) => {
    setBusy(true);
    await new Promise((r) => setTimeout(r, 500));
    setBusy(false);
    fail ? action.error() : action.done();
  };
  return (
    <div className="p-4 space-y-4 max-w-3xl">
      <h1 className="text-xl font-semibold">Home</h1>
      <div className="grid grid-cols-2 gap-3">
        <Link to="/detail" data-testid="card" className="block rounded-xl bg-white p-4 shadow">Patient card</Link>
        <Link to="/detail" className="block rounded-xl bg-white p-4 shadow">Another card</Link>
      </div>
      <div className="flex flex-wrap gap-2">
        <button className="btn-primary" onClick={() => setForm(true)}>Open form</button>
        <button className="btn-secondary" onClick={() => setPlain(true)}>Open plain</button>
        <AsyncButton data-testid="save" className="btn-primary" busy={busy} status={action.status} onClick={() => save(false)}>Save note</AsyncButton>
        <AsyncButton data-testid="save-fail" className="btn-danger" busy={busy} status={action.status} onClick={() => save(true)}>Save (fails)</AsyncButton>
        <button className="btn-secondary" onClick={() => {
          toast.loading('Saving…', { id: 'job' });
          setTimeout(() => toast.success('Saved', { id: 'job' }), 600);
        }}>Toast job</button>
        <button className="btn-secondary" onClick={() => toast.error('Could not reach the server')}>Toast error</button>
        <button className="btn-secondary" onClick={() => setStage((s) => s + 1)}>Next stage</button>
      </div>
      <TaskProgress stages={['Uploading', 'Reading the results', 'Writing the summary']} stage={stage} />
      <TaskProgress label="Writing the summary" expectation="This usually takes 20–40 seconds" tone="purple" />
      <SkeletonGroup label="Loading patients…" className="rounded-xl bg-white p-4">
        <SkeletonText lines={2} />
        <SkeletonRows count={3} avatar />
      </SkeletonGroup>

      <Sheet open={form} onClose={() => { window.__closed += 1; setForm(false); }} title="Add a note" size="md">
        <FormBody />
      </Sheet>
      <Sheet open={plain} onClose={() => { window.__closed += 1; setPlain(false); }} label="Plain" size="sm">
        {(close) => (
          <div className="p-4">
            <p>Nothing to type here.</p>
            <button className="btn-secondary mt-3" onClick={close}>Close plain</button>
          </div>
        )}
      </Sheet>
    </div>
  );
}

function Detail() {
  useMountCount('detail');
  const navigate = useNavigate();
  return (
    <div className="p-4 space-y-3">
      <h1 className="text-xl font-semibold">Detail</h1>
      <button className="btn-secondary" onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}

function App() {
  return (
    <PageTransition>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail" element={<Detail />} />
      </Routes>
    </PageTransition>
  );
}

createRoot(document.getElementById('root')!).render(
  <BrowserRouter basename="/e2e-harness/motion.html">
    <MotionProvider>
      <App />
    </MotionProvider>
  </BrowserRouter>,
);
