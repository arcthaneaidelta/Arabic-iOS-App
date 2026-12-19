import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Clock,
  PlaySquare,
  Timer,
  ShieldAlert,
  Sparkles,
  Users,
  HeartHandshake,
  BarChart3,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useSakina } from '../context/SakinaContext';
import { WELLBEING_CHART_DATA } from '../data/mockData';
import { Badge, formatMinutes } from '../components/ui/SakinaPrimitives';

export const DashboardPage: React.FC = () => {
  const { state, t } = useSakina();
  const navigate = useNavigate();
  const [range, setRange] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const isRtl = state.language === 'ar';

  const activeCategoriesCount = state.categories.filter((c) => c.enabled).length;
  const levelLabel =
    state.protectionLevel === 'strict'
      ? t('صارم', 'Strict')
      : state.protectionLevel === 'enhanced'
      ? t('مُعزّز', 'Enhanced')
      : t('متوازن', 'Balanced');

  const chartData = WELLBEING_CHART_DATA[range].map((d) => ({
    label: state.language === 'ar' ? d.labelAr : d.labelEn,
    screenMins: d.screenMins,
    focusMins: d.focusMins,
  }));

  return (
    <div className="space-y-6">
      {/* Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-app-primary tracking-tight">
            {t(`أهلًا بك، ${state.userNameAr}.`, `Welcome back, ${state.userNameEn}.`)}
          </h2>
          <p className="text-sm text-app-secondary mt-1">
            {state.role === 'parent'
              ? t(
                  'إليك ملخص حماية عائلتك ونشاط الأجهزة اليوم.',
                  'Here is a calm overview of your family’s digital protection today.'
                )
              : t(
                  'إليك نظرة سريعة على تجربتك الرقمية اليوم.',
                  'Here is a quick overview of your digital wellbeing today.'
                )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => navigate('/app/focus')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] transition-colors shadow-sakina cursor-pointer"
          >
            <Timer className="w-4 h-4" />
            <span>{t('ابدأ جلسة تركيز', 'Start Focus Session')}</span>
          </button>
        </div>
      </div>

      {/* Parent Mode Family Banner (shown when role === 'parent') */}
      {state.role === 'parent' && (
        <div className="rounded-3xl bg-[#E9EEE6]/80 dark:bg-[#25302A]/80 border border-[#244C3C]/20 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Users className="w-5 h-5 text-[#244C3C] dark:text-[#A8B6A0]" />
              <div>
                <h3 className="text-base font-semibold text-app-primary">
                  {t('ملخص أمان العائلة', 'Family Safety Overview')}
                </h3>
                <p className="text-xs text-app-secondary">
                  {t('جميع أجهزة الأبناء متصلة ومحمية حسب الإعدادات العمرية.', 'All children’s devices are protected under active age boundaries.')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app/family')}
              className="text-xs font-semibold text-[#244C3C] dark:text-[#E9EEE6] hover:underline cursor-pointer"
            >
              {t('إدارة أفراد العائلة', 'Manage Family')}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {state.familyMembers
              .filter((m) => m.role !== 'parent')
              .slice(0, 3)
              .map((member) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => navigate('/app/family')}
                  className="p-3.5 rounded-2xl bg-app-surface border border-app flex items-center gap-3 text-start hover:border-[#244C3C]/40 transition-colors cursor-pointer"
                >
                  <span
                    className="w-10 h-10 rounded-full text-[#FEFDF9] text-xs font-semibold flex items-center justify-center shrink-0"
                    style={{ backgroundColor: member.avatarTone }}
                  >
                    {member.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-app-primary truncate">{t(member.nameAr, member.nameEn)}</p>
                    <p className="text-[11px] text-app-muted truncate">
                      {formatMinutes(member.screenTimeMinutes, state.language)} •{' '}
                      {member.protectionLevel === 'strict'
                        ? t('صارم', 'Strict')
                        : member.protectionLevel === 'enhanced'
                        ? t('مُعزّز', 'Enhanced')
                        : t('متوازن', 'Balanced')}
                    </p>
                  </div>
                </button>
              ))}
          </div>
        </div>
      )}

      {/* Top Grid: Protection Status + Today's Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* A. Prominent Protection Status Card */}
        <div className="lg:col-span-5 rounded-3xl bg-[#244C3C] text-[#FEFDF9] p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-sakina-lg relative overflow-hidden">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#E9EEE6]/80">
                <span className="w-2 h-2 rounded-full bg-[#A8B6A0] animate-pulse" />
                {state.protectionActive
                  ? t('الحماية نشطة ومستقرة', 'Protection Active')
                  : t('الحماية متوقفة مؤقتًا', 'Protection Paused')}
              </span>
              <h3 className="text-2xl font-semibold">
                {t(`المستوى ${levelLabel}`, `${levelLabel} Level`)}
              </h3>
              <p className="text-xs text-[#E9EEE6]/80">
                {t(
                  `${activeCategoriesCount} فئات مفعّلة • آخر تحديث ${state.lastUpdatedAr}`,
                  `${activeCategoriesCount} filters active • Updated ${state.lastUpdatedEn}`
                )}
              </p>
            </div>

            {/* Restrained animated protective emblem */}
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 relative">
              <div className="absolute inset-0 rounded-2xl border border-[#B69B68]/40 animate-breathe" />
              <ShieldCheck className="w-7 h-7 text-[#E9DFCE]" />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">
            <button
              type="button"
              onClick={() => navigate('/app/protection')}
              className="text-xs font-medium text-[#FEFDF9] underline underline-offset-4 cursor-pointer"
            >
              {t('تخصيص الحماية والفئات', 'Customize protection')}
            </button>
            <button
              type="button"
              onClick={() => navigate('/app/integrity')}
              className="text-xs px-3 py-1.5 rounded-full bg-white/12 hover:bg-white/20 transition-colors cursor-pointer"
            >
              {t('فحص سلامة الحماية', 'Integrity Check')}
            </button>
          </div>
        </div>

        {/* B. Today's Digital Activity Stats */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          {[
            {
              icon: <Clock className="w-4 h-4 text-[#244C3C] dark:text-[#A8B6A0]" />,
              labelAr: 'إجمالي وقت الشاشة',
              labelEn: 'Total Screen Time',
              value: formatMinutes(state.screenTimeTodayMinutes, state.language),
              subAr: `الهدف: ${formatMinutes(state.dailyUsageGoalMinutes, 'ar')}`,
              subEn: `Goal: ${formatMinutes(state.dailyUsageGoalMinutes, 'en')}`,
              route: '/app/reports',
            },
            {
              icon: <PlaySquare className="w-4 h-4 text-[#8A7042] dark:text-[#D5BC8B]" />,
              labelAr: 'الفيديوهات القصيرة',
              labelEn: 'Short-Video Usage',
              value: formatMinutes(state.shortVideoTodayMinutes, state.language),
              subAr: 'انخفاض ٦٨٪ هذا الأسبوع',
              subEn: '68% lower this week',
              route: '/app/distraction-control',
            },
            {
              icon: <Timer className="w-4 h-4 text-[#536B55] dark:text-[#A8B6A0]" />,
              labelAr: 'جلسات التركيز',
              labelEn: 'Focus Sessions',
              value: `${state.focus.completedSessionsToday}`,
              subAr: `${state.focus.totalFocusMinutesToday} دقيقة اليوم`,
              subEn: `${state.focus.totalFocusMinutesToday} mins today`,
              route: '/app/focus',
            },
            {
              icon: <ShieldAlert className="w-4 h-4 text-[#B96B62]" />,
              labelAr: 'محاولات محجوبة',
              labelEn: 'Blocked Attempts',
              value: `${state.blockedAttemptsToday}`,
              subAr: 'تمت تصفيتها بهدوء',
              subEn: 'Filtered quietly today',
              route: '/app/protection',
            },
          ].map((stat, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => navigate(stat.route)}
              className="rounded-2xl bg-app-surface border border-app p-5 text-start shadow-sakina hover:border-[#244C3C]/35 transition-all cursor-pointer flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-app-muted">{t(stat.labelAr, stat.labelEn)}</span>
                <span className="p-2 rounded-xl bg-app-main">{stat.icon}</span>
              </div>
              <div>
                <p className="text-2xl font-semibold text-app-primary tabular-nums">{stat.value}</p>
                <p className="text-[11px] text-app-muted mt-1">{t(stat.subAr, stat.subEn)}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Middle Grid: Digital Wellbeing Chart + Focus Card & Companion */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* C. Digital Wellbeing Chart */}
        <div className="lg:col-span-8 rounded-3xl bg-app-surface border border-app p-6 shadow-sakina">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="text-base font-semibold text-app-primary">
                {t('ملخص التوازن الرقمي', 'Digital Wellbeing Overview')}
              </h3>
              <p className="text-xs text-app-muted mt-0.5">
                {t('مقارنة وقت الشاشة بوقت التركيز الهادئ (بالدقائق)', 'Screen time vs. mindful focus time (minutes)')}
              </p>
            </div>
            <div className="inline-flex p-1 rounded-xl bg-app-main border border-app text-xs">
              {(
                [
                  { id: 'daily', ar: 'يومي', en: 'Daily' },
                  { id: 'weekly', ar: 'أسبوعي', en: 'Weekly' },
                  { id: 'monthly', ar: 'شهري', en: 'Monthly' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRange(tab.id)}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                    range === tab.id ? 'bg-[#244C3C] text-[#FEFDF9]' : 'text-app-secondary hover:text-app-primary'
                  }`}
                >
                  {t(tab.ar, tab.en)}
                </button>
              ))}
            </div>
          </div>

          <div className="h-64 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="screenGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A8B6A0" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#A8B6A0" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="focusGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#244C3C" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#244C3C" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E7DE" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#858A83' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#858A83' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FEFDF9',
                    borderColor: '#E7E7DE',
                    borderRadius: '14px',
                    fontSize: '12px',
                    color: '#292F2B',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="screenMins"
                  name={t('وقت الشاشة', 'Screen Time')}
                  stroke="#858A83"
                  strokeWidth={2}
                  fill="url(#screenGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="focusMins"
                  name={t('وقت التركيز', 'Focus Time')}
                  stroke="#244C3C"
                  strokeWidth={2.5}
                  fill="url(#focusGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* D & F. Focus Mode Card + AI Companion Invitation */}
        <div className="lg:col-span-4 space-y-5 flex flex-col justify-between">
          <div className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-4">
            <div className="flex items-center justify-between">
              <Badge tone="sage">{t('وضع التركيز', 'Focus Mode')}</Badge>
              <span className="text-xs text-app-muted">{t(`${state.focus.defaultDuration} دقيقة`, `${state.focus.defaultDuration} mins`)}</span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-app-primary">{t('جاهز لجلسة هادئة؟', 'Ready for a calm session?')}</h3>
              <p className="text-xs text-app-secondary mt-1 leading-relaxed">
                {t(
                  `أتممت ${state.focus.weeklyFocusMinutes} دقيقة تركيز هذا الأسبوع.`,
                  `You have logged ${state.focus.weeklyFocusMinutes} focus minutes this week.`
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app/focus')}
              className="w-full py-2.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] transition-colors cursor-pointer"
            >
              {t('ابدأ جلسة التركيز', 'Start Focus Session')}
            </button>
          </div>

          <div className="rounded-3xl bg-[#E9DFCE]/55 dark:bg-[#2E2B25] border border-app p-6 space-y-3.5">
            <div className="flex items-center gap-2 text-[#8A7042] dark:text-[#D5BC8B]">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-semibold">{t('رفيق سكينة', 'Sakina Companion')}</span>
            </div>
            <h3 className="text-base font-semibold text-app-primary">
              {t('هل تحتاج إلى لحظة من الهدوء؟', 'Need a calm moment right now?')}
            </h3>
            <p className="text-xs text-app-secondary leading-relaxed">
              {t(
                'تحدث مع رفيق سكينة أو جرّب تمرين التنفس السريع لمدة ٦٠ ثانية.',
                'Talk with Sakina Companion or take a 60-second grounding breath.'
              )}
            </p>
            <button
              type="button"
              onClick={() => navigate('/app/companion')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#244C3C] dark:text-[#E9EEE6] hover:underline cursor-pointer"
            >
              <span>{t('تحدث مع رفيق سكينة', 'Talk to Sakina Companion')}</span>
              {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Recent Protection Activity + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* E. Recent Protection Activity */}
        <div className="lg:col-span-8 rounded-3xl bg-app-surface border border-app p-6 shadow-sakina">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-app-primary">
              {t('أحدث نشاط الحماية', 'Recent Protection Activity')}
            </h3>
            <button
              type="button"
              onClick={() => navigate('/app/protection')}
              className="text-xs font-medium text-[#244C3C] dark:text-[#A8B6A0] hover:underline cursor-pointer"
            >
              {t('عرض الكل', 'View all')}
            </button>
          </div>

          <div className="divide-y divide-app">
            {state.events.slice(0, 5).map((ev) => (
              <div key={ev.id} className="py-3.5 flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      ev.status === 'blocked'
                        ? 'bg-[#B96B62]/12 text-[#B96B62]'
                        : ev.status === 'completed'
                        ? 'bg-[#E9EEE6] text-[#244C3C] dark:bg-[#25302A] dark:text-[#A8B6A0]'
                        : 'bg-[#E9DFCE]/70 text-[#8A7042]'
                    }`}
                  >
                    {ev.status === 'blocked' ? (
                      <AlertCircle className="w-4 h-4" />
                    ) : ev.status === 'completed' ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <ShieldCheck className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-app-primary">{t(ev.titleAr, ev.titleEn)}</p>
                    <p className="text-xs text-app-muted mt-0.5">{t(ev.detailAr, ev.detailEn)}</p>
                  </div>
                </div>
                <span className="text-[11px] text-app-muted whitespace-nowrap">
                  {t(ev.timestampAr, ev.timestampEn)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* G. Quick Actions */}
        <div className="lg:col-span-4 rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-3">
          <h3 className="text-base font-semibold text-app-primary mb-2">{t('إجراءات سريعة', 'Quick Actions')}</h3>
          {[
            {
              icon: <ShieldCheck className="w-4 h-4" />,
              ar: 'إدارة حماية المواقع',
              en: 'Manage Protection',
              route: '/app/protection',
            },
            {
              icon: <Timer className="w-4 h-4" />,
              ar: 'تشغيل وضع التركيز',
              en: 'Start Focus Mode',
              route: '/app/focus',
            },
            {
              icon: <HeartHandshake className="w-4 h-4" />,
              ar: 'دعوة شريك المساءلة',
              en: 'Invite Accountability Partner',
              route: '/app/accountability',
            },
            {
              icon: <BarChart3 className="w-4 h-4" />,
              ar: 'استعراض التقارير وPDF',
              en: 'View Reports & PDF',
              route: '/app/reports',
            },
          ].map((action, i) => (
            <button
              key={i}
              type="button"
              onClick={() => navigate(action.route)}
              className="w-full p-3.5 rounded-2xl bg-app-main border border-app hover:border-[#244C3C]/40 flex items-center justify-between text-sm font-medium text-app-primary transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5">
                <span className="text-[#244C3C] dark:text-[#A8B6A0]">{action.icon}</span>
                <span>{t(action.ar, action.en)}</span>
              </span>
              {isRtl ? <ArrowLeft className="w-4 h-4 text-app-muted" /> : <ArrowRight className="w-4 h-4 text-app-muted" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
