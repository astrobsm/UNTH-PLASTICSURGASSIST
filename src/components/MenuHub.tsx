import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { hubById, visibleSections, type HubId, type MenuItem } from '../config/menu';

export const HubTile: React.FC<{ item: MenuItem }> = ({ item }) => {
  const Icon = item.icon;
  return (
    <Link to={item.href}
      className="group flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-3 hover:border-primary-400 hover:shadow-sm transition-colors">
      <span className="mt-0.5 rounded-lg bg-primary-50 p-2 text-primary-700 group-hover:bg-primary-100"><Icon className="w-5 h-5" /></span>
      <span className="flex-1 min-w-0">
        <span className="block font-semibold text-clinical-dark leading-tight">
          {item.name}{item.subtitle && <span className="font-normal text-gray-600"> / {item.subtitle}</span>}
        </span>
        <span className="block text-xs text-gray-600 mt-0.5">{item.description}</span>
      </span>
      <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-primary-500 mt-1 flex-shrink-0" />
    </Link>
  );
};

/**
 * The same group as a compact strip at the top of a page that already has its
 * own work (Today on the dashboard, Patients above the list): one row of
 * chips per section, folding away and remembering that it was folded.
 */
export const HubShortcuts: React.FC<{ hubId: HubId; title?: string }> = ({ hubId, title }) => {
  const role = useAuthStore((s) => s.user?.role);
  const hub = hubById(hubId);
  const sections = visibleSections(hub, role);
  const key = `hubShortcuts.${hubId}.open`;
  const [open, setOpen] = React.useState(() => localStorage.getItem(key) !== '0');
  const toggle = () => setOpen((o) => { localStorage.setItem(key, o ? '0' : '1'); return !o; });
  if (!sections.length) return null;
  return (
    <div className="card p-3 sm:p-4" data-testid={`hub-shortcuts-${hub.id}`}>
      <button type="button" onClick={toggle} aria-expanded={open}
        className="w-full flex items-center justify-between text-left">
        <span className="text-sm font-semibold text-clinical-dark">{title || `${hub.name} — tools`}</span>
        <span className="text-xs text-primary-700">{open ? 'Hide' : 'Show'}</span>
      </button>
      {open && (
        <div className="mt-2 space-y-2">
          {sections.map((section) => (
            <div key={section.title}>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">{section.title}</p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link key={item.href} to={item.href} title={item.description}
                      className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-800 hover:border-primary-400 hover:text-primary-800">
                      <Icon className="w-4 h-4 text-primary-600" />{item.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
