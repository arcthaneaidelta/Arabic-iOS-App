import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PlaySquare,
  Timer,
  TrendingDown,
  ShieldCheck,
  Sparkles,
  Film,
  Video,
  Smartphone,
  Layers,
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useSakina } from '../context/SakinaContext';
import { SHORTS_COMPARISON_DATA } from '../data/mockData';
import { Badge, Switch, Modal } from '../components/ui/SakinaPrimitives';
import type { RestrictionMode } from '../types/sakina';

export const DistractionControlPage: React.FC = () => {
  const { state, t, updateShortVideoPlatform, showToast } = useSakina();
  const navigate = useNavigate();
  const [interventionOpen, setInterventionOpen] = useState(false);

  const modes: { id: RestrictionMode; ar: string; en: string }[] = [
    { id: 'full', ar: 'تقييد كامل', en: 'Fully restricted' },
    { id: 'focus_only', ar: 'أثناء التركيز فقط', en: 'During Focus Mode' },
    { id: 'limited', ar: 'حد يومي محدد', en: 'Limited daily access' },
    { id: 'reminder', ar: 'تذكير لطيف فقط', en: 'Reminder-based' },
  ];

  const platformIcon = (id: string) => {
    if (id === 'reels') return <Film className="w-5 h-5" />;
    if (id === 'shorts') return <Video className="w-5 h-5" />;
    if (id === 'tiktok') return <Smartphone className="w-5 h-5" />;
    return <Layers className="w-5 h-5" />;
  };

  const chartData = SHORTS_COMPARISON_DATA.map((d) => ({
    day: state.language === 'ar' ? d.dayAr : d.dayEn,
    previous: d.previous,
    current: d.current,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <Badge tone="sand">{t('التحكم في التشتت', 'Distraction Control')}</Badge>
          <h2 className="text-2xl font-semibold text-app-primary">
            {t('تحكم في المحتوى المشتت.', 'Take back control of distracting feeds.')}
          </h2>
          <p className="text-sm text-app-secondary">
            {t('استعد وقتك وقلّل التصفح الذي لا ينتهي.', 'Reclaim your time and calm endless scrolling.')}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setInterventionOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] transition-colors shrink-0 cursor-pointer"
        >
          <PlaySquare className="w-4 h-4 text-[#B69B68]" />
          <span>{t('محاكاة فتح محتوى قصير', 'Simulate Short-Video Attempt')}</span>
        </button>
      </div>

      {/* Platform Controls Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {state.shortVideoPlatforms.map((platform) => {
          const reduction = Math.round(
            ((platform.previousMinutes - platform.currentMinutes) / Math.max(1, platform.previousMinutes)) * 100
          );
          return (
            <div
              key={platform.id}
              className="rounded-3xl bg-app-surface border border-app p-5 sm:p-6 shadow-sakina space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#E9EEE6] dark:bg-[#25302A] text-[#244C3C] dark:text-[#A8B6A0] flex items-center justify-center">
                    {platformIcon(platform.id)}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-app-primary">
                      {t(platform.nameAr, platform.name)}
                    </h3>
                    <p className="text-xs text-app-muted">
                      {platform.enabled
                        ? t(`انخفاض ${reduction}٪ مقارنة بالأسبوع الماضي`, `${reduction}% reduction vs. last week`)
                        : t('التقييد غير مفعّل حاليًا', 'Restriction currently off')}
                    </p>
                  </div>
                </div>
                <Switch
                  checked={platform.enabled}
                  onChange={(enabled) => {
                    updateShortVideoPlatform(platform.id, { enabled });
                    showToast(
                      t(
                        `تم تحديث إعدادات ${platform.nameAr}.`,
                        `Updated ${platform.name} settings.`
                      )
                    );
                  }}
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                {modes.map((m) => {
                  const selected = platform.mode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      disabled={!platform.enabled}
                      onClick={() => {
                        updateShortVideoPlatform(platform.id, { mode: m.id });
                        showToast(t(`تم ضبط ${platform.nameAr} على: ${m.ar}`, `${platform.name} set to: ${m.en}`));
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-medium border text-start transition-colors cursor-pointer disabled:opacity-45 ${
                        selected
                          ? 'bg-[#244C3C] text-[#FEFDF9] border-[#244C3C]'
                          : 'bg-app-main text-app-secondary border-app hover:border-[#244C3C]/35'
                      }`}
                    >
                      {t(m.ar, m.en)}
                    </button>
                  );
                })}
              </div>

              {platform.enabled && platform.mode === 'limited' && (
                <div className="pt-2 space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-app-muted">{t('الحد اليومي', 'Daily Limit')}</span>
                    <span className="font-semibold text-[#244C3C] dark:text-[#A8B6A0]">
                      {platform.dailyLimitMinutes} {t('دقيقة', 'mins')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={45}
                    step={5}
                    value={platform.dailyLimitMinutes || 15}
                    onChange={(e) =>
                      updateShortVideoPlatform(platform.id, { dailyLimitMinutes: Number(e.target.value) })
                    }
                    className="w-full accent-[#244C3C] cursor-pointer"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Weekly Comparison Chart */}
      <div className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-base font-semibold text-app-primary">
              {t('مقارنة استهلاك الفيديوهات القصيرة أسبوعيًا', 'Weekly Short-Form Content Comparison')}
            </h3>
            <p className="text-xs text-app-muted mt-0.5">
              {t('الاستخدام السابق مقابل الاستخدام الحالي بالدقائق', 'Previous week vs. current week (minutes/day)')}
            </p>
          </div>
          <Badge tone="sage">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>{t('انخفاض ٦٨٪ هذا الأسبوع', '68% Reduction This Week')}</span>
          </Badge>
        </div>

        <div className="h-64 w-full" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E7DE" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#858A83' }} axisLine={false} tickLine={false} />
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
              <Bar
                dataKey="previous"
                name={t('الاستخدام السابق', 'Previous Usage')}
                fill="#D5D7CE"
                radius={[6, 6, 0, 0]}
              />
              <Bar
                dataKey="current"
                name={t('الاستخدام الحالي', 'Current Usage')}
                fill="#244C3C"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Realistic Intervention Modal */}
      <Modal
        open={interventionOpen}
        onClose={() => setInterventionOpen(false)}
        maxWidth="max-w-md"
      >
        <div className="text-center py-4 space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#E9EEE6] dark:bg-[#25302A] text-[#244C3C] dark:text-[#A8B6A0] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <Badge tone="sand">{t('توقف لطيف من سكينة', 'A Gentle Sakina Pause')}</Badge>
            <h3 className="text-xl font-semibold text-app-primary pt-1">
              {t('تم تقييد هذا المحتوى القصير', 'Short-form content is restricted')}
            </h3>
            <p className="text-sm text-app-secondary leading-relaxed">
              {t(
                'وفقًا لإعداداتك الحالية، تم إيقاف تشغيل Instagram Reels مؤقتًا لحماية وقتك وهدوئك الذهني. هل تود تحويل هذه اللحظة إلى شيء أهدأ؟',
                'According to your active preferences, Instagram Reels is paused to protect your time and clarity. Would you like to redirect this moment?'
              )}
            </p>
          </div>

          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                setInterventionOpen(false);
                navigate('/app/focus');
              }}
              className="w-full py-3 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#1D3E31] cursor-pointer"
            >
              <Timer className="w-4 h-4" />
              <span>{t('ابدأ جلسة تركيز هادئة', 'Start Focus Mode')}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setInterventionOpen(false);
                navigate('/app/companion');
              }}
              className="w-full py-3 rounded-xl bg-[#E9EEE6] dark:bg-[#25302A] text-[#244C3C] dark:text-[#E9EEE6] text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t('تحدث مع رفيق سكينة', 'Talk to Sakina Companion')}</span>
            </button>
            <button
              type="button"
              onClick={() => setInterventionOpen(false)}
              className="w-full py-2.5 rounded-xl text-xs font-medium text-app-muted hover:text-app-primary cursor-pointer"
            >
              {t('إغلاق والعودة', 'Close and return')}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
