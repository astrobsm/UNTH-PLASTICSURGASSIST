/**
 * The grouped side menu (moved out of Layout so it can be tested on its own):
 * five groups, each a link to its page, with its screens listed beneath when
 * open; and the count badge on a screen (e.g. items waiting on Approvals),
 * which shows on its group while the group is closed.
 */
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { HubId, MenuItem, VisibleHub } from '../config/menu';
import { badgeText } from '../services/approvalCount';

const routeOfHref = (href: string) => href.split('?')[0].replace(/^\//, '').replace(/\//g, '-') || 'home';
const isAt = (href: string, pathname: string) => pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

/** A count pill on a menu entry (e.g. items waiting on Approvals); nothing when 0. */
export function MenuBadge({ count, testId, dot = false }: { count: number; testId: string; dot?: boolean }) {
  if (!count) return null;
  const label = `${count} waiting`;
  return dot
    ? <span data-testid={testId} aria-label={label} title={label} className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full bg-amber-400" />
    : <span data-testid={testId} aria-label={label} className="ml-auto pl-2 flex-shrink-0"><span className="inline-block min-w-[1.25rem] px-1.5 rounded-full bg-amber-500 text-white text-[11px] font-semibold leading-5 text-center">{badgeText(count)}</span></span>;
}

/** The grouped menu: each group a link to its page; its screens listed beneath when open. */
export function MenuTree({ hubs, footer, activeHub, openHubs, onToggle, onPickHub, pathname, variant, badges = {} }: {
  hubs: VisibleHub[]; footer: MenuItem[]; activeHub: HubId | null; openHubs: Set<HubId>;
  onToggle: (id: HubId) => void; onPickHub: (id: HubId) => void; pathname: string;
  variant: 'mobile' | 'desktop' | 'collapsed';
  /** Count per screen href (e.g. '/approvals'); shown on the screen, and on its group when the group is closed. */
  badges?: Record<string, number>;
}) {
  const collapsed = variant === 'collapsed';
  const mobile = variant === 'mobile';
  const hubBadge = (sections: VisibleHub['sections']) =>
    [...new Set(sections.flatMap((sec) => sec.items.map((i) => i.href)))].reduce((n, href) => n + (badges[href] || 0), 0);
  return (
    <div className={mobile ? '' : 'space-y-1'}>
      {hubs.map(({ hub, sections }) => {
        const Icon = hub.icon;
        const active = activeHub === hub.id;
        const open = !collapsed && (active || openHubs.has(hub.id));
        const onHubPage = pathname === hub.href;
        const hubCount = open ? 0 : hubBadge(sections);
        return (
          <div key={hub.id} data-testid={`menu-hub-${hub.id}`}>
            <div className="flex items-stretch">
              <Link
                to={hub.href}
                onClick={() => onPickHub(hub.id)}
                title={collapsed ? hub.name : undefined}
                aria-current={onHubPage ? 'page' : undefined}
                className={`relative flex-1 flex items-center ${collapsed ? 'justify-center px-2' : mobile ? 'px-4' : 'px-3'} ${mobile ? 'py-3' : 'py-2.5'} ${mobile ? '' : 'rounded-lg'} text-sm font-semibold transition-colors
                  ${active ? 'bg-sky-600/20 text-sky-200' : 'text-gray-300 hover:bg-navy-700 hover:text-white'}
                  ${mobile ? `border-l-4 ${active ? 'border-sky-400' : 'border-transparent'}` : ''}`}
              >
                <Icon className={`${collapsed ? '' : 'mr-3'} h-5 w-5 flex-shrink-0`} />
                {!collapsed && <span className="truncate">{hub.name}</span>}
                <MenuBadge count={hubCount} testId={`menu-badge-hub-${hub.id}`} dot={collapsed} />
              </Link>
              {!collapsed && sections.length > 0 && (
                <button type="button" onClick={() => onToggle(hub.id)} aria-expanded={open}
                  aria-label={`${open ? 'Hide' : 'Show'} ${hub.name} screens`} disabled={active}
                  className="px-2 text-gray-400 hover:text-white disabled:opacity-40">
                  <ChevronRight className={`h-4 w-4 transition-transform ${open ? 'rotate-90' : ''}`} />
                </button>
              )}
            </div>
            {open && (
              <div className={`${mobile ? 'pl-9 pr-3 pb-2' : 'pl-8 pr-1 pb-1'} space-y-0.5`}>
                {sections.map((section) => (
                  <div key={section.title}>
                    <p className="pt-1.5 pb-0.5 text-[10px] font-semibold uppercase tracking-wider text-sky-500/80 truncate">{section.title}</p>
                    {section.items.map((item) => {
                      const here = isAt(item.href, pathname) && active;
                      return (
                        <Link key={`${section.title}-${item.href}`} to={item.href} onClick={() => onPickHub(hub.id)}
                          aria-current={here ? 'page' : undefined}
                          className={`flex items-center rounded px-2 ${mobile ? 'py-2' : 'py-1'} text-[13px] ${here ? 'bg-sky-600/25 text-white' : 'text-gray-400 hover:bg-navy-700 hover:text-white'}`}>
                          <span className="truncate">{item.name}</span>
                          <MenuBadge count={badges[item.href] || 0} testId={`menu-badge-${routeOfHref(item.href)}`} />
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
      {footer.length > 0 && (
        <div className={`${mobile ? 'mt-2 pt-2' : 'mt-4 pt-3'} border-t border-navy-700`}>
          {footer.map((item) => {
            const Icon = item.icon;
            const here = isAt(item.href, pathname);
            return (
              <Link key={item.href} to={item.href} title={collapsed ? item.name : undefined}
                className={`flex items-center ${collapsed ? 'justify-center px-2' : mobile ? 'px-4' : 'px-3'} py-2 ${mobile ? '' : 'rounded-lg'} text-xs font-medium ${here ? 'text-sky-200' : 'text-gray-400 hover:bg-navy-700 hover:text-white'}`}>
                <Icon className={`${collapsed ? '' : 'mr-3'} h-4 w-4 flex-shrink-0`} />
                {!collapsed && item.name}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
