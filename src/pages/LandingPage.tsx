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
} from 'lucide-react';
import { useSakina } from '../context/SakinaContext';
import { SakinaLogo, Badge, Modal, formatMinutes } from '../components/ui/SakinaPrimitives';
import { InteractiveProductPreview, LandingAICompanionSection } from '../components/landing/LandingInteractive';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { state, t, toggleLanguage, showToast } = useSakina();
  const prefersReduced = useReducedMotion();
  const isRtl = state.language === 'ar';

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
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
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: relY * -6, y: relX * 8 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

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
      {/* Sticky Navigation */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F7F6F0]/95 dark:bg-[#151917]/95 backdrop-blur-md border-b border-app py-3 shadow-sakina'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <button type="button" onClick={() => scrollToSection('hero')} className="cursor-pointer">
            <SakinaLogo />
          </button>

          {/* Center links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-app-secondary hover:text-[#244C3C] dark:hover:text-[#E9EEE6] transition-colors cursor-pointer"
              >
                {t(item.ar, item.en)}
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-app-secondary hover:bg-app-subtle transition-colors cursor-pointer"
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{state.language === 'ar' ? 'English' : 'العربية'}</span>
            </button>
            <button
              type="button"
              onClick={() => openApp(true)}
              className="px-4 py-2 rounded-xl text-sm font-medium text-app-primary hover:bg-app-subtle transition-colors cursor-pointer"
            >
              {t('تسجيل الدخول', 'Sign In')}
            </button>
            <button
              type="button"
              onClick={() => openApp(false)}
              className="px-4 py-2.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] transition-colors shadow-sakina cursor-pointer"
            >
              {t('تجربة التطبيق', 'Try the App')}
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="p-2 rounded-xl text-app-secondary hover:bg-app-subtle"
              aria-label="Switch language"
            >
              <Globe className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="p-2 rounded-xl text-app-primary hover:bg-app-subtle"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-app-surface border-b border-app px-5 py-5 space-y-3 shadow-sakina-lg">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-start py-2 text-base font-medium text-app-primary"
              >
                {t(item.ar, item.en)}
              </button>
            ))}
            <div className="pt-3 border-t border-app flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => openApp(false)}
                className="w-full py-3 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium"
              >
                {t('تجربة التطبيق', 'Try the App')}
              </button>
              <button
                type="button"
                onClick={() => openApp(true)}
                className="w-full py-2.5 rounded-xl border border-app text-sm font-medium text-app-primary"
              >
                {t('تسجيل الدخول', 'Sign In')}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* CINEMATIC HERO SECTION */}
      <section
        id="hero"
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={resetTilt}
        className="relative min-h-[92vh] pt-28 pb-20 md:pt-36 md:pb-24 overflow-hidden flex items-center"
      >
        {/* Layered Serene Morning Landscape Background (Lightweight CSS + SVG) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {/* Warm morning sky gradient */}
          <div
            className="absolute inset-0"
            style={{
              background:
                state.theme === 'dark'
                  ? 'linear-gradient(165deg, #151B18 0%, #1C2621 48%, #151917 100%)'
                  : 'linear-gradient(165deg, #F7F6F0 0%, #EFECE1 46%, #E9EEE6 100%)',
            }}
          />
          {/* Soft morning sun glow */}
          <div
            className="animate-sunlight absolute -top-24 ltr:right-[10%] rtl:left-[10%] w-[520px] h-[520px] rounded-full"
            style={{
              background:
                state.theme === 'dark'
                  ? 'radial-gradient(circle, rgba(182,155,104,0.16) 0%, rgba(36,76,60,0.08) 45%, transparent 72%)'
                  : 'radial-gradient(circle, rgba(233,223,206,0.95) 0%, rgba(182,155,104,0.22) 42%, transparent 72%)',
            }}
          />
          {/* Drifting sage mist layer */}
          <div
            className="animate-drift-slow absolute top-1/3 ltr:left-[-8%] rtl:right-[-8%] w-[580px] h-[360px] rounded-full opacity-50"
            style={{
              background:
                state.theme === 'dark'
                  ? 'radial-gradient(ellipse, rgba(59,115,92,0.16) 0%, transparent 70%)'
                  : 'radial-gradient(ellipse, rgba(168,182,160,0.3) 0%, transparent 70%)',
            }}
          />
          {/* Distant architectural & organic horizon silhouettes */}
          <svg
            className="animate-drift-reverse absolute bottom-0 inset-x-0 w-full h-[260px] md:h-[340px] opacity-40 dark:opacity-20"
            viewBox="0 0 1440 340"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M0 240C180 185 360 175 560 215C760 255 980 160 1200 180C1320 190 1390 210 1440 225V340H0V240Z"
              fill="#A8B6A0"
              fillOpacity="0.35"
            />
            <path
              d="M0 280C240 230 460 255 720 235C980 215 1180 255 1440 215V340H0V280Z"
              fill="#244C3C"
              fillOpacity="0.09"
            />
            {/* Minimal serene architectural arches on the distant horizon */}
            <g opacity="0.22" stroke="#244C3C" strokeWidth="1.2">
              <path d="M180 255V205C180 191 191 180 205 180C219 180 230 191 230 205V255" />
              <path d="M242 255V205C242 191 253 180 267 180C281 180 292 191 292 205V255" />
              <path d="M1140 245V198C1140 185 1150 175 1163 175C1176 175 1186 185 1186 198V245" />
            </g>
          </svg>
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Editorial Copy */}
            <motion.div
              initial={{ opacity: 0, y: prefersReduced ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <Badge tone="sage">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('منظومة الصحة الرقمية وحماية العائلة', 'Digital Wellbeing & Family Protection')}</span>
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold text-app-primary leading-[1.2] tracking-tight">
                {t('عالمك الرقمي، أكثر أمانًا وطمأنينة.', 'Your digital world, safer and calmer.')}
              </h1>

              <p className="text-base sm:text-lg text-app-secondary leading-relaxed max-w-xl">
                {t(
                  'مع سكينة، خذ خطوة نحو إنترنت أكثر أمانًا لك ولعائلتك. حماية ذكية، عادات رقمية أفضل، ودعم في اللحظات التي تحتاج فيها إليه.',
                  'With Sakina, take a calm step toward a safer internet for yourself and your family. Intelligent protection, mindful habits, and support when it matters most.'
                )}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => openApp(false)}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-[#244C3C] text-[#FEFDF9] text-sm sm:text-base font-medium hover:bg-[#1D3E31] active:scale-[0.99] transition-all shadow-sakina-lg cursor-pointer"
                >
                  <span>{t('ابدأ رحلتك', 'Begin Your Journey')}</span>
                  {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('how-it-works')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-app-surface/90 border border-app text-app-primary text-sm sm:text-base font-medium hover:border-[#244C3C]/40 transition-all cursor-pointer"
                >
                  <span>{t('اكتشف كيف تعمل سكينة', 'See How Sakina Works')}</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm text-[#536B55] dark:text-[#A8B6A0] pt-1 font-medium">
                {t(
                  'حماية أذكى. استخدام أكثر وعيًا. راحة بال أكبر.',
                  'Smarter protection. More mindful usage. Greater peace of mind.'
                )}
              </p>
            </motion.div>

            {/* Foreground Smartphone Composition with Subtle Desktop Perspective */}
            <motion.div
              initial={{ opacity: 0, y: prefersReduced ? 0 : 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex justify-center"
            >
              <div
                style={{
                  transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transition: 'transform 220ms ease-out',
                }}
                className="relative w-full max-w-[320px] animate-float-gentle"
              >
                {/* Subtle floating status pill */}
                <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-app-surface/95 border border-app shadow-sakina-lg absolute -top-4 ltr:-left-8 rtl:-right-8 z-20">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#244C3C]" />
                  <span className="text-xs font-medium text-app-primary">
                    {t('الحماية نشطة الآن', 'Protection Active')}
                  </span>
                </div>

                {/* Device frame */}
                <div className="rounded-[40px] bg-[#222825] p-3 shadow-sakina-lg border border-[#3B443E]">
                  <div className="w-24 h-5 bg-[#151917] rounded-full mx-auto mb-2.5" />
                  <div className="rounded-[30px] bg-[#F7F6F0] dark:bg-[#171C19] p-4 space-y-3.5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[11px] text-[#858A83]">{t('مساء الخير، أحمد', 'Good evening, Ahmad')}</p>
                        <p className="text-sm font-semibold text-[#292F2B] dark:text-[#F2F1EC]">
                          {t('مساحتك هادئة وآمنة', 'Your space is calm')}
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-xl bg-[#244C3C] text-[#FEFDF9] flex items-center justify-center">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#244C3C] text-[#FEFDF9] space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-[#E9EEE6]/80">
                        <span>{t('درع سكينة النشط', 'Active Sakina Shield')}</span>
                        <span className="text-[#B69B68] font-medium">{t('مُعزّز', 'Enhanced')}</span>
                      </div>
                      <p className="text-2xl font-semibold tabular-nums">98%</p>
                      <p className="text-[11px] text-[#E9EEE6]/80">
                        {t('توازن رقمي أهدأ مقارنة بالأسبوع الماضي', 'Calmer digital balance vs. last week')}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-xl bg-[#FEFDF9] dark:bg-[#1E2521] border border-[#E7E7DE] dark:border-[#2D3530]">
                        <p className="text-[10px] text-[#858A83]">{t('وقت التركيز', 'Focus Time')}</p>
                        <p className="text-sm font-semibold text-[#244C3C] dark:text-[#A8B6A0] mt-0.5">
                          {t('٧٠ دقيقة', '70 mins')}
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-[#FEFDF9] dark:bg-[#1E2521] border border-[#E7E7DE] dark:border-[#2D3530]">
                        <p className="text-[10px] text-[#858A83]">{t('محاولات محجوبة', 'Blocked Today')}</p>
                        <p className="text-sm font-semibold text-[#292F2B] dark:text-[#F2F1EC] mt-0.5">7</p>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#E9EEE6] dark:bg-[#25302A] flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-[#244C3C] dark:text-[#A8B6A0]" />
                        <span className="text-xs font-medium text-[#244C3C] dark:text-[#E9EEE6]">
                          {t('العائلة بأمان (٤ أفراد)', 'Family protected (4)')}
                        </span>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-[#244C3C] dark:text-[#A8B6A0]" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => scrollToSection('preview')}
              className="inline-flex flex-col items-center gap-1.5 text-xs text-app-muted hover:text-[#244C3C] transition-colors cursor-pointer"
            >
              <span>{t('استكشف التجربة', 'Scroll to explore')}</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </button>
          </div>
        </div>
      </section>

      {/* INTERACTIVE PRODUCT PREVIEW */}
      <div id="preview" className="border-t border-app/60">
        <InteractiveProductPreview onLaunchApp={() => openApp(false)} />
      </div>

      {/* PROBLEM & MISSION SECTION */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-app-surface border-y border-app">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <Badge tone="sand" className="mb-4">
              {t('لماذا سكينة؟', 'Our Mission')}
            </Badge>
            <h2 className="text-3xl md:text-4xl font-semibold text-app-primary leading-snug">
              {t(
                'الإنترنت يفتح عوالم كثيرة، لكن ليس كل ما فيه يستحق الوصول إليه.',
                'The internet opens countless doors—yet not everything behind them deserves your attention.'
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
                accent: 'bg-[#E9EEE6] dark:bg-[#25302A]',
              },
              {
                num: '02',
                titleAr: 'التشتت الرقمي',
                titleEn: 'Digital Distraction',
                descAr:
                  'المقاطع القصيرة المتتابعة تسرق ساعات اليوم دون شعور. تمنحك سكينة أدوات عملية لتقييد Reels وShorts واستعادة حضورك الذهني.',
                descEn:
                  'Endless short-form feeds quietly drain hours of focus. Sakina gives you intentional boundaries for Reels, Shorts, and TikTok.',
                accent: 'bg-[#E9DFCE]/70 dark:bg-[#2E2B25]',
              },
              {
                num: '03',
                titleAr: 'العادات غير الصحية',
                titleEn: 'Unhealthy Habits',
                descAr:
                  'التغيير لا ينجح باللوم أو التقييد القاسي وحده، بل بالمساءلة الهادئة والدعم الإنساني في لحظات الضعف. هذا هو جوهر تجربة سكينة.',
                descEn:
                  'Lasting change never comes from shame alone—it grows through gentle accountability, focus rituals, and empathetic support.',
                accent: 'bg-[#F0EFE9] dark:bg-[#242B27]',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-3xl p-7 bg-app-main border border-app flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-2xl ${item.accent} flex items-center justify-center text-sm font-semibold text-[#244C3C] dark:text-[#E9EEE6]`}>
                    {item.num}
                  </div>
                  <h3 className="text-xl font-semibold text-app-primary">{t(item.titleAr, item.titleEn)}</h3>
                  <p className="text-sm text-app-secondary leading-relaxed">{t(item.descAr, item.descEn)}</p>
                </div>
                <div className="h-[1px] bg-border-soft dark:bg-[#2D3530]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE FEATURES — EDITORIAL ASYMMETRIC GRID */}
      <section id="features" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <Badge tone="sage" className="mb-4">
              {t('القدرات الأساسية', 'Core Capabilities')}
            </Badge>
            <h2 className="text-3xl md:text-4xl font-semibold text-app-primary leading-snug">
              {t('ست ركائز متكاملة لحياة رقمية أكثر اتزانًا', 'Six thoughtful pillars for a calmer digital life')}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => openApp(false)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#244C3C] dark:text-[#A8B6A0] hover:underline cursor-pointer"
          >
            <span>{t('استكشف كل المميزات في التطبيق', 'Explore all features in the app')}</span>
            {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Feature 1 — Wide Hero Card */}
          <div className="md:col-span-7 rounded-3xl p-8 bg-[#244C3C] text-[#FEFDF9] flex flex-col justify-between gap-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-3 max-w-md">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#E9EEE6]/80">
                  <ShieldCheck className="w-4 h-4 text-[#B69B68]" />
                  {t('٠١ — حماية ذكية', '01 — Smart Protection')}
                </span>
                <h3 className="text-2xl font-semibold">{t('تصفية المواقع الضارة بثلاثة مستويات واضحة', 'Configurable filtering across three clear tiers')}</h3>
                <p className="text-sm text-[#E9EEE6]/85 leading-relaxed">
                  {t(
                    'اختر بين المستوى المتوازن أو المُعزّز أو الصارم، وتحكم في فئات المحتوى وقوائم الحجب والسماح المخصصة.',
                    'Choose Balanced, Enhanced, or Strict filtering, customize categories, and manage custom blocked or allowed domains.'
                  )}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">
              <div className="flex gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-white/12">{t('متوازن', 'Balanced')}</span>
                <span className="px-3 py-1 rounded-full bg-[#B69B68] text-[#1D2320] font-medium">{t('مُعزّز', 'Enhanced')}</span>
                <span className="px-3 py-1 rounded-full bg-white/12">{t('صارم', 'Strict')}</span>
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
                      'Configure 7 content categories, custom blocked/allowed domains, and test live protection event simulations inside the prototype.',
                    route: '/app/protection',
                  })
                }
                className="text-xs font-medium text-[#FEFDF9] underline underline-offset-4 cursor-pointer"
              >
                {t('اكتشف المزيد', 'Discover more')}
              </button>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="md:col-span-5 rounded-3xl p-8 bg-app-surface border border-app shadow-sakina flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#E9DFCE] dark:bg-[#2E2B25] flex items-center justify-center text-[#5C4B32] dark:text-[#DFCFAF]">
                <PlaySquare className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-semibold text-app-primary">{t('تحكم في المحتوى القصير', 'Short-Form Distraction Control')}</h3>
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
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#244C3C] dark:text-[#A8B6A0] hover:underline cursor-pointer"
            >
              <span>{t('افتح التحكم في المحتوى القصير', 'Open Distraction Control')}</span>
              {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

          {/* Feature 3 */}
          <div className="md:col-span-4 rounded-3xl p-7 bg-[#E9EEE6]/70 dark:bg-[#25302A]/65 border border-app flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <Timer className="w-6 h-6 text-[#244C3C] dark:text-[#A8B6A0]" />
              <h3 className="text-xl font-semibold text-app-primary">{t('وضع التركيز', 'Focus Mode')}</h3>
              <p className="text-sm text-app-secondary leading-relaxed">
                {t(
                  'جلسات تركيز هادئة بمؤقت حقيقي وجدولة مرنة تمنحك مساحة صافية للعمل أو الدراسة أو الراحة.',
                  'Distraction-free sessions with a real interactive timer and customizable schedules.'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app/focus')}
              className="text-sm font-medium text-[#244C3C] dark:text-[#E9EEE6] hover:underline text-start cursor-pointer"
            >
              {t('جرّب جلسة تركيز', 'Try Focus Mode')}
            </button>
          </div>

          {/* Feature 4 */}
          <div className="md:col-span-4 rounded-3xl p-7 bg-app-surface border border-app shadow-sakina flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <Lock className="w-6 h-6 text-[#536B55] dark:text-[#A8B6A0]" />
              <h3 className="text-xl font-semibold text-app-primary">{t('حماية متقدمة ضد التجاوز', 'Tamper & Integrity Safeguards')}</h3>
              <p className="text-sm text-app-secondary leading-relaxed">
                {t(
                  'قفل إعدادات الحماية، ومراقبة سلامة المرشحات، وتنبيهات التعديل غير المصرح به بوضوح معماري لنظامي iOS وAndroid.',
                  'Settings lock, filter integrity monitoring, and unauthorized-change alerts designed for native iOS & Android.'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app/integrity')}
              className="text-sm font-medium text-[#244C3C] dark:text-[#A8B6A0] hover:underline text-start cursor-pointer"
            >
              {t('استعرض سلامة الحماية', 'Inspect Protection Integrity')}
            </button>
          </div>

          {/* Feature 5 */}
          <div className="md:col-span-4 rounded-3xl p-7 bg-[#E9DFCE]/45 dark:bg-[#2E2B25]/65 border border-app flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <Users className="w-6 h-6 text-[#8A7042] dark:text-[#D5BC8B]" />
              <h3 className="text-xl font-semibold text-app-primary">{t('العائلة والمساءلة', 'Family & Accountability')}</h3>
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
              className="text-sm font-medium text-[#244C3C] dark:text-[#E9EEE6] hover:underline text-start cursor-pointer"
            >
              {t('استعرض إدارة العائلة', 'View Family Space')}
            </button>
          </div>

          {/* Feature 6 — Full-width calm strip */}
          <div className="md:col-span-12 rounded-3xl p-7 md:p-8 bg-app-surface border border-app shadow-sakina flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-12 h-12 rounded-2xl bg-[#244C3C]/10 dark:bg-[#3B735C]/25 flex items-center justify-center text-[#244C3C] dark:text-[#A8B6A0] shrink-0">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-app-primary">{t('رفيق سكينة الذكي', 'Sakina AI Companion')}</h3>
                <p className="text-sm text-app-secondary mt-1.5 leading-relaxed">
                  {t(
                    'رفيق داعم ومتعاطف يرافقك في لحظات الضعف أو التشتت، مع تجربة "أحتاج إلى لحظة" للتنفس الهادئ واستعادة التوازن.',
                    'An empathetic companion for difficult moments, complete with a 60-second calming breathing pause.'
                  )}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/app/companion')}
              className="px-5 py-3 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] transition-colors shrink-0 cursor-pointer"
            >
              {t('تحدث مع رفيق سكينة', 'Talk to Sakina')}
            </button>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — 4-STEP CONNECTED TIMELINE */}
      <section id="how-it-works" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-app-surface border-y border-app">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge tone="sage" className="mb-4">
              {t('كيف تعمل سكينة', 'How It Works')}
            </Badge>
            <h2 className="text-3xl md:text-4xl font-semibold text-app-primary">
              {t('أربع خطوات هادئة نحو توازن رقمي مستدام', 'Four calm steps toward lasting digital balance')}
            </h2>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Desktop connecting line */}
            <div className="hidden md:block absolute top-6 inset-x-12 h-[1px] bg-[#D8DBD3] dark:bg-[#2D3530]" aria-hidden="true" />
            {[
              {
                step: '01',
                titleAr: 'اختر مستوى الحماية',
                titleEn: 'Choose Your Protection Level',
                descAr: 'حدد ما يناسبك بين المتوازن أو المُعزّز أو الصارم في أقل من دقيقة.',
                descEn: 'Pick Balanced, Enhanced, or Strict protection in under a minute.',
              },
              {
                step: '02',
                titleAr: 'خصص تجربتك الرقمية',
                titleEn: 'Personalize Your Experience',
                descAr: 'اضبط حدود الفيديوهات القصيرة، وأوقات التركيز، وملفات أفراد العائلة.',
                descEn: 'Configure short-video limits, Focus schedules, and family profiles.',
              },
              {
                step: '03',
                titleAr: 'تابع تقدمك وعاداتك',
                titleEn: 'Track Your Progress',
                descAr: 'اطّلع على تقارير واضحة لوقت الشاشة وجلسات التركيز وأحداث الحماية.',
                descEn: 'Review clear weekly insights on screen time, focus, and protection.',
              },
              {
                step: '04',
                titleAr: 'ابنِ حياة رقمية أكثر توازنًا',
                titleEn: 'Build a Calmer Digital Life',
                descAr: 'استعن برفيق سكينة وشريك المساءلة لتحويل الوعي إلى عادة يومية.',
                descEn: 'Lean on Sakina Companion and accountability to make calm habits stick.',
              },
            ].map((item) => (
              <div key={item.step} className="relative flex md:flex-col items-start gap-4 md:gap-5">
                <div className="relative z-10 w-12 h-12 rounded-2xl bg-[#244C3C] text-[#FEFDF9] flex items-center justify-center text-sm font-semibold shrink-0 shadow-sakina">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-app-primary">{t(item.titleAr, item.titleEn)}</h3>
                  <p className="text-sm text-app-secondary mt-2 leading-relaxed">{t(item.descAr, item.descEn)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAMILY SECTION */}
      <section id="family" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <Badge tone="sage">{t('حماية العائلة', 'Family Protection')}</Badge>
            <h2 className="text-3xl md:text-4xl font-semibold text-app-primary leading-snug">
              {t('راحة بالك تبدأ عندما تعرف أن عائلتك بأمان.', 'Peace of mind starts with knowing your family is safe.')}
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
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] transition-colors cursor-pointer"
            >
              <span>{t('استكشف لوحة العائلة', 'Explore Family Dashboard')}</span>
              {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-app-surface border border-app shadow-sakina-lg p-6 sm:p-7 space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-base font-semibold text-app-primary">{t('أفراد عائلة أحمد', 'Ahmad’s Family Space')}</h3>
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
                      className={`p-3.5 rounded-2xl border text-start transition-all cursor-pointer ${
                        active
                          ? 'bg-[#E9EEE6] dark:bg-[#25302A] border-[#244C3C]'
                          : 'bg-app-main border-app hover:border-[#244C3C]/40'
                      }`}
                    >
                      <div
                        className="w-10 h-10 rounded-full text-[#FEFDF9] flex items-center justify-center text-xs font-semibold mb-2.5"
                        style={{ backgroundColor: member.avatarTone }}
                      >
                        {member.initials}
                      </div>
                      <p className="text-sm font-semibold text-app-primary">{t(member.nameAr, member.nameEn)}</p>
                      <p className="text-[11px] text-app-muted">{t(member.relationAr, member.relationEn)}</p>
                    </button>
                  );
                })}
              </div>

              {/* Selected Member Detail Strip */}
              <div className="rounded-2xl bg-app-main border border-app p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold text-app-primary">
                      {t(selectedMember.nameAr, selectedMember.nameEn)} — {t(selectedMember.relationAr, selectedMember.relationEn)}
                    </p>
                    <p className="text-xs text-app-muted mt-0.5">
                      {t(selectedMember.recentActivityAr, selectedMember.recentActivityEn)}
                    </p>
                  </div>
                  <Badge tone={selectedMember.protectionLevel === 'strict' ? 'forest' : 'sage'}>
                    {selectedMember.protectionLevel === 'strict'
                      ? t('حماية صارمة', 'Strict')
                      : selectedMember.protectionLevel === 'enhanced'
                      ? t('حماية مُعزّزة', 'Enhanced')
                      : t('حماية متوازنة', 'Balanced')}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-app-surface border border-app">
                    <p className="text-[11px] text-app-muted">{t('وقت الشاشة', 'Screen Time')}</p>
                    <p className="text-sm font-semibold text-app-primary mt-0.5">
                      {formatMinutes(selectedMember.screenTimeMinutes, state.language)}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-app-surface border border-app">
                    <p className="text-[11px] text-app-muted">{t('جلسات التركيز', 'Focus / Wk')}</p>
                    <p className="text-sm font-semibold text-[#244C3C] dark:text-[#A8B6A0] mt-0.5">
                      {selectedMember.focusSessionsWeek}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-app-surface border border-app">
                    <p className="text-[11px] text-app-muted">{t('أحداث محجوبة', 'Blocked / Wk')}</p>
                    <p className="text-sm font-semibold text-app-primary mt-0.5">
                      {selectedMember.blockedAttemptsWeek}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI COMPANION SECTION */}
      <div className="bg-app-surface border-y border-app">
        <LandingAICompanionSection onTryFullCompanion={() => navigate('/app/companion')} />
      </div>

      {/* PRIVACY & TRUST SECTION */}
      <section id="privacy" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-app-surface border border-app p-8 md:p-12 shadow-sakina">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <Badge tone="gold">{t('الخصوصية والثقة', 'Privacy & Trust')}</Badge>
              <h2 className="text-3xl md:text-4xl font-semibold text-app-primary leading-snug">
                {t('خصوصيتك ليست ميزة إضافية. إنها أساس التجربة.', 'Your privacy is not an add-on. It is the foundation.')}
              </h2>
              <p className="text-sm sm:text-base text-app-secondary leading-relaxed">
                {t(
                  'تعتمد رؤية سكينة على تقليل جمع البيانات قدر الإمكان ومنح المستخدم والعائلة تحكمًا شفافًا في ما يُشارك وما يبقى خاصًا. توضّح النقاط التالية مبادئ التصميم والقدرات المستهدفة في التطبيق الأصلي.',
                  'Sakina is designed around data minimization and transparent user control. The principles below outline our product design philosophy and target native architecture.'
                )}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: <Sliders className="w-5 h-5" />,
                  titleAr: 'إعدادات حماية بيدك',
                  titleEn: 'Transparent Protection Controls',
                  descAr: 'أنت تختار مستوى الحماية والفئات المفعلة دون قرارات مخفية.',
                  descEn: 'You configure protection levels and active categories with full visibility.',
                },
                {
                  icon: <EyeOff className="w-5 h-5" />,
                  titleAr: 'مساءلة تحترم الخصوصية',
                  titleEn: 'Privacy-Conscious Accountability',
                  descAr: 'يمكن لشريك المساءلة رؤية التقدم العام دون كشف سجل التصفح التفصيلي.',
                  descEn: 'Accountability partners see progress milestones without exposing raw browsing logs.',
                },
                {
                  icon: <FileBarChart2 className="w-5 h-5" />,
                  titleAr: 'تقارير واضحة ومفهومة',
                  titleEn: 'Clear Activity Reporting',
                  descAr: 'ملخصات مرئية تساعد على تحسين العادات بدل التتبع المرهق.',
                  descEn: 'Actionable habit summaries designed to empower rather than surveil.',
                },
                {
                  icon: <Smartphone className="w-5 h-5" />,
                  titleAr: 'معمارية أصلية لـ iOS وAndroid',
                  titleEn: 'Native iOS & Android Roadmap',
                  descAr: 'تقييم مستقل لأدوات Apple FamilyControls وAndroid VPNService لضمان التوافق الرسمي.',
                  descEn: 'Platform-specific engineering for Apple FamilyControls and Android native APIs.',
                },
              ].map((p, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-app-main border border-app space-y-2.5">
                  <div className="text-[#244C3C] dark:text-[#A8B6A0]">{p.icon}</div>
                  <h3 className="text-base font-semibold text-app-primary">{t(p.titleAr, p.titleEn)}</h3>
                  <p className="text-xs sm:text-sm text-app-secondary leading-relaxed">{t(p.descAr, p.descEn)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Badge tone="sage" className="mb-3">
            {t('الأسئلة الشائعة', 'Frequently Asked Questions')}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-semibold text-app-primary">
            {t('إجابات واضحة على أكثر ما يدور في ذهنك', 'Clear answers to common questions')}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-app-surface border border-app overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-start cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-medium text-app-primary">
                    {t(item.qAr, item.qEn)}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-app-muted shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#244C3C]' : ''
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

      {/* FINAL CTA */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-[32px] bg-[#244C3C] text-[#FEFDF9] p-10 md:p-16 overflow-hidden text-center">
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 20% 20%, #B69B68 0%, transparent 45%), radial-gradient(circle at 80% 80%, #A8B6A0 0%, transparent 45%)',
            }}
          />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-semibold leading-snug">
              {t('ابدأ اليوم بخطوة نحو حياة رقمية أكثر هدوءًا.', 'Start today with one step toward a calmer digital life.')}
            </h2>
            <p className="text-sm sm:text-base text-[#E9EEE6]/85 leading-relaxed">
              {t(
                'جرّب النموذج التفاعلي الكامل لتطبيق سكينة الآن، واكتشف كيف تجتمع الحماية والتركيز والرعاية العائلية في تجربة واحدة.',
                'Explore the complete interactive Sakina prototype now—bringing protection, focus, and family care into one serene experience.'
              )}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => openApp(false)}
                className="px-7 py-3.5 rounded-2xl bg-[#FEFDF9] text-[#244C3C] font-semibold text-sm sm:text-base hover:bg-[#E9EEE6] transition-colors shadow-sakina cursor-pointer"
              >
                {t('اكتشف تجربة سكينة', 'Discover Sakina')}
              </button>
              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="px-6 py-3.5 rounded-2xl border border-white/25 text-[#FEFDF9] font-medium text-sm sm:text-base hover:bg-white/10 transition-colors cursor-pointer"
              >
                {t('تواصل معنا', 'Contact Us')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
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
                    className="w-9 h-9 rounded-xl border border-app bg-app-main text-xs font-semibold text-app-secondary hover:border-[#244C3C] hover:text-[#244C3C] transition-colors cursor-pointer"
                    aria-label={label}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-app-muted">
                {t('التنقل', 'Navigation')}
              </h4>
              <ul className="space-y-2.5 text-sm text-app-secondary">
                {navItems.map((n) => (
                  <li key={n.id}>
                    <button type="button" onClick={() => scrollToSection(n.id)} className="hover:text-[#244C3C] cursor-pointer">
                      {t(n.ar, n.en)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-app-muted">
                {t('المنتج', 'Product')}
              </h4>
              <ul className="space-y-2.5 text-sm text-app-secondary">
                <li>
                  <button type="button" onClick={() => navigate('/app/protection')} className="hover:text-[#244C3C] cursor-pointer">
                    {t('حماية المواقع', 'Website Protection')}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/app/focus')} className="hover:text-[#244C3C] cursor-pointer">
                    {t('وضع التركيز', 'Focus Mode')}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/app/family')} className="hover:text-[#244C3C] cursor-pointer">
                    {t('العائلة', 'Family Management')}
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/app/companion')} className="hover:text-[#244C3C] cursor-pointer">
                    {t('رفيق سكينة', 'Sakina Companion')}
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-app-muted">
                {t('التواصل', 'Contact')}
              </h4>
              <p className="text-sm text-app-secondary inline-flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#244C3C]" />
                <span>hello@sakina.demo</span>
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setContactSent(false);
                    setContactOpen(true);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-app-subtle text-[#244C3C] dark:text-[#E9EEE6] text-sm font-medium hover:bg-[#244C3C] hover:text-[#FEFDF9] transition-colors cursor-pointer"
                >
                  {t('تواصل معنا', 'Send a Message')}
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-app-muted">
            <p>© {new Date().getFullYear()} SAKINA — سَكِينَة. {t('نموذج منتج تفاعلي.', 'Interactive Product Prototype.')}</p>
            <div className="flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => setLegalModal('privacy')} className="hover:text-app-primary cursor-pointer">
                {t('سياسة الخصوصية', 'Privacy Policy')}
              </button>
              <button type="button" onClick={() => setLegalModal('terms')} className="hover:text-app-primary cursor-pointer">
                {t('شروط الاستخدام', 'Terms of Service')}
              </button>
              <button
                type="button"
                onClick={toggleLanguage}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-app text-app-primary cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{state.language === 'ar' ? 'English' : 'العربية'}</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Feature Discover Modal */}
      <Modal
        open={Boolean(featureModal)}
        onClose={() => setFeatureModal(null)}
        title={featureModal ? t(featureModal.titleAr, featureModal.titleEn) : ''}
      >
        {featureModal && (
          <div className="space-y-5">
            <p className="text-sm text-app-secondary leading-relaxed">
              {t(featureModal.bodyAr, featureModal.bodyEn)}
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setFeatureModal(null)}
                className="px-4 py-2 rounded-xl border border-app text-sm font-medium text-app-secondary cursor-pointer"
              >
                {t('إغلاق', 'Close')}
              </button>
              <button
                type="button"
                onClick={() => {
                  const r = featureModal.route;
                  setFeatureModal(null);
                  navigate(r);
                }}
                className="px-5 py-2 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium cursor-pointer"
              >
                {t('جرّبها داخل التطبيق', 'Try in App')}
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Demo Contact Modal */}
      <Modal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        title={t('تواصل مع فريق سكينة', 'Contact the Sakina Team')}
        subtitle={t(
          'نموذج تواصل تجريبي — لا يتم إرسال رسائل خارجية فعليًا.',
          'Demo contact form — validated locally without external transmission.'
        )}
      >
        {contactSent ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#E9EEE6] text-[#244C3C] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-semibold text-app-primary">
              {t('شكرًا لتواصلك معنا', 'Thank you for reaching out')}
            </h4>
            <p className="text-sm text-app-secondary">
              {t(
                'تم استلام رسالتك في بيئة العرض التفاعلية بنجاح. سيسعد فريقنا بمساعدتك.',
                'Your inquiry has been captured in this interactive demo.'
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                setContactOpen(false);
                setContactSent(false);
                setContactForm({ name: '', email: '', subject: '', message: '' });
              }}
              className="px-5 py-2.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium cursor-pointer"
            >
              {t('العودة إلى الموقع', 'Back to Website')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-app-secondary mb-1.5">{t('الاسم الكامل', 'Full Name')}</label>
              <input
                type="text"
                value={contactForm.name}
                onChange={(e) => setContactForm((f) => ({ ...f, name: e.target.value }))}
                placeholder={t('أحمد المنصور', 'Ahmad Al-Mansour')}
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-app-secondary mb-1.5">{t('البريد الإلكتروني', 'Email')}</label>
              <input
                type="email"
                value={contactForm.email}
                onChange={(e) => setContactForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="name@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-app-secondary mb-1.5">{t('الموضوع', 'Subject')}</label>
              <input
                type="text"
                value={contactForm.subject}
                onChange={(e) => setContactForm((f) => ({ ...f, subject: e.target.value }))}
                placeholder={t('استفسار حول تطبيق سكينة', 'Inquiry about Sakina')}
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-app-secondary mb-1.5">{t('الرسالة', 'Message')}</label>
              <textarea
                rows={3}
                value={contactForm.message}
                onChange={(e) => setContactForm((f) => ({ ...f, message: e.target.value }))}
                placeholder={t('اكتب رسالتك هنا...', 'Write your message here...')}
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary resize-none"
              />
            </div>
            {contactError && <p className="text-xs text-[#B96B62] font-medium">{contactError}</p>}
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-app text-sm text-app-secondary cursor-pointer"
              >
                {t('إلغاء', 'Cancel')}
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium cursor-pointer"
              >
                {t('إرسال الرسالة', 'Send Message')}
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* Privacy / Terms Modal */}
      <Modal
        open={Boolean(legalModal)}
        onClose={() => setLegalModal(null)}
        title={
          legalModal === 'privacy'
            ? t('مبادئ الخصوصية في سكينة', 'Sakina Privacy Principles')
            : t('شروط الاستخدام التجريبية', 'Prototype Terms of Use')
        }
      >
        <div className="space-y-3 text-sm text-app-secondary leading-relaxed">
          {legalModal === 'privacy' ? (
            <>
              <p>
                {t(
                  'يعمل هذا النموذج بالكامل داخل متصفحك باستخدام التخزين المحلي (localStorage) فقط، ولا يتم إرسال أي بيانات أو تفضيلات إلى خوادم خارجية.',
                  'This interactive prototype runs completely in your browser using localStorage only. No personal data or preferences are transmitted externally.'
                )}
              </p>
              <p>
                {t(
                  'في التطبيق الأصلي المستقبلي، تلتزم سكينة بمبدأ تقليل البيانات والشفافية الكاملة وعدم مشاركة تفاصيل التصفح الحساسة مع شركاء المساءلة.',
                  'In the planned native release, Sakina commits to data minimization, transparent controls, and never exposing sensitive browsing logs to accountability partners.'
                )}
              </p>
            </>
          ) : (
            <p>
              {t(
                'هذا العرض التفاعلي مصمم لاستعراض تجربة منتج سكينة وتصميمه وقدراته المخططة لنظامي iOS وAndroid. جميع البيانات والأحداث والتقارير المعروضة بيانات محاكاة تجريبية.',
                'This interactive prototype demonstrates the Sakina product experience and planned native iOS/Android capabilities. All metrics, events, and reports are deterministic demo simulations.'
              )}
            </p>
          )}
        </div>
      </Modal>
    </div>
  );
};
