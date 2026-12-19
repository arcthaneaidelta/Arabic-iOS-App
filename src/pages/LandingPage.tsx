import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ShieldCheck,
  PlaySquare,
  Timer,
  Lock,
  Users,
  HeartHandshake,
  ChevronDown,
  Globe,
  Menu,
  X,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  EyeOff,
  Sliders,
  FileBarChart2,
  Mail,
  Sparkles,
  Smartphone,
  Zap,
} from 'lucide-react';
import { useSakina } from '../context/SakinaContext';
import { SakinaLogo, Badge, Modal, Switch, formatMinutes } from '../components/ui/SakinaPrimitives';
import { InteractiveProductPreview, LandingAICompanionSection } from '../components/landing/LandingInteractive';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { state, t, toggleLanguage, showToast } = useSakina();
  const prefersReduced = useReducedMotion();
  const isRtl = state.language === 'ar';

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [heroShieldOn, setHeroShieldOn] = useState(true);
  const [heroBlockedCount, setHeroBlockedCount] = useState(7);
  const [heroLastAlert, setHeroLastAlert] = useState<string | null>(null);
  const [selectedFamilyId, setSelectedFamilyId] = useState(state.familyMembers[1]?.id || 'layan');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [featureModal, setFeatureModal] = useState<null | {
    titleAr: string;
    titleEn: string;
    bodyAr: string;
    bodyEn: string;
    route: string;
  }>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: relY * -5, y: relX * 7 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  const triggerHeroBlock = () => {
    setHeroBlockedCount((c) => c + 1);
    setHeroLastAlert('example-adult.test');
    window.setTimeout(() => setHeroLastAlert(null), 2600);
  };

  const openApp = (skipOnboarding = false) => {
    if (skipOnboarding || state.onboardingCompleted) {
      navigate('/app/dashboard');
    } else {
      navigate('/app/onboarding');
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.includes('@') || !contactForm.message.trim()) {
      setContactError(
        t('يرجى إدخال الاسم وبريد إلكتروني صحيح ورسالتك.', 'Please enter your name, a valid email, and your message.')
      );
      return;
    }
    setContactError('');
    setContactSent(true);
    showToast(t('تم تسجيل رسالتك التجريبية بنجاح.', 'Your demo inquiry has been recorded.'));
  };

  const navItems = [
    { id: 'hero', ar: 'الرئيسية', en: 'Home' },
    { id: 'features', ar: 'المميزات', en: 'Features' },
    { id: 'how-it-works', ar: 'كيف تعمل', en: 'How It Works' },
    { id: 'family', ar: 'العائلة', en: 'Family' },
    { id: 'faq', ar: 'الأسئلة الشائعة', en: 'FAQ' },
  ];

  const faqs = [
    {
      qAr: 'ما هي سكينة؟',
      qEn: 'What is Sakina?',
      aAr: 'سكينة هي منظومة متكاملة للصحة الرقمية وحماية العائلة على الإنترنت، مصممة لمساعدة الأفراد والأسر على تقليل التشتت، وتصفية المحتوى الضار، وبناء عادات رقمية أهدأ دون تعقيد.',
      aEn: 'Sakina is a digital wellbeing and family internet protection ecosystem designed to filter harmful content, reduce short-form distraction, and encourage healthier digital habits calmly.',
    },
    {
      qAr: 'كيف تعمل حماية المواقع؟',
      qEn: 'How does website protection work?',
      aAr: 'تتيح لك سكينة اختيار مستوى الحماية المناسب (متوازن، مُعزّز، صارم) وتخصيص الفئات وقوائم السماح والحجب. في التطبيق الفعلي لـ iOS وAndroid تعمل الحماية عبر أدوات النظام الأصلية المعتمدة.',
      aEn: 'Sakina lets you choose a protection tier (Balanced, Enhanced, Strict) and customize categories and domain rules. In production iOS and Android apps, enforcement uses native platform filtering frameworks.',
    },
    {
      qAr: 'هل يمكن تخصيص مستويات الحماية؟',
      qEn: 'Can protection levels be customized?',
      aAr: 'نعم، يمكنك التبديل بين المستويات الثلاثة في أي وقت، أو تفعيل وإيقاف فئات محتوى محددة وإضافة نطاقات مخصصة لكل فرد من العائلة.',
      aEn: 'Yes. You can switch between three preset levels at any time, toggle individual content categories, and configure custom blocked or allowed domains.',
    },
    {
      qAr: 'هل يمكن للوالدين متابعة نشاط العائلة؟',
      qEn: 'Can parents manage family activity?',
      aAr: 'نعم، يوفر وضع ولي الأمر لوحة مخصصة لإدارة أجهزة الأبناء، وضبط مستويات الحماية، وحدود الشاشة، ووضع الدراسة، ومتابعة ملخص النشاط بوضوح.',
      aEn: 'Yes. Parent mode provides a dedicated workspace to manage children’s protection levels, screen-time limits, study focus schedules, and activity summaries.',
    },
    {
      qAr: 'هل يمكن تقييد Reels وShorts؟',
      qEn: 'Can Reels and Shorts be restricted?',
      aAr: 'نعم، خصصت سكينة شاشة مستقلة للتحكم في الفيديوهات القصيرة (Instagram Reels وYouTube Shorts وTikTok) بخيارات التقييد الكامل أو أثناء التركيز أو بحد يومي.',
      aEn: 'Yes. Sakina includes a dedicated Distraction Control center for Instagram Reels, YouTube Shorts, and TikTok with full, focus-only, daily-limit, or gentle reminder options.',
    },
    {
      qAr: 'كيف يعمل وضع التركيز؟',
      qEn: 'How does Focus Mode work?',
      aAr: 'يوفر وضع التركيز بيئة هادئة خالية من التشتت مع مؤقت قابل للتخصيص، وتقييد مؤقت للمحتوى القصير والمواقع المشتتة، مع متابعة تقدمك الأسبوعي.',
      aEn: 'Focus Mode creates a calm, distraction-free session with preset or custom timers, temporary distraction restrictions, and weekly progress tracking.',
    },
    {
      qAr: 'ما هو رفيق سكينة الذكي؟',
      qEn: 'What is the Sakina AI Companion?',
      aAr: 'رفيق حواري داعم يرافقك في لحظات التوتر أو الرغبة في التصفح القهري، ويقدم تمرين "أحتاج إلى لحظة" للتنفس واستعادة التوازن دون أحكام. وهو أداة مساندة للعادات الرقمية وليس بديلًا عن المختص النفسي.',
      aEn: 'An empathetic wellbeing companion that supports you during urges or distraction and includes a 60-second grounding pause. It supports digital habits and is not medical or clinical therapy.',
    },
    {
      qAr: 'هل يدعم التطبيق العربية والإنجليزية؟',
      qEn: 'Does the app support Arabic and English?',
      aAr: 'نعم، سكينة مصممة بالعربية أولًا بتجربة RTL أصيلة، مع دعم كامل للغة الإنجليزية وتبديل فوري للاتجاه والواجهة.',
      aEn: 'Yes. Sakina is crafted Arabic-first with native RTL typography, alongside full English localization and instant LTR/RTL switching.',
    },
    {
      qAr: 'هل يتوفر التطبيق على iOS وAndroid؟',
      qEn: 'Will Sakina be available on iOS and Android?',
      aAr: 'هذا العرض يمثل النموذج التفاعلي الكامل لتجربة المنتج، على أن يتم بناء التطبيقين الأصليين باستخدام Swift/SwiftUI لـ iOS (مع FamilyControls وDeviceActivity) وKotlin لـ Android.',
      aEn: 'This web experience is the full interactive product prototype. The planned native launch targets iOS (Swift/SwiftUI with FamilyControls & DeviceActivity) and Android (Kotlin).',
    },
  ];

  const selectedMember =
    state.familyMembers.find((m) => m.id === selectedFamilyId) || state.familyMembers[1] || state.familyMembers[0];

  return (
    <div className="min-h-screen bg-app-main text-app-primary">
      {/* Luxury Adaptive Sticky Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-app-surface/94 backdrop-blur-xl border-b border-app py-3 shadow-sakina'
            : 'bg-gradient-to-b from-[#07110D]/80 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <button type="button" onClick={() => scrollToSection('hero')} className="cursor-pointer">
            <SakinaLogo light={!scrolled} />
          </button>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-semibold transition-colors cursor-pointer ${
                  scrolled
                    ? 'text-app-secondary hover:text-[#0F3D2E] dark:hover:text-white'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {t(item.ar, item.en)}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLanguage}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                scrolled
                  ? 'text-app-primary hover:bg-app-subtle'
                  : 'text-white/90 hover:bg-white/12 border border-white/15'
              }`}
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{state.language === 'ar' ? 'English' : 'العربية'}</span>
            </button>
            <button
              type="button"
              onClick={() => openApp(true)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                scrolled
                  ? 'text-app-primary hover:bg-app-subtle'
                  : 'text-white hover:bg-white/12'
              }`}
            >
              {t('تسجيل الدخول', 'Sign In')}
            </button>
            <button
              type="button"
              onClick={() => openApp(false)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                scrolled ? 'btn-sakina-primary' : 'btn-sakina-light'
              }`}
            >
              {t('تجربة التطبيق', 'Try the App')}
            </button>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border ${
                scrolled
                  ? 'text-app-primary border-app bg-app-main'
                  : 'text-white border-white/20 bg-white/10'
              }`}
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{state.language === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className={`p-2 rounded-xl ${scrolled ? 'text-app-primary' : 'text-white'}`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-app-surface border-b border-app px-5 py-5 space-y-3 shadow-luxury">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-start py-2 text-base font-semibold text-app-primary"
              >
                {t(item.ar, item.en)}
              </button>
            ))}
            <div className="pt-3 border-t border-app flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => openApp(false)}
                className="btn-sakina-primary w-full py-3 rounded-xl text-sm font-bold"
              >
                {t('تجربة التطبيق', 'Try the App')}
              </button>
              <button
                type="button"
                onClick={() => openApp(true)}
                className="w-full py-2.5 rounded-xl border border-app text-sm font-semibold text-app-primary"
              >
                {t('تسجيل الدخول', 'Sign In')}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* CINEMATIC FULL-BLEED ARCHITECTURAL HERO */}
      <section
        id="hero"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={resetTilt}
        className="relative min-h-[96vh] pt-28 pb-20 md:pt-36 md:pb-24 overflow-hidden flex items-center bg-[#08130F] text-white"
      >
        {/* Full-bleed bespoke architectural sanctuary photography with live slow motion */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <img
            src="/images/sakina-hero.jpg"
            alt=""
            className="animate-ken-burns w-full h-full object-cover object-center opacity-80"
          />
          {/* Rich editorial obsidian-emerald contrast vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(110deg, rgba(6,16,13,0.92) 0%, rgba(9,24,19,0.68) 48%, rgba(6,16,13,0.86) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,16,13,0.45) 0%, transparent 32%, transparent 72%, rgba(6,16,13,0.94) 100%)',
            }}
          />
          {/* Subtle animated golden morning light sheen */}
          <div
            className="animate-shimmer-beam absolute -top-24 ltr:right-[14%] rtl:left-[14%] w-[560px] h-[560px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(223,186,114,0.22) 0%, rgba(25,95,70,0.14) 42%, transparent 72%)',
            }}
          />
        </div>

        {/* Hero Foreground */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Flagship Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, y: prefersReduced ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <Badge tone="glass">
                <Sparkles className="w-3.5 h-3.5 text-[#DFBA72]" />
                <span>{t('منظومة الصحة الرقمية وحماية العائلة لـ iOS و Android', 'Arabic-First Digital Wellbeing for iOS & Android')}</span>
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-white leading-[1.15] tracking-tight">
                {t('عالمك الرقمي، أكثر أمانًا وطمأنينة.', 'Your digital world, calmer and protected.')}
              </h1>

              <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
                {t(
                  'مع سكينة، خذ خطوة نحو إنترنت أكثر أمانًا لك ولعائلتك. حماية ذكية، تقييد للمحتوى القصير، عادات رقمية أهدأ، ودعم إنساني في اللحظات التي تحتاج فيها إليه.',
                  'Take a calm step toward a safer internet for yourself and your family. Intelligent filtering, short-form boundaries, deep focus, and empathetic support.'
                )}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => openApp(false)}
                  className="btn-sakina-light inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl text-sm sm:text-base font-bold cursor-pointer"
                >
                  <span>{t('ابدأ رحلتك الآن', 'Begin Your Journey')}</span>
                  {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('preview')}
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/16 border border-white/20 backdrop-blur-md text-white text-sm sm:text-base font-semibold transition-all cursor-pointer"
                >
                  <span>{t('جرّب التطبيق حيًا', 'Live Interactive Demo')}</span>
                </button>
              </div>

              {/* Luxury Trust Strip */}
              <div className="pt-4 flex flex-wrap items-center gap-x-7 gap-y-2 text-xs sm:text-sm text-white/75">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#4ADE80]" />
                  {t('حماية ذكية بـ ٣ مستويات', '3-Tier Smart Protection')}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#DFBA72]" />
                  {t('تقييد Reels و Shorts', 'Reels & Shorts Control')}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#63B898]" />
                  {t('عربي أولًا + English', 'Arabic-First + English')}
                </span>
              </div>
            </motion.div>

            {/* LIVE INTERACTIVE TITANIUM DEVICE RIGHT IN THE HERO */}
            <motion.div
              initial={{ opacity: 0, y: prefersReduced ? 0 : 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex justify-center"
            >
              <div
                style={{
                  transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transition: 'transform 220ms ease-out',
                }}
                className="relative w-full max-w-[332px] animate-float-gentle"
              >
                {/* Floating Glass Telemetry Badge 1 */}
                <div className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#0D1E18]/90 backdrop-blur-xl border border-white/15 shadow-luxury absolute -top-5 ltr:-left-10 rtl:-right-10 z-20">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#4ADE80] animate-pulse" />
                  <span className="text-xs font-bold text-white">
                    {heroShieldOn ? t('درع سكينة نشط', 'Sakina Shield Live') : t('الحماية متوقفة', 'Shield Paused')}
                  </span>
                </div>

                {/* Floating Glass Telemetry Badge 2 */}
                <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white text-[#0B1914] shadow-luxury absolute bottom-10 ltr:-right-8 rtl:-left-8 z-20">
                  <Timer className="w-4 h-4 text-[#0F3D2E]" />
                  <span className="text-xs font-bold">{t('٧٠ دقيقة تركيز اليوم', '70m Focus Today')}</span>
                </div>

                {/* Titanium Frame */}
                <div className="rounded-[44px] bg-gradient-to-b from-[#394540] via-[#1C2420] to-[#0C1210] p-[10px] shadow-luxury border border-white/20">
                  <div className="rounded-[35px] bg-[#0B1612] p-4 space-y-3.5 text-white relative overflow-hidden">
                    <div className="w-24 h-5 bg-black rounded-full mx-auto flex items-center justify-end px-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]" />
                    </div>

                    {/* Live Blocked Alert Toast inside phone */}
                    {heroLastAlert && (
                      <div className="px-3 py-2 rounded-xl bg-[#1A4A38] border border-[#4ADE80]/30 text-[11px] flex items-center justify-between">
                        <span className="font-semibold text-[#9CE0C4]">{t('تم الحجب تلقائيًا', 'Blocked')}</span>
                        <span className="text-white/90 font-mono text-[10px]" dir="ltr">{heroLastAlert}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1">
                      <div>
                        <p className="text-[11px] text-white/60">{t('أهلًا بك، أحمد', 'Welcome, Ahmad')}</p>
                        <p className="text-sm font-bold text-white">{t('مساحتك الرقمية هادئة', 'Your space is serene')}</p>
                      </div>
                      <Switch checked={heroShieldOn} onChange={setHeroShieldOn} ariaLabel="Hero live shield toggle" />
                    </div>

                    {/* Live Shield Status Card */}
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-[#164A37] to-[#0C2B20] border border-white/12 space-y-2.5">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#9CE0C4] font-semibold">{t('مستوى الحماية', 'Shield Tier')}</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#DFBA72] text-[#0B1914] font-bold text-[10px]">
                          {t('مُعزّز', 'Enhanced')}
                        </span>
                      </div>
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-3xl font-bold tabular-nums">{heroShieldOn ? '98%' : '0%'}</p>
                          <p className="text-[10px] text-white/70 mt-0.5">
                            {t('توازن رقمي أهدأ هذا الأسبوع', 'Calmer balance this week')}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={triggerHeroBlock}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-[10px] font-bold text-white transition-colors cursor-pointer"
                        >
                          <Zap className="w-3 h-3 text-[#DFBA72]" />
                          {t('جرّب الحجب', 'Test')}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-2xl bg-white/6 border border-white/10">
                        <p className="text-[10px] text-white/60">{t('محاولات محجوبة', 'Blocked Today')}</p>
                        <p className="text-base font-bold text-white tabular-nums mt-0.5">{heroBlockedCount}</p>
                      </div>
                      <div className="p-3 rounded-2xl bg-white/6 border border-white/10">
                        <p className="text-[10px] text-white/60">{t('أفراد العائلة', 'Family Safe')}</p>
                        <p className="text-base font-bold text-[#9CE0C4] mt-0.5">4 / 4</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => openApp(false)}
                      className="w-full py-2.5 rounded-xl bg-white text-[#0B1914] text-xs font-bold hover:bg-[#EAF3EE] transition-colors cursor-pointer"
                    >
                      {t('افتح النموذج الكامل', 'Open Full Interactive App')}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => scrollToSection('preview')}
              className="inline-flex flex-col items-center gap-1.5 text-xs font-medium text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              <span>{t('استكشف التجربة التفاعلية', 'Explore live preview')}</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </button>
          </div>
        </div>
      </section>

      {/* LIVE INTERACTIVE STUDIO */}
      <div id="preview">
        <InteractiveProductPreview onLaunchApp={() => openApp(false)} />
      </div>

      {/* PROBLEM & MISSION SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-app-surface border-y border-app">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <Badge tone="sand" className="mb-4">{t('رسالة سكينة', 'Our Philosophy')}</Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-app-primary leading-tight tracking-tight">
              {t(
                'الإنترنت يفتح عوالم كثيرة، لكن ليس كل ما فيه يستحق الوصول إليه.',
                'The internet opens countless doors—yet not everything behind them deserves your peace.'
              )}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                titleAr: 'المحتوى الضار',
                titleEn: 'Harmful Content',
                descAr:
                  'التعرض المفاجئ أو المتكرر للمواقع الإباحية والمحتوى غير اللائق يرهق الأفراد ويقلق الأسر. تضع سكينة طبقة حماية هادئة وواضحة تمنع الوصول قبل حدوثه.',
                descEn:
                  'Unwanted exposure to adult and explicit content weighs on individuals and families alike. Sakina provides a calm, configurable layer of protection.',
              },
              {
                num: '02',
                titleAr: 'التشتت الرقمي',
                titleEn: 'Digital Distraction',
                descAr:
                  'المقاطع القصيرة المتتابعة تسرق ساعات اليوم دون شعور. تمنحك سكينة أدوات عملية لتقييد Reels وShorts واستعادة حضورك الذهني.',
                descEn:
                  'Endless short-form feeds quietly drain hours of focus. Sakina gives you intentional boundaries for Reels, Shorts, and TikTok.',
              },
              {
                num: '03',
                titleAr: 'العادات غير الصحية',
                titleEn: 'Compulsive Habits',
                descAr:
                  'التغيير لا ينجح باللوم أو التقييد القاسي وحده، بل بالمساءلة الهادئة والدعم الإنساني في لحظات الضعف. هذا هو جوهر تجربة سكينة.',
                descEn:
                  'Lasting change never comes from shame alone—it grows through gentle accountability, focus rituals, and empathetic support.',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-3xl p-8 bg-app-main border border-app hover:border-[#0F3D2E]/35 transition-all space-y-4 shadow-sakina"
              >
                <span className="inline-flex w-11 h-11 rounded-2xl bg-[#0F3D2E] text-[#DFBA72] items-center justify-center text-sm font-bold">
                  {item.num}
                </span>
                <h3 className="text-xl font-bold text-app-primary">{t(item.titleAr, item.titleEn)}</h3>
                <p className="text-sm text-app-secondary leading-relaxed">{t(item.descAr, item.descEn)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE FEATURES — $5M EDITORIAL BENTO GRID */}
      <section id="features" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <Badge tone="sage" className="mb-4">{t('القدرات الأساسية', 'Core Ecosystem')}</Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-app-primary leading-tight tracking-tight">
              {t('ست ركائز متكاملة لحياة رقمية أكثر اتزانًا', 'Six flagship pillars for a calmer digital life')}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => openApp(false)}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0F3D2E] dark:text-[#74B49B] hover:underline cursor-pointer"
          >
            <span>{t('استكشف كل المميزات في التطبيق', 'Explore all features in app')}</span>
            {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Feature 1 — Obsidian-Emerald Hero Bento */}
          <div className="md:col-span-7 rounded-[30px] p-8 sm:p-10 bg-gradient-to-br from-[#0B1E17] via-[#0F3528] to-[#0B1C16] text-white shadow-luxury flex flex-col justify-between gap-8 border border-white/10">
            <div className="space-y-4 max-w-lg">
              <Badge tone="glass">
                <ShieldCheck className="w-3.5 h-3.5 text-[#DFBA72]" />
                <span>{t('٠١ — حماية ذكية', '01 — Smart Protection')}</span>
              </Badge>
              <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
                {t('تصفية المواقع الضارة بثلاثة مستويات واضحة', 'Intelligent filtering across three clear tiers')}
              </h3>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                {t(
                  'اختر بين المستوى المتوازن أو المُعزّز أو الصارم، وتحكم في ٧ فئات محتوى وقوائم الحجب والسماح المخصصة.',
                  'Switch seamlessly between Balanced, Enhanced, and Strict tiers, customize 7 categories, and manage custom domain rules.'
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-white/12">
              <div className="flex gap-2 text-xs font-semibold">
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-white">{t('متوازن', 'Balanced')}</span>
                <span className="px-3.5 py-1.5 rounded-full bg-[#DFBA72] text-[#0B1914] font-bold">{t('مُعزّز', 'Enhanced')}</span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/10 text-white">{t('صارم', 'Strict')}</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  setFeatureModal({
                    titleAr: 'حماية ذكية للمواقع والمحتوى',
                    titleEn: 'Smart Website & Content Protection',
                    bodyAr:
                      'توفر سكينة ٧ فئات محتوى قابلة للتخصيص مع قواعد نطاقات مخصصة ومحاكاة فورية لأحداث الحجب داخل النموذج.',
                    bodyEn:
                      'Configure 7 content categories, custom blocked/allowed domains, and test live protection simulations inside the prototype.',
                    route: '/app/protection',
                  })
                }
                className="text-xs font-bold text-[#DFBA72] hover:underline cursor-pointer"
              >
                {t('اكتشف المزيد', 'Discover more')}
              </button>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="md:col-span-5 rounded-[30px] p-8 bg-app-surface border border-app shadow-sakina-lg flex flex-col justify-between gap-6">
            <div className="space-y-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#F5EFE3] dark:bg-[#2B2418] flex items-center justify-center text-[#8A6727] dark:text-[#DFBA72]">
                <PlaySquare className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-app-primary">{t('تحكم في المحتوى القصير', 'Short-Form Control')}</h3>
              <p className="text-sm text-app-secondary leading-relaxed">
                {t(
                  'قيّد Instagram Reels وYouTube Shorts وTikTok بالطريقة التي تناسب يومك: حجب كامل، أثناء التركيز، أو بحد يومي.',
                  'Tame Instagram Reels, YouTube Shorts, and TikTok with full blocks, focus-only rules, or mindful daily limits.'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app/distraction-control')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F3D2E] dark:text-[#74B49B] hover:underline cursor-pointer"
            >
              <span>{t('افتح التحكم في المحتوى القصير', 'Open Distraction Control')}</span>
              {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

          {/* Feature 3 */}
          <div className="md:col-span-4 rounded-[28px] p-7 bg-app-surface border border-app shadow-sakina flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#E6F4EE] dark:bg-[#18352B] text-[#0F3D2E] dark:text-[#74B49B] flex items-center justify-center">
                <Timer className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-app-primary">{t('وضع التركيز', 'Focus Mode')}</h3>
              <p className="text-sm text-app-secondary leading-relaxed">
                {t(
                  'جلسات تركيز هادئة بمؤقت حقيقي وجدولة مرنة تمنحك مساحة صافية للعمل أو الدراسة.',
                  'Distraction-free sessions with a real interactive timer and customizable schedules.'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app/focus')}
              className="text-sm font-bold text-[#0F3D2E] dark:text-[#74B49B] hover:underline text-start cursor-pointer"
            >
              {t('جرّب جلسة تركيز', 'Try Focus Mode')}
            </button>
          </div>

          {/* Feature 4 */}
          <div className="md:col-span-4 rounded-[28px] p-7 bg-app-surface border border-app shadow-sakina flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#E6F4EE] dark:bg-[#18352B] text-[#0F3D2E] dark:text-[#74B49B] flex items-center justify-center">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-app-primary">{t('حماية ضد التجاوز', 'Tamper Safeguards')}</h3>
              <p className="text-sm text-app-secondary leading-relaxed">
                {t(
                  'قفل إعدادات الحماية، ومراقبة سلامة المرشحات، وتنبيهات التعديل غير المصرح به بوضوح معماري.',
                  'Settings lock, filter integrity monitoring, and unauthorized-change alerts for native iOS & Android.'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app/integrity')}
              className="text-sm font-bold text-[#0F3D2E] dark:text-[#74B49B] hover:underline text-start cursor-pointer"
            >
              {t('استعرض سلامة الحماية', 'Inspect Safeguards')}
            </button>
          </div>

          {/* Feature 5 */}
          <div className="md:col-span-4 rounded-[28px] p-7 bg-app-surface border border-app shadow-sakina flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#F5EFE3] dark:bg-[#2B2418] text-[#8A6727] dark:text-[#DFBA72] flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-app-primary">{t('العائلة والمساءلة', 'Family & Accountability')}</h3>
              <p className="text-sm text-app-secondary leading-relaxed">
                {t(
                  'اربط أفراد عائلتك أو شريك مساءلة موثوق لمتابعة التقدم العام دون انتهاك الخصوصية الشخصية.',
                  'Connect family members or a trusted accountability partner with privacy-first progress sharing.'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app/family')}
              className="text-sm font-bold text-[#0F3D2E] dark:text-[#74B49B] hover:underline text-start cursor-pointer"
            >
              {t('استعرض إدارة العائلة', 'View Family Space')}
            </button>
          </div>

          {/* Feature 6 */}
          <div className="md:col-span-12 rounded-[28px] p-7 md:p-9 bg-[#0B1C16] text-white shadow-luxury flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-white/10">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-[#DFBA72] shrink-0">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{t('رفيق سكينة الذكي + لحظة هدوء ٦٠ ثانية', 'Sakina AI Companion + 60s Grounding Pause')}</h3>
                <p className="text-sm text-white/75 mt-1.5 leading-relaxed">
                  {t(
                    'رفيق داعم ومتعاطف يرافقك في لحظات الضعف أو التشتت، مع تجربة "أحتاج إلى لحظة" للتنفس الهادئ واستعادة التوازن.',
                    'An empathetic companion for vulnerable moments, complete with a full-screen 60-second breathing pause.'
                  )}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app/companion')}
              className="btn-sakina-light px-6 py-3 rounded-xl text-sm font-bold shrink-0 cursor-pointer"
            >
              {t('تحدث مع رفيق سكينة', 'Talk to Sakina')}
            </button>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-app-surface border-y border-app">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge tone="sage" className="mb-4">{t('كيف تعمل سكينة', 'How It Works')}</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-app-primary">
              {t('أربع خطوات هادئة نحو توازن رقمي مستدام', 'Four calm steps toward lasting digital balance')}
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="hidden md:block absolute top-6 inset-x-12 h-[1px] bg-border-color" aria-hidden="true" />
            {[
              { step: '01', titleAr: 'اختر مستوى الحماية', titleEn: 'Choose Your Tier', descAr: 'حدد ما يناسبك بين المتوازن أو المُعزّز أو الصارم في أقل من دقيقة.', descEn: 'Pick Balanced, Enhanced, or Strict protection in under a minute.' },
              { step: '02', titleAr: 'خصص تجربتك الرقمية', titleEn: 'Personalize Boundaries', descAr: 'اضبط حدود الفيديوهات القصيرة، وأوقات التركيز، وملفات أفراد العائلة.', descEn: 'Configure short-video limits, Focus schedules, and family profiles.' },
              { step: '03', titleAr: 'تابع تقدمك وعاداتك', titleEn: 'Track Real Progress', descAr: 'اطّلع على تقارير واضحة لوقت الشاشة وجلسات التركيز وأحداث الحماية.', descEn: 'Review clear weekly insights on screen time, focus, and protection.' },
              { step: '04', titleAr: 'ابنِ حياة أكثر توازنًا', titleEn: 'Build Calm Rituals', descAr: 'استعن برفيق سكينة وشريك المساءلة لتحويل الوعي إلى عادة يومية.', descEn: 'Lean on Sakina Companion and accountability to make calm habits stick.' },
            ].map((item) => (
              <div key={item.step} className="relative flex md:flex-col items-start gap-4 md:gap-5">
                <div className="relative z-10 w-12 h-12 rounded-2xl bg-[#0F3D2E] text-[#DFBA72] flex items-center justify-center text-sm font-bold shrink-0 shadow-sakina">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-app-primary">{t(item.titleAr, item.titleEn)}</h3>
                  <p className="text-sm text-app-secondary mt-2 leading-relaxed">{t(item.descAr, item.descEn)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAMILY SECTION */}
      <section id="family" className="py-24 md:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <Badge tone="sage">{t('حماية العائلة', 'Family Protection')}</Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-app-primary leading-tight tracking-tight">
              {t('راحة بالك تبدأ عندما تعرف أن عائلتك بأمان.', 'Peace of mind starts when your family is safe.')}
            </h2>
            <p className="text-base text-app-secondary leading-relaxed">
              {t(
                'صُمّمت مساحة العائلة في سكينة لتمنح الوالدين رؤية واضحة وتحكمًا مرنًا يحترم عمر كل فرد ويبني الثقة بدل الرقابة المزعجة.',
                'Sakina’s family workspace gives parents calm visibility and age-appropriate safeguards that build trust rather than tension.'
              )}
            </p>
            <button
              type="button"
              onClick={() => navigate('/app/family')}
              className="btn-sakina-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold cursor-pointer"
            >
              <span>{t('استكشف لوحة العائلة', 'Explore Family Dashboard')}</span>
              {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[30px] bg-app-surface border border-app shadow-sakina-lg p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-base font-bold text-app-primary">{t('أفراد عائلة أحمد', 'Ahmad’s Family Space')}</h3>
                  <p className="text-xs text-app-muted">{t('اضغط على أي ملف لعرض تفاصيل الحماية', 'Click any member to inspect protection status')}</p>
                </div>
                <Badge tone="forest">{t('جميع الأجهزة محمية', 'All Devices Protected')}</Badge>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {state.familyMembers.map((member) => {
                  const active = selectedMember.id === member.id;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => setSelectedFamilyId(member.id)}
                      className={`p-4 rounded-2xl border-2 text-start transition-all cursor-pointer ${
                        active
                          ? 'sakina-option-selected'
                          : 'bg-app-main border-app text-app-primary hover:border-[#0F3D2E]/40'
                      }`}
                    >
                      <div
                        className="w-10 h-10 rounded-full text-white flex items-center justify-center text-xs font-bold mb-2.5 border border-white/20"
                        style={{ backgroundColor: member.avatarTone }}
                      >
                        {member.initials}
                      </div>
                      <p className={`text-sm font-bold ${active ? 'text-white' : 'text-app-primary'}`}>
                        {t(member.nameAr, member.nameEn)}
                      </p>
                      <p className={`text-[11px] mt-0.5 ${active ? 'text-white/75' : 'text-app-muted'}`}>
                        {t(member.relationAr, member.relationEn)}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-app-main border border-app p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-bold text-app-primary">
                      {t(selectedMember.nameAr, selectedMember.nameEn)} — {t(selectedMember.relationAr, selectedMember.relationEn)}
                    </p>
                    <p className="text-xs text-app-muted mt-0.5">
                      {t(selectedMember.recentActivityAr, selectedMember.recentActivityEn)}
                    </p>
                  </div>
                  <Badge tone="forest">
                    {selectedMember.protectionLevel === 'strict'
                      ? t('حماية صارمة', 'Strict')
                      : selectedMember.protectionLevel === 'enhanced'
                      ? t('حماية مُعزّزة', 'Enhanced')
                      : t('حماية متوازنة', 'Balanced')}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3.5 rounded-xl bg-app-surface border border-app">
                    <p className="text-[11px] text-app-muted">{t('وقت الشاشة', 'Screen Time')}</p>
                    <p className="text-sm font-bold text-app-primary mt-0.5">
                      {formatMinutes(selectedMember.screenTimeMinutes, state.language)}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-app-surface border border-app">
                    <p className="text-[11px] text-app-muted">{t('جلسات التركيز', 'Focus / Wk')}</p>
                    <p className="text-sm font-bold text-[#0F3D2E] dark:text-[#74B49B] mt-0.5">
                      {selectedMember.focusSessionsWeek}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-app-surface border border-app">
                    <p className="text-[11px] text-app-muted">{t('أحداث محجوبة', 'Blocked / Wk')}</p>
                    <p className="text-sm font-bold text-app-primary mt-0.5">
                      {selectedMember.blockedAttemptsWeek}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI COMPANION — LUXURY SANCTUARY DARK BAND */}
      <LandingAICompanionSection onTryFullCompanion={() => navigate('/app/companion')} />

      {/* PRIVACY & TRUST */}
      <section id="privacy" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-[32px] bg-app-surface border border-app p-8 md:p-12 shadow-sakina-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <Badge tone="gold">{t('الخصوصية والثقة', 'Privacy & Trust')}</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-app-primary leading-tight">
                {t('خصوصيتك ليست ميزة إضافية. إنها أساس التجربة.', 'Privacy is not an add-on. It is the foundation.')}
              </h2>
              <p className="text-sm sm:text-base text-app-secondary leading-relaxed">
                {t(
                  'تعتمد رؤية سكينة على تقليل جمع البيانات ومنح المستخدم والعائلة تحكمًا شفافًا في ما يُشارك وما يبقى خاصًا.',
                  'Sakina is designed around data minimization and transparent user control—clearly distinguishing prototype simulations from native production APIs.'
                )}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: <Sliders className="w-5 h-5" />, titleAr: 'إعدادات حماية بيدك', titleEn: 'Transparent Controls', descAr: 'أنت تختار مستوى الحماية والفئات المفعلة دون قرارات مخفية.', descEn: 'You configure protection levels and active categories with full visibility.' },
                { icon: <EyeOff className="w-5 h-5" />, titleAr: 'مساءلة تحترم الخصوصية', titleEn: 'Dignity-First Accountability', descAr: 'يرى شريك المساءلة التقدم العام فقط دون كشف سجل التصفح التفصيلي.', descEn: 'Partners see progress milestones without exposing raw browsing logs.' },
                { icon: <FileBarChart2 className="w-5 h-5" />, titleAr: 'تقارير واضحة ومفهومة', titleEn: 'Actionable Insights', descAr: 'ملخصات مرئية تساعد على تحسين العادات بدل التتبع المرهق.', descEn: 'Habit summaries designed to empower rather than surveil.' },
                { icon: <Smartphone className="w-5 h-5" />, titleAr: 'معمارية أصلية لـ iOS وAndroid', titleEn: 'Native iOS & Android', descAr: 'مبنية على تقييم مستقل لـ Apple FamilyControls وAndroid VPNService.', descEn: 'Engineered around Apple FamilyControls and Android native APIs.' },
              ].map((p, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-app-main border border-app space-y-2.5">
                  <div className="text-[#0F3D2E] dark:text-[#74B49B]">{p.icon}</div>
                  <h3 className="text-base font-bold text-app-primary">{t(p.titleAr, p.titleEn)}</h3>
                  <p className="text-xs sm:text-sm text-app-secondary leading-relaxed">{t(p.descAr, p.descEn)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Badge tone="sage" className="mb-3">{t('الأسئلة الشائعة', 'FAQ')}</Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-app-primary">
            {t('إجابات واضحة على أكثر ما يدور في ذهنك', 'Clear answers to common questions')}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl bg-app-surface border overflow-hidden transition-all ${
                  isOpen ? 'border-[#0F3D2E] shadow-sakina' : 'border-app'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-start cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-app-primary">
                    {t(item.qAr, item.qEn)}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-app-muted shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0F3D2E] dark:text-[#74B49B]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-app-secondary leading-relaxed border-t border-app/60 pt-3.5">
                    {t(item.aAr, item.aEn)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* FINAL LUXURY CTA */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-[36px] bg-[#091612] text-white p-10 md:p-16 overflow-hidden text-center shadow-luxury border border-white/10">
          <img
            src="/images/sakina-hero.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-28"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(135deg, rgba(8,22,17,0.88), rgba(14,52,39,0.78))' }}
          />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
              {t('ابدأ اليوم بخطوة نحو حياة رقمية أكثر هدوءًا.', 'Start today toward a calmer digital life.')}
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              {t(
                'جرّب النموذج التفاعلي الكامل لتطبيق سكينة الآن، واكتشف كيف تجتمع الحماية والتركيز والرعاية العائلية في تجربة واحدة.',
                'Step into the full interactive Sakina prototype now—bringing protection, focus, and family care into one serene sanctuary.'
              )}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => openApp(false)}
                className="btn-sakina-light px-8 py-4 rounded-2xl font-bold text-sm sm:text-base cursor-pointer"
              >
                {t('اكتشف تجربة سكينة', 'Discover Sakina')}
              </button>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="px-7 py-4 rounded-2xl border border-white/25 bg-white/8 text-white font-semibold text-sm sm:text-base hover:bg-white/15 transition-colors cursor-pointer"
              >
                {t('تواصل معنا', 'Contact Us')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* EXECUTIVE FOOTER */}
      <footer className="bg-app-surface border-t border-app pt-16 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-app">
            <div className="md:col-span-4 space-y-4">
              <SakinaLogo />
              <p className="text-sm text-app-secondary leading-relaxed max-w-xs">
                {t('حياة رقمية أكثر أمانًا ووعيًا وطمأنينة.', 'A safer, more mindful, and calmer digital life.')}
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                {['X', 'IG', 'IN'].map((label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => showToast(t('روابط التواصل متاحة عند الإطلاق الرسمي.', 'Social channels will open at official launch.'), 'info')}
                    className="w-9 h-9 rounded-xl border border-app bg-app-main text-xs font-bold text-app-primary hover:border-[#0F3D2E] hover:text-[#0F3D2E] transition-colors cursor-pointer"
                    aria-label={label}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-app-muted">{t('التنقل', 'Navigation')}</h4>
              <ul className="space-y-2.5 text-sm text-app-secondary">
                {navItems.map((n) => (
                  <li key={n.id}>
                    <button type="button" onClick={() => scrollToSection(n.id)} className="hover:text-[#0F3D2E] font-medium cursor-pointer">
                      {t(n.ar, n.en)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-app-muted">{t('المنتج', 'Product')}</h4>
              <ul className="space-y-2.5 text-sm text-app-secondary">
                <li><button type="button" onClick={() => navigate('/app/protection')} className="hover:text-[#0F3D2E] font-medium cursor-pointer">{t('حماية المواقع', 'Website Protection')}</button></li>
                <li><button type="button" onClick={() => navigate('/app/focus')} className="hover:text-[#0F3D2E] font-medium cursor-pointer">{t('وضع التركيز', 'Focus Mode')}</button></li>
                <li><button type="button" onClick={() => navigate('/app/family')} className="hover:text-[#0F3D2E] font-medium cursor-pointer">{t('العائلة', 'Family Management')}</button></li>
                <li><button type="button" onClick={() => navigate('/app/companion')} className="hover:text-[#0F3D2E] font-medium cursor-pointer">{t('رفيق سكينة', 'Sakina Companion')}</button></li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-app-muted">{t('التواصل', 'Contact')}</h4>
              <p className="text-sm text-app-secondary inline-flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0F3D2E]" />
                <span>hello@sakina.demo</span>
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => { setContactSent(false); setContactOpen(true); }}
                  className="btn-sakina-primary px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                >
                  {t('تواصل معنا', 'Send a Message')}
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-app-muted">
            <p>© {new Date().getFullYear()} SAKINA — سَكِينَة. {t('نموذج منتج تفاعلي.', 'Interactive Product Prototype.')}</p>
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => setLegalModal('privacy')} className="hover:text-app-primary cursor-pointer">{t('سياسة الخصوصية', 'Privacy Policy')}</button>
              <button type="button" onClick={() => setLegalModal('terms')} className="hover:text-app-primary cursor-pointer">{t('شروط الاستخدام', 'Terms of Service')}</button>
              <button
                type="button"
                onClick={toggleLanguage}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-app text-app-primary font-semibold cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{state.language === 'ar' ? 'English' : 'العربية'}</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <Modal
        open={Boolean(featureModal)}
        onClose={() => setFeatureModal(null)}
        title={featureModal ? t(featureModal.titleAr, featureModal.titleEn) : ''}
      >
        {featureModal && (
          <div className="space-y-5">
            <p className="text-sm text-app-secondary leading-relaxed">{t(featureModal.bodyAr, featureModal.bodyEn)}</p>
            <div className="flex justify-end gap-2.5">
              <button type="button" onClick={() => setFeatureModal(null)} className="px-4 py-2 rounded-xl border border-app text-sm font-semibold text-app-secondary cursor-pointer">
                {t('إغلاق', 'Close')}
              </button>
              <button
                type="button"
                onClick={() => {
                  const r = featureModal.route;
                  setFeatureModal(null);
                  navigate(r);
                }}
                className="btn-sakina-primary px-5 py-2 rounded-xl text-sm font-semibold cursor-pointer"
              >
                {t('جرّبها داخل التطبيق', 'Try in App')}
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        title={t('تواصل مع فريق سكينة', 'Contact the Sakina Team')}
        subtitle={t('نموذج تواصل تجريبي — لا يتم إرسال رسائل خارجية فعليًا.', 'Demo contact form — validated locally without external transmission.')}
      >
        {contactSent ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#E6F4EE] text-[#0F3D2E] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-app-primary">{t('شكرًا لتواصلك معنا', 'Thank you for reaching out')}</h4>
            <p className="text-sm text-app-secondary">
              {t('تم استلام رسالتك في بيئة العرض التفاعلية بنجاح.', 'Your inquiry has been captured in this interactive demo.')}
            </p>
            <button
              type="button"
              onClick={() => {
                setContactOpen(false);
                setContactSent(false);
                setContactForm({ name: '', email: '', subject: '', message: '' });
              }}
              className="btn-sakina-primary px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
            >
              {t('العودة إلى الموقع', 'Back to Website')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-app-secondary mb-1.5">{t('الاسم الكامل', 'Full Name')}</label>
              <input type="text" value={contactForm.name} onChange={(e) => setContactForm((f) => ({ ...f, name: e.target.value }))} placeholder={t('أحمد المنصور', 'Ahmad Al-Mansour')} className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-app-secondary mb-1.5">{t('البريد الإلكتروني', 'Email')}</label>
              <input type="email" value={contactForm.email} onChange={(e) => setContactForm((f) => ({ ...f, email: e.target.value }))} placeholder="name@example.com" className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-app-secondary mb-1.5">{t('الموضوع', 'Subject')}</label>
              <input type="text" value={contactForm.subject} onChange={(e) => setContactForm((f) => ({ ...f, subject: e.target.value }))} placeholder={t('استفسار حول تطبيق سكينة', 'Inquiry about Sakina')} className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-app-secondary mb-1.5">{t('الرسالة', 'Message')}</label>
              <textarea rows={3} value={contactForm.message} onChange={(e) => setContactForm((f) => ({ ...f, message: e.target.value }))} placeholder={t('اكتب رسالتك هنا...', 'Write your message here...')} className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary resize-none" />
            </div>
            {contactError && <p className="text-xs text-[#C2413B] font-semibold">{contactError}</p>}
            <div className="flex justify-end gap-2.5 pt-2">
              <button type="button" onClick={() => setContactOpen(false)} className="px-4 py-2.5 rounded-xl border border-app text-sm font-semibold text-app-secondary cursor-pointer">
                {t('إلغاء', 'Cancel')}
              </button>
              <button type="submit" className="btn-sakina-primary px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer">
                {t('إرسال الرسالة', 'Send Message')}
              </button>
            </div>
          </form>
        )}
      </Modal>

      <Modal
        open={Boolean(legalModal)}
        onClose={() => setLegalModal(null)}
        title={legalModal === 'privacy' ? t('مبادئ الخصوصية في سكينة', 'Sakina Privacy Principles') : t('شروط الاستخدام التجريبية', 'Prototype Terms of Use')}
      >
        <div className="space-y-3 text-sm text-app-secondary leading-relaxed">
          {legalModal === 'privacy' ? (
            <p>
              {t(
                'يعمل هذا النموذج بالكامل داخل متصفحك باستخدام التخزين المحلي (localStorage) فقط، ولا يتم إرسال أي بيانات إلى خوادم خارجية.',
                'This interactive prototype runs completely in your browser using localStorage only. No personal data is transmitted externally.'
              )}
            </p>
          ) : (
            <p>
              {t(
                'هذا العرض التفاعلي مصمم لاستعراض تجربة منتج سكينة وقدراته المخططة لنظامي iOS وAndroid. جميع البيانات المعروضة بيانات محاكاة تجريبية.',
                'This interactive prototype demonstrates the Sakina product experience and planned native iOS/Android capabilities.'
              )}
            </p>
          )}
        </div>
      </Modal>
    </div>
  );
};
