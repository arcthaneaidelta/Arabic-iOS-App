import React, { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ShieldCheck,
  PlaySquare,
  Timer,
  Users,
  HeartHandshake,
  BarChart3,
  Sparkles,
  Settings,
  Bell,
  Globe,
  ShieldAlert,
  MoreHorizontal,
  ExternalLink,
  X,
  User,
} from 'lucide-react';
import { useSakina } from '../../context/SakinaContext';
import { SakinaLogo } from '../ui/SakinaPrimitives';

export const AppLayout: React.FC = () => {
  const { state, t, toggleLanguage, setRole, showToast } = useSakina();
  const location = useLocation();
  const navigate = useNavigate();
  const [moreSheetOpen, setMoreSheetOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  const navItems = [
    { path: '/app/dashboard', ar: 'الرئيسية', en: 'Overview', icon: LayoutDashboard },
    { path: '/app/protection', ar: 'حماية المواقع', en: 'Protection', icon: ShieldCheck },
    { path: '/app/distraction-control', ar: 'المحتوى القصير', en: 'Distraction Control', icon: PlaySquare },
    { path: '/app/focus', ar: 'وضع التركيز', en: 'Focus Mode', icon: Timer },
    { path: '/app/family', ar: 'العائلة', en: 'Family', icon: Users },
    { path: '/app/accountability', ar: 'شريك المساءلة', en: 'Accountability', icon: HeartHandshake },
    { path: '/app/reports', ar: 'التقارير', en: 'Reports', icon: BarChart3 },
    { path: '/app/integrity', ar: 'سلامة الحماية', en: 'Safeguards', icon: ShieldAlert },
    { path: '/app/companion', ar: 'رفيق سكينة', en: 'AI Companion', icon: Sparkles },
    { path: '/app/settings', ar: 'الإعدادات', en: 'Settings', icon: Settings },
  ];

  const currentNav = navItems.find((n) => location.pathname.startsWith(n.path));
  const pageTitle =
    location.pathname.startsWith('/app/notifications')
      ? t('مركز الإشعارات', 'Notifications')
      : currentNav
      ? t(currentNav.ar, currentNav.en)
      : t('لوحة سكينة', 'Sakina');

  const mobileTabs = [
    { path: '/app/dashboard', ar: 'الرئيسية', en: 'Home', icon: LayoutDashboard },
    { path: '/app/protection', ar: 'الحماية', en: 'Protect', icon: ShieldCheck },
    { path: '/app/focus', ar: 'التركيز', en: 'Focus', icon: Timer },
    { path: '/app/family', ar: 'العائلة', en: 'Family', icon: Users },
  ];

  const moreItems = navItems.filter(
    (item) => !['/app/dashboard', '/app/protection', '/app/focus', '/app/family'].includes(item.path)
  );

  const handleToggleRole = () => {
    const next = state.role === 'personal' ? 'parent' : 'personal';
    setRole(next);
    showToast(
      next === 'parent'
        ? t('تم التبديل إلى وضع ولي الأمر والعائلة.', 'Switched to Parent & Family mode.')
        : t('تم التبديل إلى الوضع الشخصي.', 'Switched to Personal mode.')
    );
  };

  return (
    <div className="min-h-screen bg-app-main text-app-primary flex">
      {/* Luxury Obsidian-Emerald Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 xl:w-72 shrink-0 bg-[#0A1612] text-white border-e border-white/10 sticky top-0 h-screen">
        <div className="px-6 py-6 flex items-center justify-between border-b border-white/10">
          <button type="button" onClick={() => navigate('/')} className="cursor-pointer">
            <SakinaLogo light />
          </button>
        </div>

        {/* Role Switcher Pill */}
        <div className="px-4 pt-5">
          <div className="p-1 rounded-xl bg-white/8 border border-white/10 grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => state.role !== 'personal' && handleToggleRole()}
              className={`py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                state.role === 'personal'
                  ? 'bg-[#DFBA72] text-[#0A1612] shadow-sm'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {t('شخصي', 'Personal')}
            </button>
            <button
              type="button"
              onClick={() => state.role !== 'parent' && handleToggleRole()}
              className={`py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                state.role === 'parent'
                  ? 'bg-[#DFBA72] text-[#0A1612] shadow-sm'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {t('ولي أمر', 'Parent')}
            </button>
          </div>
        </div>

        {/* Sidebar Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="App navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#174A38] text-white shadow-sm border border-[#3BB287]/25'
                      : 'text-white/70 hover:bg-white/6 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{t(item.ar, item.en)}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Back to Public Website */}
        <div className="p-4 border-t border-white/10">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/6 border border-white/10 text-xs font-semibold text-white/80 hover:text-white hover:bg-white/12 transition-colors cursor-pointer"
          >
            <span>{t('العودة للموقع العام', 'Public Website')}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Crisp Top Header */}
        <header className="sticky top-0 z-30 bg-app-surface/92 backdrop-blur-md border-b border-app px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="lg:hidden">
              <button type="button" onClick={() => navigate('/app/dashboard')} className="cursor-pointer">
                <SakinaLogo compact />
              </button>
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-app-primary truncate">{pageTitle}</h1>
              <p className="text-[11px] text-app-muted hidden sm:block">
                {state.role === 'parent'
                  ? t('وضع ولي الأمر — إدارة حماية العائلة', 'Parent Mode — Family Safety Workspace')
                  : t('الوضع الشخصي — توازنك الرقمي اليوم', 'Personal Mode — Your Daily Wellbeing')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-app bg-app-main text-xs font-semibold text-app-primary hover:border-[#0F3D2E]/40 transition-colors cursor-pointer"
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5 text-[#0F3D2E] dark:text-[#74B49B]" />
              <span className="hidden sm:inline">{state.language === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/app/notifications')}
              className="relative p-2.5 rounded-xl border border-app bg-app-main text-app-primary hover:border-[#0F3D2E]/40 transition-colors cursor-pointer"
              aria-label={t('الإشعارات', 'Notifications')}
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -end-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#C2413B] text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileMenuOpen((v) => !v)}
                className="flex items-center gap-2 ps-1.5 pe-3 py-1.5 rounded-xl border border-app bg-app-main hover:border-[#0F3D2E]/40 transition-colors cursor-pointer"
              >
                <span className="w-7 h-7 rounded-lg bg-[#0F3D2E] text-white text-xs font-bold flex items-center justify-center">
                  أح
                </span>
                <span className="hidden sm:inline text-xs font-semibold text-app-primary">
                  {t(state.userNameAr, state.userNameEn)}
                </span>
              </button>

              {profileMenuOpen && (
                <div
                  className="absolute end-0 mt-2 w-56 rounded-2xl bg-app-surface border border-app shadow-luxury p-2 z-50 space-y-1"
                  onMouseLeave={() => setProfileMenuOpen(false)}
                >
                  <div className="px-3 py-2 border-b border-app">
                    <p className="text-sm font-bold text-app-primary">{t(state.userNameAr, state.userNameEn)}</p>
                    <p className="text-xs text-app-muted">{state.userEmail}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      handleToggleRole();
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-app-primary hover:bg-app-subtle cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5 text-[#0F3D2E] dark:text-[#74B49B]" />
                    <span>
                      {state.role === 'personal'
                        ? t('التبديل إلى وضع ولي الأمر', 'Switch to Parent Mode')
                        : t('التبديل إلى الوضع الشخصي', 'Switch to Personal Mode')}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      navigate('/app/settings');
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-app-primary hover:bg-app-subtle cursor-pointer"
                  >
                    <Settings className="w-3.5 h-3.5 text-[#0F3D2E] dark:text-[#74B49B]" />
                    <span>{t('الإعدادات والتخصيص', 'Settings')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setProfileMenuOpen(false);
                      navigate('/');
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-app-secondary hover:bg-app-main cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{t('الموقع العام لسكينة', 'Public Website')}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Workspace */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 pb-28 lg:pb-10 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Persistent Mobile Companion Pill */}
      {!location.pathname.startsWith('/app/companion') && (
        <button
          type="button"
          onClick={() => navigate('/app/companion')}
          aria-label={t('رفيق سكينة', 'Sakina Companion')}
          className="lg:hidden fixed bottom-20 end-4 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0A1612] text-white text-xs font-semibold shadow-luxury border border-white/15 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#DFBA72]" />
          <span>{t('رفيق سكينة', 'Companion')}</span>
        </button>
      )}

      {/* Mobile Bottom Nav */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-app-surface/95 backdrop-blur-md border-t border-app px-2 pt-2 pb-safe"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-5 gap-1">
          {mobileTabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <NavLink
                key={tab.path}
                to={tab.path}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-semibold transition-colors ${
                    isActive
                      ? 'text-[#0F3D2E] dark:text-[#74B49B] bg-app-subtle'
                      : 'text-app-muted'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{t(tab.ar, tab.en)}</span>
              </NavLink>
            );
          })}
          <button
            type="button"
            onClick={() => setMoreSheetOpen(true)}
            className="flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-[11px] font-semibold text-app-muted hover:text-app-primary cursor-pointer"
          >
            <MoreHorizontal className="w-5 h-5" />
            <span>{t('المزيد', 'More')}</span>
          </button>
        </div>
      </nav>

      {/* Mobile More Bottom Sheet */}
      {moreSheetOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-[#07100D]/60 backdrop-blur-xs flex items-end"
          onClick={() => setMoreSheetOpen(false)}
        >
          <div
            className="w-full rounded-t-3xl bg-app-surface border-t border-app p-5 pb-8 space-y-4 max-h-[82vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-app-primary">{t('المزيد من سكينة', 'More in Sakina')}</h3>
              <button
                type="button"
                onClick={() => setMoreSheetOpen(false)}
                className="p-2 rounded-xl hover:bg-app-main"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-1 rounded-xl bg-app-main border border-app grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => state.role !== 'personal' && handleToggleRole()}
                className={`py-2 rounded-lg text-xs font-semibold ${
                  state.role === 'personal' ? 'bg-[#0F3D2E] text-white' : 'text-app-secondary'
                }`}
              >
                {t('الوضع الشخصي', 'Personal Mode')}
              </button>
              <button
                type="button"
                onClick={() => state.role !== 'parent' && handleToggleRole()}
                className={`py-2 rounded-lg text-xs font-semibold ${
                  state.role === 'parent' ? 'bg-[#0F3D2E] text-white' : 'text-app-secondary'
                }`}
              >
                {t('وضع ولي الأمر', 'Parent Mode')}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {moreItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => {
                      setMoreSheetOpen(false);
                      navigate(item.path);
                    }}
                    className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-app-main border border-app text-start text-sm font-semibold text-app-primary"
                  >
                    <Icon className="w-4 h-4 text-[#0F3D2E] dark:text-[#74B49B] shrink-0" />
                    <span className="truncate">{t(item.ar, item.en)}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setMoreSheetOpen(false);
                navigate('/');
              }}
              className="w-full py-3 rounded-xl border border-app text-xs font-semibold text-app-secondary"
            >
              {t('العودة إلى الموقع العام', 'Return to Public Website')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
