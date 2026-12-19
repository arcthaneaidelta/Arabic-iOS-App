import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type {
  SakinaState,
  Language,
  UserRole,
  ProtectionLevel,
  ThemeMode,
  RestrictionMode,
  FamilyMember,
  ProtectionEvent,
} from '../types/sakina';
import { INITIAL_SAKINA_STATE } from '../data/mockData';

const STORAGE_KEY = 'sakina_demo_state_v1';

export interface ToastMessage {
  id: string;
  text: string;
  tone?: 'success' | 'info' | 'warning';
}

interface SakinaContextValue {
  state: SakinaState;
  t: (ar: string, en: string) => string;
  toasts: ToastMessage[];
  showToast: (text: string, tone?: 'success' | 'info' | 'warning') => void;
  dismissToast: (id: string) => void;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  setTheme: (theme: ThemeMode) => void;
  setRole: (role: UserRole) => void;
  setIntentions: (intentions: string[]) => void;
  completeOnboarding: () => void;
  setProtectionActive: (active: boolean) => void;
  setProtectionLevel: (level: ProtectionLevel) => void;
  toggleCategory: (id: string) => void;
  addCustomRule: (domain: string, type: 'blocked' | 'allowed') => void;
  removeCustomRule: (id: string) => void;
  simulateBlockedAttempt: () => ProtectionEvent;
  updateShortVideoPlatform: (
    id: string,
    updates: Partial<{ enabled: boolean; mode: RestrictionMode; dailyLimitMinutes: number }>
  ) => void;
  updateFocusPrefs: (updates: Partial<SakinaState['focus']>) => void;
  recordFocusCompletion: (minutes: number) => void;
  updateFamilyMember: (id: string, updates: Partial<FamilyMember>) => void;
  addFamilyMember: (member: Omit<FamilyMember, 'id' | 'initials' | 'avatarTone'>) => void;
  toggleGoalCompletion: (id: string) => void;
  addGoal: (titleAr: string, titleEn: string) => void;
  addCheckIn: (mood: 'good' | 'support' | 'review', note?: string) => void;
  updateAccountabilitySharing: (updates: Partial<SakinaState['accountability']['sharing']>) => void;
  invitePartner: (name: string, email: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateUserProfile: (updates: { userNameAr?: string; userNameEn?: string; userEmail?: string; dailyUsageGoalMinutes?: number }) => void;
  updatePrivacy: (updates: Partial<SakinaState['privacy']>) => void;
  updateIntegrity: (updates: Partial<SakinaState['integrity']>) => void;
  resetDemo: () => void;
}

const SakinaContext = createContext<SakinaContextValue | null>(null);

function loadInitialState(): SakinaState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_SAKINA_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...INITIAL_SAKINA_STATE,
      ...parsed,
      focus: { ...INITIAL_SAKINA_STATE.focus, ...(parsed.focus || {}) },
      accountability: {
        ...INITIAL_SAKINA_STATE.accountability,
        ...(parsed.accountability || {}),
        sharing: {
          ...INITIAL_SAKINA_STATE.accountability.sharing,
          ...(parsed.accountability?.sharing || {}),
        },
      },
      privacy: { ...INITIAL_SAKINA_STATE.privacy, ...(parsed.privacy || {}) },
      integrity: { ...INITIAL_SAKINA_STATE.integrity, ...(parsed.integrity || {}) },
    };
  } catch {
    return INITIAL_SAKINA_STATE;
  }
}

export const SakinaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<SakinaState>(loadInitialState);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = state.language;
    html.dir = state.language === 'ar' ? 'rtl' : 'ltr';
    html.setAttribute('translate', 'no');
    html.classList.add('notranslate');
    document.title =
      state.language === 'ar'
        ? 'سَكِينَة — SAKINA | حياة رقمية أكثر أمانًا وطمأنينة'
        : 'SAKINA — سَكِينَة | Digital Wellbeing & Family Protection';
    if (state.theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [state.language, state.theme]);

  const t = useCallback(
    (ar: string, en: string) => (state.language === 'ar' ? ar : en),
    [state.language]
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (text: string, tone: 'success' | 'info' | 'warning' = 'success') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3600);
    },
    []
  );

  const setLanguage = useCallback((language: Language) => {
    setState((prev) => ({ ...prev, language }));
  }, []);

  const toggleLanguage = useCallback(() => {
    setState((prev) => ({ ...prev, language: prev.language === 'ar' ? 'en' : 'ar' }));
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const setRole = useCallback((role: UserRole) => {
    setState((prev) => ({ ...prev, role }));
  }, []);

  const setIntentions = useCallback((intentions: string[]) => {
    setState((prev) => ({ ...prev, intentions }));
  }, []);

  const completeOnboarding = useCallback(() => {
    setState((prev) => ({ ...prev, onboardingCompleted: true }));
  }, []);

  const setProtectionActive = useCallback((protectionActive: boolean) => {
    setState((prev) => ({
      ...prev,
      protectionActive,
      lastUpdatedAr: 'الآن',
      lastUpdatedEn: 'Just now',
    }));
  }, []);

  const setProtectionLevel = useCallback((protectionLevel: ProtectionLevel) => {
    setState((prev) => {
      const updatedCategories = prev.categories.map((cat) => {
        if (protectionLevel === 'strict') return { ...cat, enabled: true };
        if (protectionLevel === 'enhanced') return { ...cat, enabled: !cat.strictOnly };
        // balanced
        return { ...cat, enabled: ['adult', 'explicit', 'dangerous', 'gambling'].includes(cat.id) };
      });

      const levelLabelAr =
        protectionLevel === 'strict' ? 'صارم' : protectionLevel === 'enhanced' ? 'مُعزّز' : 'متوازن';
      const levelLabelEn =
        protectionLevel === 'strict' ? 'Strict' : protectionLevel === 'enhanced' ? 'Enhanced' : 'Balanced';

      const newEvent: ProtectionEvent = {
        id: `ev-${Date.now()}`,
        type: 'level_updated',
        titleAr: `تم تحديث مستوى الحماية إلى ${levelLabelAr}`,
        titleEn: `Protection level updated to ${levelLabelEn}`,
        detailAr: 'تمت مزامنة تصنيفات التصفية تلقائيًا مع المستوى المختار.',
        detailEn: 'Filtering categories were synchronized automatically with the selected level.',
        timestampAr: 'الآن',
        timestampEn: 'Just now',
        status: 'active',
      };

      return {
        ...prev,
        protectionLevel,
        categories: updatedCategories,
        lastUpdatedAr: 'الآن',
        lastUpdatedEn: 'Just now',
        events: [newEvent, ...prev.events].slice(0, 20),
      };
    });
  }, []);

  const toggleCategory = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      lastUpdatedAr: 'الآن',
      lastUpdatedEn: 'Just now',
      categories: prev.categories.map((c) => (c.id === id ? { ...c, enabled: !c.enabled } : c)),
    }));
  }, []);

  const addCustomRule = useCallback((domain: string, type: 'blocked' | 'allowed') => {
    const clean = domain.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      customRules: [
        {
          id: `rule-${Date.now()}`,
          domain: clean,
          type,
          addedAt: new Date().toISOString().slice(0, 10),
          noteAr: type === 'blocked' ? 'قاعدة حجب مخصصة' : 'قاعدة سماح مخصصة',
          noteEn: type === 'blocked' ? 'Custom block rule' : 'Custom allow rule',
        },
        ...prev.customRules,
      ],
    }));
  }, []);

  const removeCustomRule = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      customRules: prev.customRules.filter((r) => r.id !== id),
    }));
  }, []);

  const simulateBlockedAttempt = useCallback((): ProtectionEvent => {
    const samples = [
      { domain: 'example-adult.test', catAr: 'المواقع الإباحية والبالغين', catEn: 'Adult Websites' },
      { domain: 'explicit-stream.test', catAr: 'المحتوى الصريح', catEn: 'Explicit Content' },
      { domain: 'unverified-bet.test', catAr: 'المقامرة والرهانات', catEn: 'Gambling & Betting' },
      { domain: 'phishing-alert.test', catAr: 'المواقع الخطرة والاحتيال', catEn: 'Dangerous & Phishing Sites' },
    ];
    const pick = samples[Math.floor(Math.random() * samples.length)];
    const event: ProtectionEvent = {
      id: `ev-${Date.now()}`,
      type: 'blocked_site',
      titleAr: 'تم حجب محاولة وصول محاكاة',
      titleEn: 'Simulated access attempt blocked',
      detailAr: `تم إيقاف الوصول إلى ${pick.domain} ضمن فئة ${pick.catAr}.`,
      detailEn: `Access to ${pick.domain} was blocked under ${pick.catEn}.`,
      domain: pick.domain,
      categoryAr: pick.catAr,
      categoryEn: pick.catEn,
      timestampAr: 'الآن',
      timestampEn: 'Just now',
      status: 'blocked',
    };
    setState((prev) => ({
      ...prev,
      blockedAttemptsToday: prev.blockedAttemptsToday + 1,
      lastUpdatedAr: 'الآن',
      lastUpdatedEn: 'Just now',
      events: [event, ...prev.events].slice(0, 20),
      notifications: [
        {
          id: `n-${Date.now()}`,
          category: 'protection',
          titleAr: 'تم حجب محاولة وصول',
          titleEn: 'Access attempt blocked',
          bodyAr: `تمت حماية الجهاز ومنع الوصول إلى ${pick.domain} بنجاح.`,
          bodyEn: `Your device was protected and ${pick.domain} was blocked.`,
          timeAr: 'الآن',
          timeEn: 'Just now',
          read: false,
          route: '/app/protection',
        },
        ...prev.notifications,
      ],
    }));
    return event;
  }, []);

  const updateShortVideoPlatform = useCallback(
    (id: string, updates: Partial<{ enabled: boolean; mode: RestrictionMode; dailyLimitMinutes: number }>) => {
      setState((prev) => ({
        ...prev,
        shortVideoPlatforms: prev.shortVideoPlatforms.map((p) => (p.id === id ? { ...p, ...updates } : p)),
      }));
    },
    []
  );

  const updateFocusPrefs = useCallback((updates: Partial<SakinaState['focus']>) => {
    setState((prev) => ({
      ...prev,
      focus: { ...prev.focus, ...updates },
    }));
  }, []);

  const recordFocusCompletion = useCallback((minutes: number) => {
    setState((prev) => {
      const newEvent: ProtectionEvent = {
        id: `ev-${Date.now()}`,
        type: 'focus_completed',
        titleAr: 'اكتملت جلسة التركيز',
        titleEn: 'Focus session completed',
        detailAr: `أتممت جلسة تركيز هادئة لمدة ${minutes} دقيقة.`,
        detailEn: `You completed a calm ${minutes}-minute Focus session.`,
        timestampAr: 'الآن',
        timestampEn: 'Just now',
        status: 'completed',
      };
      return {
        ...prev,
        focus: {
          ...prev.focus,
          completedSessionsToday: prev.focus.completedSessionsToday + 1,
          totalFocusMinutesToday: prev.focus.totalFocusMinutesToday + minutes,
          weeklyFocusMinutes: prev.focus.weeklyFocusMinutes + minutes,
        },
        events: [newEvent, ...prev.events].slice(0, 20),
        notifications: [
          {
            id: `n-${Date.now()}`,
            category: 'focus',
            titleAr: 'اكتملت جلسة التركيز',
            titleEn: 'Focus session completed',
            bodyAr: `أحسنت! أضفت ${minutes} دقيقة جديدة إلى رصيد تركيزك اليوم.`,
            bodyEn: `Well done! You added ${minutes} mindful focus minutes today.`,
            timeAr: 'الآن',
            timeEn: 'Just now',
            read: false,
            route: '/app/focus',
          },
          ...prev.notifications,
        ],
      };
    });
  }, []);

  const updateFamilyMember = useCallback((id: string, updates: Partial<FamilyMember>) => {
    setState((prev) => ({
      ...prev,
      familyMembers: prev.familyMembers.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    }));
  }, []);

  const addFamilyMember = useCallback((member: Omit<FamilyMember, 'id' | 'initials' | 'avatarTone'>) => {
    const tones = ['#244C3C', '#536B55', '#8C7A5B', '#6F7D6E'];
    const initials = (member.nameAr || member.nameEn).trim().slice(0, 2);
    const newMember: FamilyMember = {
      ...member,
      id: `fam-${Date.now()}`,
      initials,
      avatarTone: tones[Math.floor(Math.random() * tones.length)],
    };
    setState((prev) => ({
      ...prev,
      familyMembers: [...prev.familyMembers, newMember],
      notifications: [
        {
          id: `n-${Date.now()}`,
          category: 'family',
          titleAr: 'تمت إضافة فرد جديد للعائلة',
          titleEn: 'New family member added',
          bodyAr: `تمت دعوة ${member.nameAr} إلى مساحة عائلة سكينة بنجاح.`,
          bodyEn: `${member.nameEn} was invited to your Sakina family space.`,
          timeAr: 'الآن',
          timeEn: 'Just now',
          read: false,
          route: '/app/family',
        },
        ...prev.notifications,
      ],
    }));
  }, []);

  const toggleGoalCompletion = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      accountability: {
        ...prev.accountability,
        goals: prev.accountability.goals.map((g) =>
          g.id === id
            ? {
                ...g,
                completed: !g.completed,
                progress: !g.completed ? 100 : 75,
                streakDays: !g.completed ? g.streakDays + 1 : Math.max(0, g.streakDays - 1),
              }
            : g
        ),
      },
    }));
  }, []);

  const addGoal = useCallback((titleAr: string, titleEn: string) => {
    setState((prev) => ({
      ...prev,
      accountability: {
        ...prev.accountability,
        goals: [
          {
            id: `goal-${Date.now()}`,
            titleAr,
            titleEn: titleEn || titleAr,
            progress: 20,
            completed: false,
            streakDays: 1,
          },
          ...prev.accountability.goals,
        ],
      },
    }));
  }, []);

  const addCheckIn = useCallback((mood: 'good' | 'support' | 'review', note?: string) => {
    const labels = {
      good: { ar: 'كان يومًا جيدًا', en: 'It was a good day' },
      support: { ar: 'أحتاج إلى بعض الدعم', en: 'I need a little support' },
      review: { ar: 'أريد مراجعة أهدافي', en: 'I want to review my goals' },
    };
    setState((prev) => ({
      ...prev,
      accountability: {
        ...prev.accountability,
        lastCheckInAr: 'الآن',
        lastCheckInEn: 'Just now',
        weeklyScore: Math.min(100, prev.accountability.weeklyScore + 2),
        checkIns: [
          {
            id: `ci-${Date.now()}`,
            mood,
            labelAr: labels[mood].ar,
            labelEn: labels[mood].en,
            timestampAr: 'الآن',
            timestampEn: 'Just now',
            noteAr: note || undefined,
            noteEn: note || undefined,
          },
          ...prev.accountability.checkIns,
        ],
      },
    }));
  }, []);

  const updateAccountabilitySharing = useCallback(
    (updates: Partial<SakinaState['accountability']['sharing']>) => {
      setState((prev) => ({
        ...prev,
        accountability: {
          ...prev.accountability,
          sharing: { ...prev.accountability.sharing, ...updates },
        },
      }));
    },
    []
  );

  const invitePartner = useCallback((name: string, email: string) => {
    setState((prev) => ({
      ...prev,
      accountability: {
        ...prev.accountability,
        partnerNameAr: name,
        partnerNameEn: name,
        partnerEmail: email,
        connected: true,
        lastCheckInAr: 'تم إرسال الدعوة الآن',
        lastCheckInEn: 'Invitation sent just now',
      },
    }));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const updateUserProfile = useCallback(
    (updates: { userNameAr?: string; userNameEn?: string; userEmail?: string; dailyUsageGoalMinutes?: number }) => {
      setState((prev) => ({ ...prev, ...updates }));
    },
    []
  );

  const updatePrivacy = useCallback((updates: Partial<SakinaState['privacy']>) => {
    setState((prev) => ({ ...prev, privacy: { ...prev.privacy, ...updates } }));
  }, []);

  const updateIntegrity = useCallback((updates: Partial<SakinaState['integrity']>) => {
    setState((prev) => ({ ...prev, integrity: { ...prev.integrity, ...updates } }));
  }, []);

  const resetDemo = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_SAKINA_STATE);
  }, []);

  return (
    <SakinaContext.Provider
      value={{
        state,
        t,
        toasts,
        showToast,
        dismissToast,
        setLanguage,
        toggleLanguage,
        setTheme,
        setRole,
        setIntentions,
        completeOnboarding,
        setProtectionActive,
        setProtectionLevel,
        toggleCategory,
        addCustomRule,
        removeCustomRule,
        simulateBlockedAttempt,
        updateShortVideoPlatform,
        updateFocusPrefs,
        recordFocusCompletion,
        updateFamilyMember,
        addFamilyMember,
        toggleGoalCompletion,
        addGoal,
        addCheckIn,
        updateAccountabilitySharing,
        invitePartner,
        markNotificationRead,
        markAllNotificationsRead,
        updateUserProfile,
        updatePrivacy,
        updateIntegrity,
        resetDemo,
      }}
    >
      {children}
    </SakinaContext.Provider>
  );
};

export function useSakina() {
  const ctx = useContext(SakinaContext);
  if (!ctx) throw new Error('useSakina must be used within SakinaProvider');
  return ctx;
}
