import React from 'react';
import { useAuthStore } from '../store/authStore';
import { hubById, visibleSections, type HubId } from '../config/menu';
import { HubTile } from '../components/MenuHub';
import WardPatientsPanel from '../components/ward/WardPatientsPanel';

/**
 * A menu group's own page (Ward Rounds, Clinic, Training & Presentations):
 * every screen of the group as a tile, in the order the work is done, each
 * with one line on what it is for. Only screens the role may open are shown.
 */
export default function MenuHubPage({ hubId }: { hubId: HubId }) {
  const role = useAuthStore((s) => s.user?.role);
  const hub = hubById(hubId);
  const sections = visibleSections(hub, role);
  const Icon = hub.icon;

  return (
    <div className="space-y-5" data-testid={`hub-${hub.id}`}>
      <div className="page-header">
        <h1 className="page-title flex items-center gap-2"><Icon className="w-7 h-7 text-primary-600" /> {hub.name}</h1>
        <p className="page-subtitle">{hub.purpose}</p>
      </div>
      {hub.id === 'ward' && <WardPatientsPanel />}
      {sections.map((section, i) => (
        <section key={section.title} aria-labelledby={`hub-sec-${i}`}>
          <div className="mb-2">
            <h2 id={`hub-sec-${i}`} className="text-sm font-semibold uppercase tracking-wide text-gray-700">
              <span className="text-primary-600 mr-1">{i + 1}.</span>{section.title}
            </h2>
            {section.hint && <p className="text-xs text-gray-500">{section.hint}</p>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2">
            {section.items.map((item) => <HubTile key={`${section.title}-${item.href}`} item={item} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
