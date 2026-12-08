import React from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, ChevronRight } from 'lucide-react';
import { useNewConsults } from '../services/newConsultsWatch';

/**
 * The Consults button at the top of every dashboard.
 *
 * Amber and blinking when consults have arrived since the user last opened the
 * Consults page; amber and still while consults are waiting to be
 * acknowledged; plain otherwise. The blink honours reduced-motion settings.
 */
const ConsultsButton: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { waiting, unseen } = useNewConsults();
  const tone = unseen > 0 ? 'new' : waiting > 0 ? 'waiting' : 'none';

  const base = 'group relative flex items-center gap-3 w-full rounded-xl px-4 py-3 sm:py-4 border-2 shadow-sm transition-colors focus:outline-none focus-visible:ring-4';
  const styles = {
    new: 'bg-amber-400 border-amber-500 text-amber-950 hover:bg-amber-300 focus-visible:ring-amber-200 motion-safe:animate-consult-blink',
    waiting: 'bg-amber-50 border-amber-400 text-amber-900 hover:bg-amber-100 focus-visible:ring-amber-200',
    none: 'bg-white border-primary-200 text-primary-800 hover:bg-primary-50 focus-visible:ring-primary-200',
  }[tone];

  const subtitle = unseen > 0
    ? `${unseen} new consult${unseen === 1 ? '' : 's'} — tap to view`
    : waiting > 0
      ? `${waiting} waiting to be acknowledged`
      : 'Received and sent consults';

  return (
    <Link
      to="/consults"
      data-testid="consults-button"
      data-state={tone}
      aria-label={`Consults. ${subtitle}`}
      className={`${base} ${styles} ${className}`}
    >
      <span className={`flex items-center justify-center rounded-lg p-2 ${tone === 'new' ? 'bg-amber-600 text-white' : tone === 'waiting' ? 'bg-amber-200 text-amber-900' : 'bg-primary-100 text-primary-700'}`}>
        <Stethoscope className="h-6 w-6" aria-hidden="true" />
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-base sm:text-lg font-bold leading-tight">Consults</span>
        <span className="block text-xs sm:text-sm opacity-90 truncate">{subtitle}</span>
      </span>
      {waiting > 0 && (
        <span
          data-testid="consults-count"
          className={`min-w-[2rem] h-8 px-2 rounded-full flex items-center justify-center text-sm font-bold ${tone === 'new' ? 'bg-white text-amber-700' : 'bg-amber-500 text-white'}`}
        >
          {waiting}
        </span>
      )}
      <ChevronRight className="h-5 w-5 opacity-60 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
    </Link>
  );
};

export default ConsultsButton;
