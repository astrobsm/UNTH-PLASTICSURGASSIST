import { ReactNode, useState, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HistoryNav } from './HistoryNav';
import {
  FlaskConical,
  ClipboardCheck,
  Scissors,
  User,
  LogOut,
  Bell,
  Activity,
  FileText,
  FolderOpen,
  UserCog,
  BedDouble,
  Droplet,
  BookOpenCheck,
  Footprints,
  Flame,
  HeartPulse,
  ChevronLeft,
  ChevronRight,
  X,
  Syringe,
  Bug,
  Armchair,
  Presentation,
  Pill,
  Brain,
  Wine,
  Waves,
  Search,
  BarChart3,
  ShieldAlert
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { canAccess } from '../config/routeAccess';
import { MENU_FOOTER, visibleHubs, hubForPath, type HubId, type MenuItem, type VisibleHub } from '../config/menu';
import SyncStatusIndicator from './SyncStatusIndicator';
import ScansTray from './scans/ScansTray';
import { HeaderCheckForUpdates } from './SWUpdateBanner';
import { OfflineSearchModal } from './OfflineSearchModal';

interface LayoutProps {
  children: ReactNode;
}

// The menu: five groups (Today, Patients, Ward Rounds, Clinic, Training &
// Presentations) and the screens inside each — see config/menu.ts. What each
// role sees is filtered through config/routeAccess, the same table the router
// gates on, so the menu never offers a screen that would bounce the user back.

// Patient-specific actions — shown as dropdown when a patient is selected
export const patientActions = [
  { name: 'Admission & Discharge', href: '/admission-discharge', icon: BedDouble },
  { name: 'Treatment Planning', href: '/treatment-plan-manager', icon: Activity },
  { name: 'Patient Summaries', href: '/patient-summaries', icon: FileText },
  { name: 'Paperwork', href: '/paperwork', icon: FolderOpen },
  { name: 'MDT', href: '/mdt', icon: UserCog },
  { name: 'Referral Reports', href: '/reports/referrals', icon: BarChart3 },
  // Kept at /booking-register: the address keys this patient's surgery records
  // and redirects to Clinic Appointments → Surgery Booking.
  { name: 'Surgery Booking', href: '/booking-register', icon: ClipboardCheck },
  { name: 'Procedures', href: '/procedures', icon: Scissors },
  { name: 'Pre-Surgical Conference', href: '/pre-surgical-conference', icon: Presentation },
  { name: 'Blood Transfusion', href: '/blood-transfusion', icon: Droplet },
  { name: 'Ward Rounds', href: '/ward-rounds', icon: Activity },
  { name: 'AI Medical Scribe', href: '/ai-scribe', icon: Brain },
  { name: 'Limb Salvage', href: '/limb-salvage', icon: Footprints },
  { name: 'Burn Care', href: '/burn-care', icon: Flame },
  { name: 'Wound Care', href: '/wound-care', icon: HeartPulse },
  { name: 'Keloid Care', href: '/keloid-care', icon: Syringe },
  { name: 'Sickle Cell Ulcer', href: '/sickle-cell-ulcer', icon: HeartPulse },
  { name: 'Soft Tissue Infection', href: '/soft-tissue-infection', icon: Bug },
  { name: 'Pressure Sore', href: '/pressure-sore', icon: Armchair },
  { name: 'Lymphedema', href: '/lymphedema', icon: Waves },
  { name: 'Substance Detox', href: '/substance-detox', icon: Wine },
  { name: 'Labs', href: '/labs', icon: FlaskConical },
  { name: 'Risk Scores', href: '/risk-scores', icon: ShieldAlert },
  { name: 'Prescriptions', href: '/prescriptions', icon: Pill },
  { name: 'Patient Education', href: '/patient-education', icon: BookOpenCheck },
];

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const { user, logout } = useAuthStore();
  // Recomputed only when the role changes, not on every render. canAccess
  // filters every screen inside each group (visibleSections).
  const visibleNavigation = useMemo(() => visibleHubs(user?.role), [user?.role]);
  const visibleFooter = useMemo(() => MENU_FOOTER.filter((item) => canAccess(item.href, user?.role)), [user?.role]);
  // The group the user is working in: the one they last opened that holds
  // this page, so a screen listed in two groups keeps its group.
  const [lastHub, setLastHub] = useState<HubId | null>(() => (sessionStorage.getItem('menu.lastHub') as HubId) || null);
  const activeHub = hubForPath(location.pathname, lastHub, user?.role);
  useEffect(() => { if (activeHub) sessionStorage.setItem('menu.lastHub', activeHub); }, [activeHub]);
  // Groups opened by hand (the active group is always open).
  const [openHubs, setOpenHubs] = useState<Set<HubId>>(new Set());
  const toggleHub = (id: HubId) => setOpenHubs((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  // Mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Desktop sidebar collapse state
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const saved = localStorage.getItem('sidebar-collapsed');
    return saved ? JSON.parse(saved) : false;
  });

  // Global offline search modal
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('sidebar-collapsed', JSON.stringify(isCollapsed));
  }, [isCollapsed]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <div className="min-h-screen bg-sky-100">
      {/* Top Navigation */}
      <header className="bg-navy-900 shadow-lg border-b border-navy-700 sticky top-0 z-40">
        <div className="px-3 sm:px-4 lg:px-6">
          <div className="flex justify-between items-center h-14 sm:h-16">
            {/* Left side - Logo and hamburger */}
            <div className="flex items-center">
              {/* The menu button says MENU (owner's request): plainer than a hamburger icon. */}
              <button
                onClick={toggleMobileMenu}
                className="lg:hidden px-2.5 py-1.5 -ml-1 mr-2 rounded-md border border-sky-400/60 text-xs font-bold tracking-wider text-sky-100 hover:text-white hover:bg-navy-700 focus:outline-none focus:ring-2 focus:ring-sky-400"
                aria-label="Open menu"
              >
                MENU
              </button>

              {/* Back and Forward — on every page */}
              <HistoryNav />

              <div className="flex items-center space-x-2 sm:space-x-3">
                <img
                  src="/logo.png"
                  alt="Plastic Surgery Logo"
                  className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                />
                <div className="text-left">
                  <h1 className="text-sm sm:text-xl font-semibold text-white leading-tight">
                    <span className="hidden sm:inline">Plastic Surgery Assistant</span>
                    <span className="hidden min-[420px]:inline sm:hidden whitespace-nowrap">PS Assistant</span>
                  </h1>
                  <p className="text-xs text-sky-300 hidden sm:block">Clinical Management</p>
                </div>
              </div>
            </div>

            {/* Right side - User actions */}
            <div className="flex items-center space-x-1 sm:space-x-4">
              {/* Global Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-sky-300 hover:text-white rounded-full hover:bg-navy-700"
                title="Search (offline)"
              >
                <Search className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>

              {/* Check for Updates */}
              <HeaderCheckForUpdates />

              {/* Sync Status */}
              <div className="hidden sm:block">
                <SyncStatusIndicator />
              </div>

              {/* Scanned documents waiting for the network or to be confirmed */}
              <ScansTray />

              {/* Notifications */}
              {/* Opens the notification centre. It was a button that did
                  nothing, with a permanent "unread" dot. */}
              <Link
                to="/notifications"
                className="relative p-2 text-sky-300 hover:text-white rounded-full hover:bg-navy-700"
                title="Notifications"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5 sm:h-6 sm:w-6" />
              </Link>

              {/* User info */}
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="hidden md:flex items-center space-x-2">
                  <User className="h-5 w-5 sm:h-6 sm:w-6 text-sky-300" />
                  <div className="text-sm">
                    <p className="font-medium text-white truncate max-w-[100px] lg:max-w-none">
                      {user?.name}
                    </p>
                    <p className="text-sky-400 capitalize text-xs">{user?.role?.replace('_', ' ')}</p>
                  </div>
                </div>

                <button
                  onClick={logout}
                  className="p-2 text-sky-300 hover:text-white rounded-full hover:bg-navy-700"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Mobile Navigation Overlay */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Mobile Navigation Drawer */}
        <nav
          className={`
            fixed top-0 left-0 bottom-0 w-72 max-w-[85vw] bg-navy-900 shadow-2xl z-50
            transform transition-transform duration-300 ease-in-out
            lg:hidden
            ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          `}
        >
          {/* Mobile nav header */}
          <div className="flex items-center justify-between p-4 border-b border-navy-700">
            <div className="flex items-center space-x-3">
              <img src="/logo.png" alt="Logo" className="w-8 h-8 object-contain" />
              <span className="font-semibold text-white">Menu</span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 rounded-md text-sky-300 hover:text-white hover:bg-navy-700"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Mobile user info */}
          <div className="p-4 border-b border-navy-700 bg-navy-800">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white font-semibold">
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-white truncate">{user?.name}</p>
                <p className="text-sm text-sky-400 capitalize">{user?.role?.replace('_', ' ')}</p>
              </div>
            </div>
          </div>

          {/* Mobile navigation links */}
          <div className="overflow-y-auto h-[calc(100vh-140px)] py-2 overscroll-contain">
            <MenuTree hubs={visibleNavigation} footer={visibleFooter} activeHub={activeHub} openHubs={openHubs}
              onToggle={toggleHub} onPickHub={setLastHub} pathname={location.pathname} variant="mobile" />
          </div>
        </nav>

        {/* Desktop Sidebar Navigation — Navy Blue */}
        <nav className={`hidden lg:block bg-navy-900 ${isCollapsed ? 'w-16' : 'w-64'} min-h-[calc(100vh-64px)] shadow-lg border-r border-navy-700 transition-all duration-300 relative flex-shrink-0`}>
          {/* Collapse Toggle Button */}
          <button
            onClick={toggleSidebar}
            className="absolute -right-3 top-6 bg-navy-700 border border-navy-600 rounded-full p-1 shadow-md hover:bg-navy-600 transition-colors z-10"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4 text-sky-300" />
            ) : (
              <ChevronLeft className="h-4 w-4 text-sky-300" />
            )}
          </button>

          <div className={`${isCollapsed ? 'px-2' : 'px-3'} py-6 space-y-1 overflow-y-auto max-h-[calc(100vh-100px)]`}>
            <MenuTree hubs={visibleNavigation} footer={visibleFooter} activeHub={activeHub} openHubs={openHubs}
              onToggle={toggleHub} onPickHub={setLastHub} pathname={location.pathname} variant={isCollapsed ? 'collapsed' : 'desktop'} />
          </div>
        </nav>

        {/* Main Content with watermark */}
        <main className="flex-1 min-w-0 overflow-x-hidden relative">
          {/* UNTH Logo Watermark */}
          <div
            className="fixed pointer-events-none -z-10"
            style={{
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '50vw',
              height: '50vh',
              opacity: 0.06,
              backgroundImage: 'url(/unth-logo.png)',
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
          />
          <div className="relative p-3 sm:p-4 lg:p-6">
            {children}
          </div>
        </main>
      </div>

      {/* Global Offline Search Modal */}
      <OfflineSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

const isAt = (href: string, pathname: string) => pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

/** The grouped menu: each group a link to its page; its screens listed beneath when open. */
function MenuTree({ hubs, footer, activeHub, openHubs, onToggle, onPickHub, pathname, variant }: {
  hubs: VisibleHub[]; footer: MenuItem[]; activeHub: HubId | null; openHubs: Set<HubId>;
  onToggle: (id: HubId) => void; onPickHub: (id: HubId) => void; pathname: string;
  variant: 'mobile' | 'desktop' | 'collapsed';
}) {
  const collapsed = variant === 'collapsed';
  const mobile = variant === 'mobile';
  return (
    <div className={mobile ? '' : 'space-y-1'}>
      {hubs.map(({ hub, sections }) => {
        const Icon = hub.icon;
        const active = activeHub === hub.id;
        const open = !collapsed && (active || openHubs.has(hub.id));
        const onHubPage = pathname === hub.href;
        return (
          <div key={hub.id} data-testid={`menu-hub-${hub.id}`}>
            <div className="flex items-stretch">
              <Link
                to={hub.href}
                onClick={() => onPickHub(hub.id)}
                title={collapsed ? hub.name : undefined}
                aria-current={onHubPage ? 'page' : undefined}
                className={`flex-1 flex items-center ${collapsed ? 'justify-center px-2' : mobile ? 'px-4' : 'px-3'} ${mobile ? 'py-3' : 'py-2.5'} ${mobile ? '' : 'rounded-lg'} text-sm font-semibold transition-colors
                  ${active ? 'bg-sky-600/20 text-sky-200' : 'text-gray-300 hover:bg-navy-700 hover:text-white'}
                  ${mobile ? `border-l-4 ${active ? 'border-sky-400' : 'border-transparent'}` : ''}`}
              >
                <Icon className={`${collapsed ? '' : 'mr-3'} h-5 w-5 flex-shrink-0`} />
                {!collapsed && <span className="truncate">{hub.name}</span>}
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
                          className={`block truncate rounded px-2 ${mobile ? 'py-2' : 'py-1'} text-[13px] ${here ? 'bg-sky-600/25 text-white' : 'text-gray-400 hover:bg-navy-700 hover:text-white'}`}>
                          {item.name}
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
