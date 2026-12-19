import React, { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Timer,
  Users,
  HeartHandshake,
  CheckCircle2,
  Sparkles,
  Lock,
  ArrowLeft,
  ArrowRight,
  Clock,
  Send,
  Play,
  Pause,
  Zap,
} from 'lucide-react';
import { useSakina } from '../../context/SakinaContext';
import { Badge, Switch } from '../ui/SakinaPrimitives';
import { generateCompanionReply } from '../../data/mockData';

type PreviewTab = 'protection' | 'focus' | 'family' | 'companion';

export const InteractiveProductPreview: React.FC<{ onLaunchApp: () => void }> = ({ onLaunchApp }) => {
  const { state, t } = useSakina();
  const [activeTab, setActiveTab] = useState<PreviewTab>('protection');
  const [demoReelsBlocked, setDemoReelsBlocked] = useState(true);
  const [demoAdultBlocked, setDemoAdultBlocked] = useState(true);
  const [demoFocusRunning, setDemoFocusRunning] = useState(false);
  const [demoFocusSecs, setDemoFocusSecs] = useState(25 * 60);
  const [selectedFamily, setSelectedFamily] = useState<'layan' | 'omar'>('layan');
  const [miniBlockedCount, setMiniBlockedCount] = useState(7);
  const isRtl = state.language === 'ar';

  useEffect(() => {
    if (!demoFocusRunning) return;
    const id = window.setInterval(() => {
      setDemoFocusSecs((s) => (s > 0 ? s - 1 : 25 * 60));
    }, 1000);
    return () => window.clearInterval(id);
  }, [demoFocusRunning]);

  const formatSecs = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const tabs: { id: PreviewTab; labelAr: string; labelEn: string; icon: React.ReactNode }[] = [
    { id: 'protection', labelAr: 'لوحة الحماية', labelEn: 'Protection', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'focus', labelAr: 'وضع التركيز', labelEn: 'Focus Mode', icon: <Timer className="w-4 h-4" /> },
    { id: 'family', labelAr: 'نظرة العائلة', labelEn: 'Family', icon: <Users className="w-4 h-4" /> },
    { id: 'companion', labelAr: 'رفيق سكينة', labelEn: 'AI Companion', icon: <HeartHandshake className="w-4 h-4" /> },
  ];

  return (
    <section className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <Badge tone="sage" className="mb-4">
          {t('معاينة حيّة للتطبيق', 'Live Interactive Studio')}
        </Badge>
        <h2 className="text-3xl md:text-5xl font-bold text-app-primary tracking-tight leading-tight">
          {t('جرّب سكينة مباشرة، قبل أن تبدأ', 'Experience Sakina live—right here')}
        </h2>
        <p className="mt-4 text-app-secondary text-base sm:text-lg leading-relaxed">
          {t(
            'كل زر ومفتاح داخل الهاتف أدناه يعمل فعليًا. تنقّل بين الشاشات وجرّب الحماية ومؤقت التركيز الآن.',
            'Every switch and button inside the device below is live. Switch views, toggle filters, and run Focus Mode right now.'
          )}
        </p>
      </div>

      {/* Crisp High-Contrast Tab Switcher */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                active
                  ? 'sakina-option-selected'
                  : 'bg-app-surface text-app-primary border border-app hover:border-[#0F3D2E]/45 shadow-sakina'
              }`}
            >
              {tab.icon}
              <span>{t(tab.labelAr, tab.labelEn)}</span>
            </button>
          );
        })}
      </div>

      {/* Studio Layout */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Start Editorial Cards */}
        <div className="lg:col-span-4 space-y-5 order-2 lg:order-1">
          <div className="p-6 rounded-3xl bg-app-surface border border-app shadow-sakina-lg space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#E6F4EE] dark:bg-[#19352B] text-[#0F3D2E] dark:text-[#74B49B] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-app-primary">
              {t('حماية فورية بدون تعقيد تقني', 'Zero-friction intelligent protection')}
            </h3>
            <p className="text-sm text-app-secondary leading-relaxed">
              {t(
                'ثلاثة مستويات حماية واضحة (متوازن، مُعزّز، صارم) تمنحك السيطرة الكاملة بنقرة واحدة.',
                'Three transparent tiers—Balanced, Enhanced, and Strict—put full control one tap away.'
              )}
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-[#0B1B15] text-white shadow-luxury border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#DFBA72]">
                {t('تأثير تقييد المقاطع القصيرة', 'Short-Form Impact')}
              </span>
              <span className="text-lg font-bold text-[#6EE7B7] tabular-nums">-68%</span>
            </div>
            <p className="text-sm text-white/80 leading-relaxed">
              {t(
                'استعد أكثر من ٤ ساعات أسبوعيًا عبر حدود هادئة لـ Reels وShorts وTikTok.',
                'Reclaim over 4 hours weekly with calm boundaries for Reels, Shorts, and TikTok.'
              )}
            </p>
          </div>
        </div>

        {/* Center Live Titanium Device */}
        <div className="lg:col-span-4 flex justify-center order-1 lg:order-2">
          <div className="w-full max-w-[342px] rounded-[46px] bg-gradient-to-b from-[#2A332F] via-[#171E1B] to-[#0D1311] p-[11px] shadow-luxury border border-white/15">
            <div className="rounded-[36px] bg-[#F6F7F5] dark:bg-[#0D1512] min-h-[520px] p-4 flex flex-col justify-between overflow-hidden relative">
              {/* Dynamic Island */}
              <div className="w-24 h-5 bg-[#0B1210] rounded-full mx-auto mb-3.5 flex items-center justify-end px-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              </div>

              <div className="flex-1 flex flex-col justify-between">
                {activeTab === 'protection' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11px] font-medium text-[#6A7771]">{t('أهلًا بك، أحمد', 'Welcome, Ahmad')}</p>
                        <h4 className="text-base font-bold text-[#0F1714] dark:text-white">
                          {t('درع سكينة النشط', 'Active Sakina Shield')}
                        </h4>
                      </div>
                      <span className="w-8 h-8 rounded-full bg-[#0F3D2E] text-white flex items-center justify-center text-xs font-bold">
                        أح
                      </span>
                    </div>

                    <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0F3D2E] to-[#08221A] text-white space-y-2.5 shadow-md">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-[#9CE0C4] font-semibold">
                          <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
                          {t('الحماية نشطة', 'Protection Live')}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#DFBA72] text-[#0B1914] font-bold">
                          {t('مُعزّز', 'Enhanced')}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <p className="text-2xl font-bold tabular-nums">{miniBlockedCount}</p>
                        <button
                          type="button"
                          onClick={() => setMiniBlockedCount((c) => c + 1)}
                          className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-white/12 hover:bg-white/20 text-white cursor-pointer transition-colors"
                        >
                          <Zap className="w-3 h-3 text-[#DFBA72]" />
                          {t('محاكاة حجب', 'Test Block')}
                        </button>
                      </div>
                      <p className="text-[11px] text-white/75">
                        {t('محاولات وصول غير مرغوبة تم إيقافها اليوم', 'Unwanted access attempts stopped today')}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="p-3.5 rounded-2xl bg-white dark:bg-[#14201C] border border-[#E2E7E4] dark:border-[#21302A] flex items-center justify-between shadow-xs">
                        <div>
                          <p className="text-xs font-bold text-[#0F1714] dark:text-white">
                            {t('حجب المواقع الضارة', 'Adult & Unsafe Filter')}
                          </p>
                          <p className="text-[10px] text-[#6A7771]">
                            {demoAdultBlocked ? t('مفعّل — ٦ فئات نشطة', 'Active — 6 categories') : t('متوقف مؤقتًا', 'Paused')}
                          </p>
                        </div>
                        <Switch checked={demoAdultBlocked} onChange={setDemoAdultBlocked} ariaLabel="Toggle adult filter" />
                      </div>

                      <div className="p-3.5 rounded-2xl bg-white dark:bg-[#14201C] border border-[#E2E7E4] dark:border-[#21302A] flex items-center justify-between shadow-xs">
                        <div>
                          <p className="text-xs font-bold text-[#0F1714] dark:text-white">
                            {t('تقييد Reels و Shorts', 'Reels & Shorts Limit')}
                          </p>
                          <p className="text-[10px] text-[#6A7771]">
                            {demoReelsBlocked ? t('حد ١٥ دقيقة يوميًا', '15m daily boundary') : t('غير مفعّل', 'Off')}
                          </p>
                        </div>
                        <Switch checked={demoReelsBlocked} onChange={setDemoReelsBlocked} ariaLabel="Toggle reels limit" />
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'focus' && (
                  <div className="flex flex-col items-center justify-center text-center py-3 space-y-5">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0F3D2E] dark:text-[#74B49B]">
                        {t('وضع التركيز الهادئ', 'Calm Focus Mode')}
                      </span>
                      <h4 className="text-lg font-bold text-[#0F1714] dark:text-white mt-0.5">
                        {t('خذ لحظة لنفسك', 'Take a moment for yourself')}
                      </h4>
                    </div>

                    <div className="relative w-40 h-40 flex items-center justify-center">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="52" stroke="#E2E7E4" strokeWidth="6" fill="none" />
                        <circle
                          cx="60"
                          cy="60"
                          r="52"
                          stroke="#0F3D2E"
                          strokeWidth="6.5"
                          strokeLinecap="round"
                          fill="none"
                          strokeDasharray="326.7"
                          strokeDashoffset={326.7 * (demoFocusSecs / (25 * 60))}
                          className="transition-all duration-500"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-3xl font-bold text-[#0F3D2E] dark:text-white tabular-nums">
                          {formatSecs(demoFocusSecs)}
                        </span>
                        <span className="text-[11px] font-medium text-[#6A7771]">
                          {demoFocusRunning ? t('قيد التركيز الآن', 'Live ticking') : t('جاهز للبدء', 'Ready')}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setDemoFocusRunning((v) => !v)}
                      className="btn-sakina-primary w-full py-3 rounded-2xl text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {demoFocusRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                      <span>{demoFocusRunning ? t('إيقاف مؤقت', 'Pause Timer') : t('تشغيل المؤقت الآن', 'Run Live Timer')}</span>
                    </button>
                  </div>
                )}

                {activeTab === 'family' && (
                  <div className="space-y-3.5">
                    <div>
                      <p className="text-[11px] font-medium text-[#6A7771]">{t('مساحة العائلة', 'Family Space')}</p>
                      <h4 className="text-base font-bold text-[#0F1714] dark:text-white">
                        {t('٤ أفراد متصلون بأمان', '4 members safely connected')}
                      </h4>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedFamily('layan')}
                        className={`p-3 rounded-2xl border-2 text-start transition-all cursor-pointer ${
                          selectedFamily === 'layan'
                            ? 'sakina-option-selected'
                            : 'bg-white dark:bg-[#14201C] border-[#E2E7E4] dark:border-[#21302A] text-[#0F1714] dark:text-white'
                        }`}
                      >
                        <p className="text-xs font-bold">{t('ليان', 'Layan')}</p>
                        <p className={`text-[10px] mt-0.5 ${selectedFamily === 'layan' ? 'text-[#DFBA72]' : 'text-[#6A7771]'}`}>
                          {t('وضع الدراسة', 'Study Focus')}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedFamily('omar')}
                        className={`p-3 rounded-2xl border-2 text-start transition-all cursor-pointer ${
                          selectedFamily === 'omar'
                            ? 'sakina-option-selected'
                            : 'bg-white dark:bg-[#14201C] border-[#E2E7E4] dark:border-[#21302A] text-[#0F1714] dark:text-white'
                        }`}
                      >
                        <p className="text-xs font-bold">{t('عمر', 'Omar')}</p>
                        <p className={`text-[10px] mt-0.5 ${selectedFamily === 'omar' ? 'text-[#DFBA72]' : 'text-[#6A7771]'}`}>
                          {t('حماية صارمة', 'Strict Shield')}
                        </p>
                      </button>
                    </div>

                    <div className="p-4 rounded-2xl bg-white dark:bg-[#14201C] border border-[#E2E7E4] dark:border-[#21302A] space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#0F1714] dark:text-white">
                          {selectedFamily === 'layan' ? t('ليان — ١٣ سنة', 'Layan — Age 13') : t('عمر — ١٠ سنوات', 'Omar — Age 10')}
                        </span>
                        <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#E6F4EE] text-[#0F3D2E] font-bold">
                          {t('محمي', 'Protected')}
                        </span>
                      </div>
                      <p className="text-xs text-[#43504A] dark:text-[#B9C7C0] leading-relaxed">
                        {selectedFamily === 'layan'
                          ? t('وقت الشاشة اليوم: ١ س ٣٥ د من أصل ٢ س. حجب كامل لريلز وتيك توك.', 'Screen time: 1h 35m of 2h limit. Reels & TikTok fully restricted.')
                          : t('وقت الشاشة اليوم: ١ س ١٤ د من أصل ١ س ٣٠ د. تصفح آمن للأطفال.', 'Screen time: 1h 14m of 1h 30m limit. Child-safe browsing active.')}
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'companion' && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2.5 pb-2.5 border-b border-[#E2E7E4] dark:border-[#21302A]">
                      <div className="w-8 h-8 rounded-full bg-[#0F3D2E] text-[#DFBA72] flex items-center justify-center">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#0F1714] dark:text-white">
                          {t('رفيق سكينة', 'Sakina Companion')}
                        </p>
                        <p className="text-[10px] text-[#0F3D2E] dark:text-[#74B49B] font-medium">
                          {t('مساحة هادئة بلا أحكام', 'Calm, judgment-free space')}
                        </p>
                      </div>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#EEF2F0] dark:bg-[#1A2823] text-xs font-medium text-[#0F1714] dark:text-white leading-relaxed">
                      {t(
                        'أشعر بالتشتت ولا أستطيع التوقف عن التصفح هذا المساء.',
                        'I feel scattered and keep scrolling endlessly tonight.'
                      )}
                    </div>
                    <div className="p-3.5 rounded-2xl bg-[#0F3D2E] text-white text-xs leading-relaxed shadow-sm">
                      {t(
                        'لا بأس، خذ نفسًا هادئًا للحظة. ما رأيك أن نبدأ معًا تمرين تهدئة لمدة ٦٠ ثانية ثم نقرر بهدوء؟',
                        'That’s okay—take one slow breath. Shall we try a gentle 60-second pause together first?'
                      )}
                    </div>
                  </div>
                )}

                {/* Bottom CTA bar inside device */}
                <div className="pt-3 mt-4 border-t border-[#E2E7E4] dark:border-[#21302A] flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1 text-[#0F3D2E] dark:text-[#74B49B] font-semibold">
                    <Lock className="w-3 h-3" />
                    {t('نموذج حي', 'Live Demo')}
                  </span>
                  <button
                    type="button"
                    onClick={onLaunchApp}
                    className="inline-flex items-center gap-1 font-bold text-[#0F3D2E] dark:text-[#DFBA72] hover:underline cursor-pointer"
                  >
                    {t('افتح التطبيق الكامل', 'Launch Full App')}
                    {isRtl ? <ArrowLeft className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* End Editorial Cards */}
        <div className="lg:col-span-4 space-y-5 order-3">
          <div className="p-6 rounded-3xl bg-app-surface border border-app shadow-sakina-lg space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#F5EFE3] dark:bg-[#2B2418] text-[#8A6727] dark:text-[#DFBA72] flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-base text-app-primary">
              {t('دعم إنساني بلا أحكام', 'Accountability without judgment')}
            </h3>
            <p className="text-sm text-app-secondary leading-relaxed">
              {t(
                'رفيق سكينة وشريك المساءلة يساندانك بخصوصية كاملة دون كشف سجل تصفحك الشخصي.',
                'Sakina Companion and accountability partners support you privately—without ever exposing raw browsing logs.'
              )}
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-app-surface border border-app shadow-sakina space-y-2.5">
            <div className="flex items-center gap-2 text-[#0F3D2E] dark:text-[#74B49B]">
              <Clock className="w-4 h-4" />
              <span className="text-xs font-bold">
                {t('تقارير واضحة وتصدير PDF', 'Clear Insights & PDF Reports')}
              </span>
            </div>
            <p className="text-sm text-app-secondary leading-relaxed">
              {t(
                'رسوم بيانية تفاعلية لوقت الشاشة والتركيز مع تصدير فوري لملخص PDF أنيق.',
                'Interactive charts for screen time and focus with instant downloadable PDF reports.'
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const LandingAICompanionSection: React.FC<{ onTryFullCompanion: () => void }> = ({
  onTryFullCompanion,
}) => {
  const { state, t } = useSakina();
  const [messages, setMessages] = useState([
    {
      sender: 'user' as const,
      ar: 'أشعر أنني على وشك العودة إلى عادة أحاول الابتعاد عنها.',
      en: 'I feel like I am about to slip back into a habit I am trying to leave behind.',
    },
    {
      sender: 'sakina' as const,
      ar: 'لا بأس، خذ لحظة فقط. لست بحاجة إلى اتخاذ أي قرار الآن. هل ترغب أن نتحدث قليلًا عما تشعر به؟',
      en: 'It is okay, just take a moment. You do not need to decide anything right now. Would you like to talk a little about what you are feeling?',
    },
  ]);
  const [typing, setTyping] = useState(false);

  const suggestions = [
    { ar: 'أشعر ببعض الملل والتوتر الآن', en: 'I am feeling bored and stressed right now' },
    { ar: 'ساعدني على بدء جلسة تركيز قصيرة', en: 'Help me start a short Focus session' },
    { ar: 'أحتاج إلى تذكير لطيف بأهدافي', en: 'I need a gentle reminder of my goals' },
  ];

  const handleSelectSuggestion = (s: { ar: string; en: string }) => {
    if (typing) return;
    setMessages((prev) => [...prev, { sender: 'user', ar: s.ar, en: s.en }]);
    setTyping(true);
    window.setTimeout(() => {
      const replyAr = generateCompanionReply(s.ar, 'ar', messages.length);
      const replyEn = generateCompanionReply(s.en, 'en', messages.length);
      setMessages((prev) => [...prev, { sender: 'sakina', ar: replyAr, en: replyEn }]);
      setTyping(false);
    }, 600);
  };

  return (
    <section className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#091511] text-white">
      {/* Bespoke generated luxury water-ripples sanctuary photography */}
      <img
        src="/images/sakina-sanctuary.jpg"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-luminosity scale-105"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(135deg, rgba(8,20,16,0.92) 0%, rgba(12,35,27,0.78) 55%, rgba(8,20,16,0.94) 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        <div className="lg:col-span-5 space-y-5">
          <Badge tone="glass">
            <Sparkles className="w-3.5 h-3.5 text-[#DFBA72]" />
            <span>{t('رفيق سكينة الذكي', 'Sakina AI Companion')}</span>
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight tracking-tight">
            {t('لست وحدك في اللحظات الصعبة.', 'You are never alone in vulnerable moments.')}
          </h2>
          <p className="text-white/80 text-base leading-relaxed">
            {t(
              'عندما يشتد التشتت أو تشعر بضعف أمام عادة رقمية مرهقة، يمنحك رفيق سكينة مساحة هادئة للتوقف والتنفس وإعادة التوازن دون لوم أو أحكام.',
              'When urges or compulsive scrolling hit hardest, Sakina Companion offers a calm, judgment-free sanctuary to pause, breathe, and reset.'
            )}
          </p>
          <ul className="space-y-3 text-sm text-white/85">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#DFBA72] shrink-0" />
              <span>{t('حوار عربي طبيعي وداعم بلا أحكام أو ضغط', 'Empathetic Arabic & English guidance without shame')}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#DFBA72] shrink-0" />
              <span>{t('تجربة "أحتاج إلى لحظة" للتنفس وتهدئة التوتر خلال ٦٠ ثانية', '60-second "I need a moment" breathing & grounding pause')}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#DFBA72] shrink-0" />
              <span>{t('دعم للعادات الرقمية وليس بديلًا عن الرعاية الطبية أو النفسية', 'Digital wellbeing support—transparently not clinical therapy')}</span>
            </li>
          </ul>
          <div className="pt-3">
            <button
              type="button"
              onClick={onTryFullCompanion}
              className="btn-sakina-light inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold cursor-pointer"
            >
              <span>{t('جرّب رفيق سكينة الآن', 'Open Sakina Companion')}</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Glass Chat Surface */}
        <div className="lg:col-span-7">
          <div className="rounded-[28px] bg-[#0F211B]/90 backdrop-blur-xl border border-white/15 shadow-luxury overflow-hidden">
            <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#174A38] text-[#DFBA72] border border-white/15 flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{t('رفيق سكينة', 'Sakina Companion')}</p>
                  <p className="text-xs text-white/65">{t('محاكاة حيّة فورية', 'Live interactive preview')}</p>
                </div>
              </div>
              <Badge tone="glass">
                <span className="w-2 h-2 rounded-full bg-[#4ADE80]" />
                <span>{t('متاح الآن', 'Online')}</span>
              </Badge>
            </div>

            <div className="p-6 space-y-4 max-h-[340px] overflow-y-auto">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-white/12 text-white border border-white/10'
                        : 'bg-[#19533F] text-white border border-[#3BB287]/30 shadow-md'
                    }`}
                  >
                    {state.language === 'ar' ? m.ar : m.en}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-end">
                  <div className="px-4 py-2.5 rounded-2xl bg-white/10 text-xs text-white/80">
                    {t('رفيق سكينة يكتب بهدوء...', 'Sakina is replying calmly...')}
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-white/10 bg-black/20">
              <p className="text-xs text-white/65 mb-2.5 font-medium">
                {t('اضغط على أي عبارة لتجربة الرد الفوري:', 'Click any prompt to test an instant reply:')}
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSelectSuggestion(s)}
                    className="text-xs font-medium px-3.5 py-2 rounded-full bg-white/10 border border-white/15 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  >
                    {t(s.ar, s.en)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
