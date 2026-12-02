/**
 * The app's one toaster: frosted cards that drop in from the top — centred on
 * phones (iOS), top-right on wider screens (macOS).
 *
 *   toast.loading('Saving…', { id })  →  toast.success('Saved', { id })
 *
 * turns the spinner into a drawn tick in place.
 */
import React from 'react';
import { resolveValue, useToaster, type Toast } from 'react-hot-toast';

const GUTTER = 8;
const DEFAULT_DURATION = 4000;
// A loading toast stays until it is updated by id; the cap only stops one that
// is never resolved from sitting on screen for ever.
const LOADING_CAP = 60_000;

function useWide(): boolean {
  const query = '(min-width: 640px)';
  const [wide, setWide] = React.useState(() => typeof window !== 'undefined' && !!window.matchMedia?.(query).matches);
  React.useEffect(() => {
    const mq = window.matchMedia?.(query);
    if (!mq) return;
    const on = () => setWide(mq.matches);
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, []);
  return wide;
}

function ToastIcon({ t }: { t: Toast }) {
  if (t.icon !== undefined) return t.icon ? <span className="fx-toast-emoji">{t.icon}</span> : null;
  if (t.type === 'loading') return <span className="fx-toast-icon fx-toast-spinner" aria-hidden="true" />;
  if (t.type === 'success') {
    return (
      <span key="ok" className="fx-toast-icon fx-toast-badge" style={{ background: '#10B981' }} aria-hidden="true">
        <svg viewBox="0 0 16 16" width="12" height="12"><path className="fx-draw" d="M3.5 8.5l3 3 6-7" /></svg>
      </span>
    );
  }
  if (t.type === 'error') {
    return (
      <span key="err" className="fx-toast-icon fx-toast-badge" style={{ background: '#EF4444' }} aria-hidden="true">
        <svg viewBox="0 0 16 16" width="12" height="12"><path className="fx-draw" d="M4.5 4.5l7 7M11.5 4.5l-7 7" /></svg>
      </span>
    );
  }
  return null;
}

export function MotionToaster() {
  const wide = useWide();
  const { toasts, handlers } = useToaster({ duration: DEFAULT_DURATION, loading: { duration: LOADING_CAP } });
  const { startPause, endPause, calculateOffset, updateHeight } = handlers;

  return (
    <div
      className={`fx-toaster ${wide ? 'fx-toaster-right' : 'fx-toaster-centre'}`}
      onMouseEnter={startPause}
      onMouseLeave={endPause}
    >
      {toasts.map((t) => {
        const offset = calculateOffset(t, { reverseOrder: false, gutter: GUTTER });
        const measured = t.height !== undefined;
        return (
          <div
            key={t.id}
            ref={(el) => {
              if (el && !t.height) updateHeight(t.id, el.getBoundingClientRect().height);
            }}
            className="fx-toast-slot"
            style={{ transform: `translateY(${offset}px)`, zIndex: t.visible ? 9999 : 9998 }}
          >
            <div
              role={t.ariaProps.role}
              aria-live={t.ariaProps['aria-live']}
              className={[
                'fx-toast',
                t.type === 'error' ? 'fx-toast-error' : '',
                !measured ? 'fx-toast-unmeasured' : t.visible ? 'fx-toast-in' : 'fx-toast-out',
                t.className ?? '',
              ].join(' ')}
              style={t.style}
            >
              <ToastIcon t={t} />
              <div className="fx-toast-message">{resolveValue(t.message, t)}</div>
              {t.type === 'loading' && <span className="fx-toast-sweep" aria-hidden="true" />}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default MotionToaster;
