import React, { useState } from 'react';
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
} from 'lucide-react';
import { useSakina } from '../../context/SakinaContext';
import { Badge, Switch } from '../ui/SakinaPrimitives';
import { generateCompanionReply } from '../../data/mockData';

type PreviewTab = 'protection' | 'focus' | 'family' | 'companion';

export const InteractiveProductPreview: React.FC<{ onLaunchApp: () => void }> = ({ onLaunchApp }) => {
  const { state, t } = useSakina();
  const [activeTab, setActiveTab] = useState<PreviewTab>('protection');
  const [demoReelsBlocked, setDemoReelsBlocked] = useState(true);
  const [demoFocusRunning, setDemoFocusRunning] = useState(false);
  const [selectedFamily, setSelectedFamily] = useState<'layan' | 'omar'>('layan');
  const isRtl = state.language === 'ar';

  const tabs: { id: PreviewTab; labelAr: string; labelEn: string; icon: React.ReactNode }[] = [
    { id: 'protection', labelAr: 'لوحة الحماية', labelEn: 'Protection', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'focus', labelAr: 'وضع التركيز', labelEn: 'Focus Mode', icon: <Timer className="w-4 h-4" /> },
    { id: 'family', labelAr: 'نظرة العائلة', labelEn: 'Family', icon: <Users className="w-4 h-4" /> },
    { id: 'companion', labelAr: 'رفيق سكينة', labelEn: 'AI Companion', icon: <HeartHandshake className="w-4 h-4" /> },
  ];

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <Badge tone="sage" className="mb-4">
          {t('معاينة تفاعلية للتطبيق', 'Interactive Product Preview')}
        </Badge>
        <h2 className="text-3xl md:text-4xl font-semibold text-app-primary tracking-tight leading-snug">
          {t('تجربة هادئة، مصممة لتعمل بسلاسة في حياتك اليومية', 'A calm interface designed for real everyday life')}
        </h2>
        <p className="mt-3 text-app-secondary text-base leading-relaxed">
          {t(
            'جرّب التنقل بين شاشات سكينة الأساسية مباشرة من هنا قبل الدخول إلى التجربة الكاملة.',
            'Switch between Sakina’s core views right here before stepping into the full prototype.'
          )}
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                active
                  ? 'bg-[#244C3C] text-[#FEFDF9] shadow-sakina'
                  : 'bg-app-surface text-app-secondary border border-app hover:border-[#244C3C]/40'
              }`}
            >
              {tab.icon}
              <span>{t(tab.labelAr, tab.labelEn)}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Phone + Floating Editorial Callouts */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left / Start Info Card */}
        <div className="lg:col-span-4 space-y-4 order-2 lg:order-1">
          <div className="p-5 rounded-2xl bg-app-surface border border-app shadow-sakina">
            <div className="flex items-center gap-2.5 text-[#244C3C] dark:text-[#A8B6A0] mb-2">
              <ShieldCheck className="w-5 h-5" />
              <span className="font-semibold text-sm">
                {t('حماية بدون تعقيد تقني', 'Protection without friction')}
              </span>
            </div>
            <p className="text-sm text-app-secondary leading-relaxed">
              {t(
                'إعدادات واضحة بثلاثة مستويات قابلة للتخصيص تناسب احتياجك الشخصي أو العائلي.',
                'Three transparent protection tiers tailored to personal focus or family peace of mind.'
              )}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#E9EEE6]/70 dark:bg-[#25302A]/60 border border-app">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-[#536B55] dark:text-[#A8B6A0]">
                {t('تصفية المحتوى القصير', 'Short-Video Control')}
              </span>
              <span className="text-xs font-semibold text-[#244C3C] dark:text-[#E9EEE6]">-68%</span>
            </div>
            <p className="text-sm text-app-secondary leading-relaxed">
              {t(
                'استبدل التصفح اللامتناهي بحدود يومية لطيفة وجلسات تركيز مريحة.',
                'Replace endless scrolling with gentle daily boundaries and restorative focus sessions.'
              )}
            </p>
          </div>
        </div>

        {/* Center Interactive Smartphone */}
        <div className="lg:col-span-4 flex justify-center order-1 lg:order-2">
          <div className="w-full max-w-[330px] rounded-[38px] bg-[#222825] p-3 shadow-sakina-lg border border-[#3A433E]">
            {/* Notch */}
            <div className="w-24 h-5 bg-[#151917] rounded-full mx-auto mb-2.5" />
            {/* Screen */}
            <div className="rounded-[28px] bg-[#F7F6F0] dark:bg-[#171C19] min-h-[470px] p-4 flex flex-col justify-between overflow-hidden">
              {activeTab === 'protection' && (
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] text-[#858A83]">{t('أهلًا بك، أحمد', 'Welcome, Ahmad')}</p>
                      <h4 className="text-base font-semibold text-[#292F2B] dark:text-[#F2F1EC]">
                        {t('حالتك الرقمية اليوم', 'Today’s Protection')}
                      </h4>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-[#E9EEE6] text-[#244C3C] flex items-center justify-center text-xs font-semibold">
                      أح
                    </span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#244C3C] text-[#FEFDF9]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-[#E9EEE6]/80">{t('الحماية نشطة', 'Protection Active')}</span>
                      <ShieldCheck className="w-4 h-4 text-[#B69B68]" />
                    </div>
                    <p className="text-lg font-semibold">{t('المستوى المُعزّز', 'Enhanced Level')}</p>
                    <p className="text-xs text-[#E9EEE6]/80 mt-1">
                      {t('٦ فئات مفعّلة • ٧ محاولات محجوبة اليوم', '6 categories active • 7 attempts blocked')}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#FEFDF9] dark:bg-[#1E2521] border border-[#E7E7DE] dark:border-[#2D3530] flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#292F2B] dark:text-[#F2F1EC]">
                        {t('تقييد Reels و Shorts', 'Reels & Shorts Limit')}
                      </p>
                      <p className="text-[11px] text-[#858A83]">
                        {demoReelsBlocked ? t('مفعّل — ١٥ دقيقة يوميًا', 'Active — 15m daily') : t('متوقف مؤقتًا', 'Paused')}
                      </p>
                    </div>
                    <Switch checked={demoReelsBlocked} onChange={setDemoReelsBlocked} ariaLabel="Toggle Reels" />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3 rounded-xl bg-[#FEFDF9] dark:bg-[#1E2521] border border-[#E7E7DE] dark:border-[#2D3530]">
                      <p className="text-[11px] text-[#858A83]">{t('وقت الشاشة', 'Screen Time')}</p>
                      <p className="text-sm font-semibold text-[#292F2B] dark:text-[#F2F1EC] mt-0.5">
                        {t('٢ س ٤٢ د', '2h 42m')}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#FEFDF9] dark:bg-[#1E2521] border border-[#E7E7DE] dark:border-[#2D3530]">
                      <p className="text-[11px] text-[#858A83]">{t('جلسات التركيز', 'Focus Sessions')}</p>
                      <p className="text-sm font-semibold text-[#244C3C] dark:text-[#A8B6A0] mt-0.5">
                        {t('٢ مكتملة', '2 completed')}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'focus' && (
                <div className="flex flex-col items-center justify-center text-center py-4 space-y-5">
                  <div>
                    <p className="text-xs text-[#536B55] font-medium">{t('وضع التركيز الهادئ', 'Calm Focus Mode')}</p>
                    <h4 className="text-lg font-semibold text-[#292F2B] dark:text-[#F2F1EC] mt-1">
                      {t('خذ لحظة لنفسك', 'Take a moment for yourself')}
                    </h4>
                  </div>

                  <div className="relative w-36 h-36 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="52" stroke="#E7E7DE" strokeWidth="6" fill="none" />
                      <circle
                        cx="60"
                        cy="60"
                        r="52"
                        stroke="#244C3C"
                        strokeWidth="6"
                        strokeLinecap="round"
                        fill="none"
                        strokeDasharray="326.7"
                        strokeDashoffset={demoFocusRunning ? '110' : '240'}
                        className="transition-all duration-700"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-semibold text-[#244C3C] dark:text-[#E9EEE6] tabular-nums">
                        {demoFocusRunning ? '18:40' : '25:00'}
                      </span>
                      <span className="text-[11px] text-[#858A83]">
                        {demoFocusRunning ? t('قيد التركيز', 'In focus') : t('جاهز للبدء', 'Ready')}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDemoFocusRunning((v) => !v)}
                    className="w-full py-2.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] transition-colors cursor-pointer"
                  >
                    {demoFocusRunning ? t('إيقاف مؤقت', 'Pause Session') : t('ابدأ جلسة تجريبية', 'Try Demo Session')}
                  </button>
                </div>
              )}

              {activeTab === 'family' && (
                <div className="space-y-3">
                  <div>
                    <p className="text-[11px] text-[#858A83]">{t('مساحة العائلة', 'Family Space')}</p>
                    <h4 className="text-base font-semibold text-[#292F2B] dark:text-[#F2F1EC]">
                      {t('٤ أفراد متصلون بأمان', '4 members safely connected')}
                    </h4>
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedFamily('layan')}
                      className={`flex-1 p-2.5 rounded-xl border text-start transition-colors cursor-pointer ${
                        selectedFamily === 'layan'
                          ? 'bg-[#E9EEE6] border-[#244C3C]/40 dark:bg-[#25302A]'
                          : 'bg-[#FEFDF9] dark:bg-[#1E2521] border-[#E7E7DE] dark:border-[#2D3530]'
                      }`}
                    >
                      <p className="text-xs font-semibold text-[#292F2B] dark:text-[#F2F1EC]">{t('ليان', 'Layan')}</p>
                      <p className="text-[10px] text-[#536B55]">{t('وضع الدراسة', 'Study Focus')}</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedFamily('omar')}
                      className={`flex-1 p-2.5 rounded-xl border text-start transition-colors cursor-pointer ${
                        selectedFamily === 'omar'
                          ? 'bg-[#E9EEE6] border-[#244C3C]/40 dark:bg-[#25302A]'
                          : 'bg-[#FEFDF9] dark:bg-[#1E2521] border-[#E7E7DE] dark:border-[#2D3530]'
                      }`}
                    >
                      <p className="text-xs font-semibold text-[#292F2B] dark:text-[#F2F1EC]">{t('عمر', 'Omar')}</p>
                      <p className="text-[10px] text-[#536B55]">{t('حماية صارمة', 'Strict Shield')}</p>
                    </button>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#FEFDF9] dark:bg-[#1E2521] border border-[#E7E7DE] dark:border-[#2D3530] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#292F2B] dark:text-[#F2F1EC]">
                        {selectedFamily === 'layan' ? t('ليان — ١٣ سنة', 'Layan — Age 13') : t('عمر — ١٠ سنوات', 'Omar — Age 10')}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E9EEE6] text-[#244C3C]">
                        {t('محمي', 'Protected')}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#858A83] leading-relaxed">
                      {selectedFamily === 'layan'
                        ? t('وقت الشاشة اليوم: ١ س ٣٥ د من أصل ٢ س. حجب كامل لريلز وتيك توك.', 'Screen time: 1h 35m of 2h limit. Reels & TikTok fully restricted.')
                        : t('وقت الشاشة اليوم: ١ س ١٤ د من أصل ١ س ٣٠ د. تصفح آمن للأطفال.', 'Screen time: 1h 14m of 1h 30m limit. Child-safe browsing active.')}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'companion' && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 pb-2 border-b border-[#E7E7DE] dark:border-[#2D3530]">
                    <div className="w-7 h-7 rounded-full bg-[#244C3C] text-[#FEFDF9] flex items-center justify-center">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#292F2B] dark:text-[#F2F1EC]">
                        {t('رفيق سكينة', 'Sakina Companion')}
                      </p>
                      <p className="text-[10px] text-[#536B55]">{t('مساحة هادئة بلا أحكام', 'Calm, judgment-free space')}</p>
                    </div>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#E9DFCE]/60 dark:bg-[#2E2B25] text-xs text-[#292F2B] dark:text-[#F2F1EC] leading-relaxed">
                    {t(
                      'أشعر بالتشتت ولا أستطيع التوقف عن التصفح هذا المساء.',
                      'I feel scattered and keep scrolling endlessly tonight.'
                    )}
                  </div>
                  <div className="p-3 rounded-2xl bg-[#FEFDF9] dark:bg-[#1E2521] border border-[#E7E7DE] dark:border-[#2D3530] text-xs text-[#292F2B] dark:text-[#F2F1EC] leading-relaxed">
                    {t(
                      'لا بأس، خذ نفسًا هادئًا للحظة. ما رأيك أن نبدأ معًا تمرين تهدئة لمدة ٦٠ ثانية ثم نقرر بهدوء؟',
                      'That’s okay—take one slow breath. Shall we try a gentle 60-second pause together first?'
                    )}
                  </div>
                </div>
              )}

              {/* Bottom bar inside phone */}
              <div className="pt-3 mt-4 border-t border-[#E7E7DE] dark:border-[#2D3530] flex items-center justify-between text-[11px] text-[#858A83]">
                <span className="inline-flex items-center gap-1 text-[#244C3C] dark:text-[#A8B6A0] font-medium">
                  <Lock className="w-3 h-3" />
                  {t('نموذج تفاعلي', 'Interactive Demo')}
                </span>
                <button
                  type="button"
                  onClick={onLaunchApp}
                  className="inline-flex items-center gap-1 font-medium text-[#244C3C] dark:text-[#E9EEE6] hover:underline cursor-pointer"
                >
                  {t('افتح التطبيق', 'Open App')}
                  {isRtl ? <ArrowLeft className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right / End Info Card */}
        <div className="lg:col-span-4 space-y-4 order-3">
          <div className="p-5 rounded-2xl bg-app-surface border border-app shadow-sakina">
            <div className="flex items-center gap-2.5 text-[#244C3C] dark:text-[#A8B6A0] mb-2">
              <HeartHandshake className="w-5 h-5" />
              <span className="font-semibold text-sm">
                {t('دعم إنساني بلا أحكام', 'Support without judgment')}
              </span>
            </div>
            <p className="text-sm text-app-secondary leading-relaxed">
              {t(
                'رفيق سكينة وميزة شريك المساءلة يساعدانك على الالتزام بهدوء وخصوصية تامة.',
                'The Sakina companion and accountability partner keep you supported privately and kindly.'
              )}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#E9DFCE]/55 dark:bg-[#2E2B25]/70 border border-app">
            <div className="flex items-center gap-2 text-[#8A7042] dark:text-[#D5BC8B] mb-2">
              <Clock className="w-4 h-4" />
              <span className="text-xs font-semibold">
                {t('تقارير واضحة لقرارات أوعى', 'Clear insights, calmer habits')}
              </span>
            </div>
            <p className="text-sm text-app-secondary leading-relaxed">
              {t(
                'تابع تطور عاداتك الرقمية أسبوعيًا مع إمكانية تصدير ملخص PDF منظم.',
                'Track weekly progress across focus, screen time, and protection with clean PDF summaries.'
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
    }, 650);
  };

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5 space-y-5">
          <Badge tone="sand">{t('رفيق سكينة الذكي', 'Sakina AI Companion')}</Badge>
          <h2 className="text-3xl md:text-4xl font-semibold text-app-primary leading-snug">
            {t('لست وحدك في اللحظات الصعبة.', 'You are not alone in vulnerable moments.')}
          </h2>
          <p className="text-app-secondary text-base leading-relaxed">
            {t(
              'عندما يشتد التشتت أو تشعر بضعف أمام عادة رقمية مرهقة، يمنحك رفيق سكينة مساحة هادئة للتوقف والتنفس وإعادة التوازن دون لوم أو أحكام.',
              'When digital urges or distractions feel heavy, the Sakina companion offers a calm, nonjudgmental space to pause, breathe, and regain balance.'
            )}
          </p>
          <ul className="space-y-2.5 text-sm text-app-secondary">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#244C3C] dark:text-[#A8B6A0] shrink-0" />
              <span>{t('حوار عربي طبيعي وداعم بلا أحكام أو ضغط', 'Empathetic Arabic & English guidance without shame')}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#244C3C] dark:text-[#A8B6A0] shrink-0" />
              <span>{t('تجربة "أحتاج إلى لحظة" للتنفس وتهدئة التوتر خلال ٦٠ ثانية', '60-second "I need a moment" breathing & grounding pause')}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#244C3C] dark:text-[#A8B6A0] shrink-0" />
              <span>{t('دعم للعادات الرقمية وليس بديلًا عن الرعاية الطبية أو النفسية', 'Digital wellbeing support—transparently not medical therapy')}</span>
            </li>
          </ul>
          <div className="pt-2">
            <button
              type="button"
              onClick={onTryFullCompanion}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] transition-colors cursor-pointer"
            >
              <span>{t('جرّب رفيق سكينة الآن', 'Try Sakina Companion')}</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Chat Preview */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-app-surface border border-app shadow-sakina-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-app flex items-center justify-between bg-[#E9EEE6]/45 dark:bg-[#25302A]/40">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#244C3C] text-[#FEFDF9] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-app-primary">{t('رفيق سكينة', 'Sakina Companion')}</p>
                  <p className="text-xs text-app-muted">{t('محاكاة محلية فورية', 'Live local simulation')}</p>
                </div>
              </div>
              <Badge tone="sage">{t('متاح الآن', 'Here for you')}</Badge>
            </div>

            <div className="p-6 space-y-4 max-h-[340px] overflow-y-auto">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-start' : 'justify-end'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-[#E9DFCE]/65 dark:bg-[#2E2B25] text-app-primary'
                        : 'bg-[#244C3C] text-[#FEFDF9]'
                    }`}
                  >
                    {state.language === 'ar' ? m.ar : m.en}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-end">
                  <div className="px-4 py-3 rounded-2xl bg-[#E9EEE6] dark:bg-[#25302A] text-xs text-app-secondary">
                    {t('رفيق سكينة يكتب بهدوء...', 'Sakina is replying calmly...')}
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-app bg-app-main/60">
              <p className="text-xs text-app-muted mb-2.5">
                {t('اختر ردًا لتجربة المحادثة:', 'Select a reply to try the conversation:')}
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSelectSuggestion(s)}
                    className="text-xs px-3.5 py-2 rounded-full bg-app-surface border border-app hover:border-[#244C3C] text-app-primary transition-colors cursor-pointer"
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
