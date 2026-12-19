import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCheck,
  ShieldCheck,
  Timer,
  Users,
  HeartHandshake,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { useSakina } from '../context/SakinaContext';
import { Badge } from '../components/ui/SakinaPrimitives';

export const NotificationsPage: React.FC = () => {
  const { state, t, markNotificationRead, markAllNotificationsRead, showToast } = useSakina();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<string>('all');
  const isRtl = state.language === 'ar';

  const unreadCount = state.notifications.filter((n) => !n.read).length;
  const filtered =
    filter === 'all' ? state.notifications : state.notifications.filter((n) => n.category === filter);

  const iconFor = (cat: string) => {
    if (cat === 'protection') return <ShieldCheck className="w-4 h-4" />;
    if (cat === 'focus') return <Timer className="w-4 h-4" />;
    if (cat === 'family') return <Users className="w-4 h-4" />;
    if (cat === 'accountability') return <HeartHandshake className="w-4 h-4" />;
    return <Bell className="w-4 h-4" />;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-2xl font-semibold text-app-primary">{t('مركز الإشعارات', 'Notifications Center')}</h2>
            {unreadCount > 0 && <Badge tone="forest">{unreadCount} {t('جديد', 'unread')}</Badge>}
          </div>
          <p className="text-xs sm:text-sm text-app-secondary">
            {t('تابع تنبيهات الحماية وجلسات التركيز وتحديثات العائلة بهدوء.', 'Stay updated on protection, focus completions, and family check-ins.')}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            markAllNotificationsRead();
            showToast(t('تم تحديد جميع الإشعارات كمقروءة.', 'All notifications marked as read.'));
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-app bg-app-main text-xs sm:text-sm font-medium text-app-primary hover:border-[#244C3C]/40 cursor-pointer shrink-0"
        >
          <CheckCheck className="w-4 h-4 text-[#244C3C]" />
          <span>{t('تحديد الكل كمقروء', 'Mark all as read')}</span>
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', ar: 'الكل', en: 'All' },
          { id: 'protection', ar: 'الحماية', en: 'Protection' },
          { id: 'focus', ar: 'التركيز', en: 'Focus' },
          { id: 'family', ar: 'العائلة', en: 'Family' },
          { id: 'accountability', ar: 'المساءلة', en: 'Accountability' },
        ].map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setFilter(cat.id)}
            className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
              filter === cat.id
                ? 'bg-[#244C3C] text-[#FEFDF9] border-[#244C3C]'
                : 'bg-app-surface border-app text-app-secondary hover:border-[#244C3C]/35'
            }`}
          >
            {t(cat.ar, cat.en)}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filtered.map((n) => (
          <div
            key={n.id}
            className={`rounded-2xl border p-5 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              n.read
                ? 'bg-app-surface border-app'
                : 'bg-[#E9EEE6]/60 dark:bg-[#25302A]/80 border-[#244C3C]/30 shadow-sakina'
            }`}
          >
            <div className="flex items-start gap-3.5">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  n.read ? 'bg-app-main text-app-secondary' : 'bg-[#244C3C] text-[#FEFDF9]'
                }`}
              >
                {iconFor(n.category)}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-app-primary">{t(n.titleAr, n.titleEn)}</h3>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-[#244C3C]" />}
                </div>
                <p className="text-xs sm:text-sm text-app-secondary leading-relaxed">{t(n.bodyAr, n.bodyEn)}</p>
                <p className="text-[11px] text-app-muted">{t(n.timeAr, n.timeEn)}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {!n.read && (
                <button
                  type="button"
                  onClick={() => markNotificationRead(n.id)}
                  className="px-3 py-1.5 rounded-xl border border-app bg-app-surface text-xs font-medium text-app-secondary hover:text-app-primary cursor-pointer"
                >
                  {t('كمقروء', 'Mark read')}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  markNotificationRead(n.id);
                  navigate(n.route);
                }}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-xs font-medium cursor-pointer"
              >
                <span>{t('فتح', 'Open')}</span>
                {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="rounded-3xl bg-app-surface border border-app p-10 text-center text-sm text-app-muted">
            {t('لا توجد إشعارات ضمن هذه الفئة.', 'No notifications in this category.')}
          </div>
        )}
      </div>
    </div>
  );
};
