import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  User,
  Users,
  Check,
  ArrowLeft,
  ArrowRight,
  Globe,
  Sparkles,
  Home,
} from 'lucide-react';
import { useSakina } from '../context/SakinaContext';
import { SakinaLogo, Switch, Badge } from '../components/ui/SakinaPrimitives';
import type { ProtectionLevel, UserRole } from '../types/sakina';

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    state,
    t,
    toggleLanguage,
    setIntentions,
    setRole,
    setProtectionLevel,
    setProtectionActive,
    updateFocusPrefs,
    updateUserProfile,
    completeOnboarding,
    showToast,
  } = useSakina();

  const [step, setStep] = useState(0); // 0..5
  const [shortVideoPref, setShortVideoPref] = useState(true);
  const [accountabilityPref, setAccountabilityPref] = useState(true);
  const isRtl = state.language === 'ar';

  const intentionOptions = [
    { id: 'protect_self', ar: 'حماية نفسي من المحتوى الضار', en: 'Protect myself from harmful content' },
    { id: 'reduce_shorts', ar: 'تقليل استخدام الفيديوهات القصيرة', en: 'Reduce short-form video scrolling' },
    { id: 'better_habits', ar: 'بناء عادات رقمية أفضل', en: 'Build calmer, healthier digital habits' },
    { id: 'protect_family', ar: 'حماية عائلتي', en: 'Protect my family members' },
    { id: 'help_someone', ar: 'مساعدة شخص آخر على الالتزام', en: 'Support someone else with accountability' },
  ];

  const toggleIntention = (id: string) => {
    const exists = state.intentions.includes(id);
    const next = exists ? state.intentions.filter((i) => i !== id) : [...state.intentions, id];
    setIntentions(next);
  };

  const levels: {
    id: ProtectionLevel;
    titleAr: string;
    titleEn: string;
    descAr: string;
    descEn: string;
    strength: number;
  }[] = [
    {
      id: 'balanced',
      titleAr: 'متوازن',
      titleEn: 'Balanced',
      descAr: 'حماية أساسية للمحتوى الضار مع الحفاظ على مرونة الاستخدام.',
      descEn: 'Essential filtering for harmful content while keeping everyday flexibility.',
      strength: 60,
    },
    {
      id: 'enhanced',
      titleAr: 'مُعزّز',
      titleEn: 'Enhanced',
      descAr: 'حماية أوسع مع تقليل الوصول إلى المواقع والمحتوى المشتت.',
      descEn: 'Broader protection with reduced access to distracting sites and feeds.',
      strength: 85,
    },
    {
      id: 'strict',
      titleAr: 'صارم',
      titleEn: 'Strict',
      descAr: 'مستوى حماية أكثر تشددًا مع قيود إضافية قابلة للتخصيص.',
      descEn: 'Strongest protection with stricter customizable boundaries across categories.',
      strength: 100,
    },
  ];

  const handleFinish = () => {
    completeOnboarding();
    showToast(t('مرحبًا بك في مساحتك الرقمية الجديدة.', 'Welcome to your calm digital space.'));
    navigate('/app/dashboard');
  };

  const handleExistingAccount = () => {
    completeOnboarding();
    navigate('/app/dashboard');
  };

  const totalSteps = 6;
  const progressPct = ((step + 1) / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-app-main text-app-primary flex flex-col">
      {/* Top Bar */}
      <header className="px-4 sm:px-8 py-5 flex items-center justify-between max-w-4xl w-full mx-auto">
        <button type="button" onClick={() => navigate('/')} className="cursor-pointer">
          <SakinaLogo />
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-app bg-app-surface text-xs font-medium text-app-secondary cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{state.language === 'ar' ? 'English' : 'العربية'}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="p-2 rounded-xl border border-app bg-app-surface text-app-secondary hover:text-app-primary cursor-pointer"
            aria-label={t('العودة للموقع', 'Back to website')}
          >
            <Home className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="max-w-xl w-full mx-auto px-5">
        <div className="h-1.5 w-full bg-[#E7E7DE] dark:bg-[#2D3530] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#244C3C] dark:bg-[#4E8E74] transition-all duration-300 rounded-full"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <p className="text-[11px] text-app-muted mt-2 text-end">
          {t(`الخطوة ${step + 1} من ${totalSteps}`, `Step ${step + 1} of ${totalSteps}`)}
        </p>
      </div>

      {/* Step Content */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8">
        <div className="w-full max-w-xl rounded-3xl bg-app-surface border border-app shadow-sakina-lg p-7 sm:p-10">
          {step === 0 && (
            <div className="text-center space-y-6 py-4">
              <div className="w-16 h-16 rounded-2xl bg-[#E9EEE6] dark:bg-[#25302A] text-[#244C3C] dark:text-[#A8B6A0] flex items-center justify-center mx-auto">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div className="space-y-2.5">
                <h1 className="text-3xl font-semibold text-app-primary">
                  {t('مرحبًا بك في سكينة.', 'Welcome to Sakina.')}
                </h1>
                <p className="text-app-secondary text-base leading-relaxed max-w-md mx-auto">
                  {t(
                    'لنبدأ معًا ببناء تجربة رقمية أكثر أمانًا ووعيًا.',
                    'Let’s build a safer, calmer, and more intentional digital experience together.'
                  )}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-4 justify-center">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-7 py-3.5 rounded-2xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] transition-colors cursor-pointer"
                >
                  {t('ابدأ الآن', 'Get Started')}
                </button>
                <button
                  type="button"
                  onClick={handleExistingAccount}
                  className="px-7 py-3.5 rounded-2xl border border-app bg-app-main text-app-primary text-sm font-medium hover:border-[#244C3C]/40 transition-colors cursor-pointer"
                >
                  {t('لدي حساب', 'I Have an Account')}
                </button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <div>
                <Badge tone="sage" className="mb-3">{t('أهدافك', 'Your Intentions')}</Badge>
                <h2 className="text-2xl font-semibold text-app-primary">
                  {t('ما الذي ترغب في تحقيقه مع سكينة؟', 'What would you like to achieve with Sakina?')}
                </h2>
                <p className="text-sm text-app-muted mt-1">
                  {t('يمكنك اختيار أكثر من خيار لتخصيص تجربتك.', 'Select all that resonate with you.')}
                </p>
              </div>

              <div className="space-y-2.5">
                {intentionOptions.map((opt) => {
                  const selected = state.intentions.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleIntention(opt.id)}
                      className={`w-full p-4 rounded-2xl border flex items-center justify-between gap-3 text-start transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#E9EEE6]/70 dark:bg-[#25302A] border-[#244C3C]'
                          : 'bg-app-main border-app hover:border-[#244C3C]/40'
                      }`}
                    >
                      <span className="text-sm font-medium text-app-primary">{t(opt.ar, opt.en)}</span>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          selected ? 'bg-[#244C3C] text-[#FEFDF9]' : 'border border-app-muted/40'
                        }`}
                      >
                        {selected && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <Badge tone="sage" className="mb-3">{t('نوع الحساب', 'Account Role')}</Badge>
                <h2 className="text-2xl font-semibold text-app-primary">
                  {t('كيف ستستخدم سكينة اليوم؟', 'How will you use Sakina today?')}
                </h2>
                <p className="text-sm text-app-muted mt-1">
                  {t(
                    'اختيار الدور يكيّف لوحة التحكم الرئيسية والتنقل حسب احتياجك.',
                    'Your role adapts the main dashboard and navigation to your focus.'
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(
                  [
                    {
                      id: 'personal' as UserRole,
                      icon: <User className="w-6 h-6" />,
                      titleAr: 'شخصي',
                      titleEn: 'Personal',
                      descAr: 'لإدارة تجربتك الرقمية وحمايتها وبناء عادات تركيز أهدأ.',
                      descEn: 'Manage your own protection, focus rituals, and personal wellbeing.',
                    },
                    {
                      id: 'parent' as UserRole,
                      icon: <Users className="w-6 h-6" />,
                      titleAr: 'ولي أمر',
                      titleEn: 'Parent',
                      descAr: 'لإدارة حماية أفراد العائلة ومتابعة تقدمهم وضبط الحدود العمرية.',
                      descEn: 'Oversee family members’ safety, screen limits, and activity summaries.',
                    },
                  ] as const
                ).map((roleOption) => {
                  const selected = state.role === roleOption.id;
                  return (
                    <button
                      key={roleOption.id}
                      type="button"
                      onClick={() => setRole(roleOption.id)}
                      className={`p-6 rounded-2xl border text-start space-y-3 transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#E9EEE6]/70 dark:bg-[#25302A] border-[#244C3C] shadow-sakina'
                          : 'bg-app-main border-app hover:border-[#244C3C]/40'
                      }`}
                    >
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                          selected ? 'bg-[#244C3C] text-[#FEFDF9]' : 'bg-app-surface text-[#244C3C] dark:text-[#A8B6A0]'
                        }`}
                      >
                        {roleOption.icon}
                      </div>
                      <h3 className="text-lg font-semibold text-app-primary">
                        {t(roleOption.titleAr, roleOption.titleEn)}
                      </h3>
                      <p className="text-xs sm:text-sm text-app-secondary leading-relaxed">
                        {t(roleOption.descAr, roleOption.descEn)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <Badge tone="sage" className="mb-3">{t('مستوى الحماية', 'Protection Level')}</Badge>
                <h2 className="text-2xl font-semibold text-app-primary">
                  {t('اختر مستوى الحماية المناسب لك', 'Choose your protection level')}
                </h2>
              </div>

              <div className="space-y-3">
                {levels.map((lvl) => {
                  const selected = state.protectionLevel === lvl.id;
                  return (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setProtectionLevel(lvl.id)}
                      className={`w-full p-5 rounded-2xl border text-start transition-all cursor-pointer ${
                        selected
                          ? 'bg-[#E9EEE6]/75 dark:bg-[#25302A] border-[#244C3C]'
                          : 'bg-app-main border-app hover:border-[#244C3C]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-base font-semibold text-app-primary">
                          {t(lvl.titleAr, lvl.titleEn)}
                        </span>
                        <span className="text-xs font-medium text-[#244C3C] dark:text-[#A8B6A0]">
                          {lvl.strength}%
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-app-secondary leading-relaxed">
                        {t(lvl.descAr, lvl.descEn)}
                      </p>
                      <div className="mt-3 h-1.5 w-full bg-[#E7E7DE] dark:bg-[#2D3530] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#244C3C] dark:bg-[#5E9A80] rounded-full transition-all duration-300"
                          style={{ width: `${lvl.strength}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div>
                <Badge tone="sage" className="mb-3">{t('التفضيلات', 'Preferences')}</Badge>
                <h2 className="text-2xl font-semibold text-app-primary">
                  {t('خصص إعداداتك اليومية', 'Configure your daily preferences')}
                </h2>
              </div>

              <div className="space-y-3">
                {[
                  {
                    titleAr: 'حماية المواقع والمحتوى الضار',
                    titleEn: 'Website & harmful content protection',
                    checked: state.protectionActive,
                    onChange: setProtectionActive,
                  },
                  {
                    titleAr: 'تقييد الفيديوهات القصيرة (Reels و Shorts)',
                    titleEn: 'Short-video restrictions (Reels & Shorts)',
                    checked: shortVideoPref,
                    onChange: setShortVideoPref,
                  },
                  {
                    titleAr: 'تذكيرات وضع التركيز الهادئة',
                    titleEn: 'Gentle Focus Mode reminders',
                    checked: state.focus.remindersEnabled,
                    onChange: (v: boolean) => updateFocusPrefs({ remindersEnabled: v }),
                  },
                  {
                    titleAr: 'دعم شريك المساءلة',
                    titleEn: 'Accountability partner support',
                    checked: accountabilityPref,
                    onChange: setAccountabilityPref,
                  },
                ].map((pref, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-app-main border border-app flex items-center justify-between gap-4"
                  >
                    <span className="text-sm font-medium text-app-primary">{t(pref.titleAr, pref.titleEn)}</span>
                    <Switch checked={pref.checked} onChange={pref.onChange} />
                  </div>
                ))}

                <div className="p-4 rounded-2xl bg-app-main border border-app space-y-2.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-app-primary">{t('هدف الاستخدام اليومي', 'Daily screen-time goal')}</span>
                    <span className="font-semibold text-[#244C3C] dark:text-[#A8B6A0]">
                      {Math.round(state.dailyUsageGoalMinutes / 60)} {t('ساعات', 'hours')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={60}
                    max={360}
                    step={30}
                    value={state.dailyUsageGoalMinutes}
                    onChange={(e) => updateUserProfile({ dailyUsageGoalMinutes: Number(e.target.value) })}
                    className="w-full accent-[#244C3C] cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="text-center space-y-6 py-4">
              <div className="w-16 h-16 rounded-full bg-[#244C3C] text-[#FEFDF9] flex items-center justify-center mx-auto shadow-sakina">
                <Sparkles className="w-7 h-7 text-[#B69B68]" />
              </div>
              <div className="space-y-2.5">
                <h2 className="text-3xl font-semibold text-app-primary">
                  {t('مساحتك الرقمية أصبحت أكثر وعيًا.', 'Your digital space is now more mindful.')}
                </h2>
                <p className="text-sm sm:text-base text-app-secondary max-w-md mx-auto leading-relaxed">
                  {t(
                    `تم إعداد حسابك بوضع "${state.role === 'parent' ? 'ولي أمر' : 'شخصي'}" ومستوى حماية "${
                      state.protectionLevel === 'strict' ? 'صارم' : state.protectionLevel === 'enhanced' ? 'مُعزّز' : 'متوازن'
                    }".`,
                    `Your ${state.role === 'parent' ? 'Parent' : 'Personal'} workspace is ready with ${state.protectionLevel} protection.`
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={handleFinish}
                className="px-8 py-3.5 rounded-2xl bg-[#244C3C] text-[#FEFDF9] text-sm sm:text-base font-medium hover:bg-[#1D3E31] transition-colors shadow-sakina cursor-pointer"
              >
                {t('ادخل إلى سكينة', 'Enter Sakina')}
              </button>
            </div>
          )}

          {/* Navigation Footer for Steps 1..4 */}
          {step >= 1 && step <= 4 && (
            <div className="mt-8 pt-5 border-t border-app flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-app-secondary hover:bg-app-main transition-colors cursor-pointer"
              >
                {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                <span>{t('السابق', 'Back')}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(5, s + 1))}
                className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] transition-colors cursor-pointer"
              >
                <span>{t('متابعة', 'Continue')}</span>
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
