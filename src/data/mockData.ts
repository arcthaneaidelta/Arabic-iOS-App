import type { SakinaState } from '../types/sakina';

export const INITIAL_SAKINA_STATE: SakinaState = {
  language: 'ar',
  theme: 'light',
  userNameAr: 'أحمد',
  userNameEn: 'Ahmad',
  userEmail: 'ahmad@sakina.demo',
  role: 'personal',
  onboardingCompleted: false,
  intentions: ['protect_self', 'reduce_shorts', 'better_habits'],
  protectionActive: true,
  protectionLevel: 'enhanced',
  lastUpdatedAr: 'منذ ١٢ دقيقة',
  lastUpdatedEn: '12 mins ago',
  screenTimeTodayMinutes: 162, // 2h 42m
  shortVideoTodayMinutes: 18,
  blockedAttemptsToday: 7,
  dailyUsageGoalMinutes: 180,

  categories: [
    {
      id: 'adult',
      nameAr: 'المواقع الإباحية والبالغين',
      nameEn: 'Adult Websites',
      descAr: 'حجب تلقائي للمواقع والنطاقات المخصصة للبالغين.',
      descEn: 'Automatic filtering of adult-oriented domains and portals.',
      enabled: true,
      blockedCount: 14,
    },
    {
      id: 'explicit',
      nameAr: 'المحتوى الصريح وغير اللائق',
      nameEn: 'Explicit Content',
      descAr: 'تصفية الصور والوسائط الصريحة عبر المتصفحات المدعومة.',
      descEn: 'Filters explicit media and unsafe visual search results.',
      enabled: true,
      blockedCount: 9,
    },
    {
      id: 'gambling',
      nameAr: 'المقامرة والرهانات',
      nameEn: 'Gambling & Betting',
      descAr: 'منع الوصول إلى منصات الرهان والمقامرة الرقمية.',
      descEn: 'Prevents access to online betting and gambling platforms.',
      enabled: true,
      blockedCount: 3,
    },
    {
      id: 'violence',
      nameAr: 'العنف والمحتوى القاسي',
      nameEn: 'Violence & Graphic Media',
      descAr: 'تقييد المشاهد العنيفة والمحتوى المؤذي نفسيًا.',
      descEn: 'Restricts graphic violence and distressing visual content.',
      enabled: true,
      blockedCount: 2,
    },
    {
      id: 'harmful_communities',
      nameAr: 'المجتمعات الضارة',
      nameEn: 'Harmful Communities',
      descAr: 'حماية من المنتديات والمجموعات التي تشجع السلوكيات المؤذية.',
      descEn: 'Shields against forums promoting harmful or compulsive behavior.',
      enabled: true,
      blockedCount: 4,
    },
    {
      id: 'dangerous',
      nameAr: 'المواقع الخطرة والاحتيال',
      nameEn: 'Dangerous & Phishing Sites',
      descAr: 'تنبيه وحجب الروابط المشبوهة ومواقع التصيد الإلكتروني.',
      descEn: 'Blocks suspicious phishing links and deceptive web pages.',
      enabled: true,
      blockedCount: 5,
    },
    {
      id: 'other_inappropriate',
      nameAr: 'محتوى غير مناسب آخر',
      nameEn: 'Other Inappropriate Content',
      descAr: 'تصنيفات إضافية للمحتوى المشتت أو غير الملائم للفئة العمرية.',
      descEn: 'Additional filtering for distracting or age-inappropriate sources.',
      enabled: false,
      blockedCount: 1,
      strictOnly: true,
    },
  ],

  customRules: [
    {
      id: 'rule-1',
      domain: 'example-adult.test',
      type: 'blocked',
      addedAt: '2026-12-16',
      noteAr: 'نطاق تجريبي محجوب',
      noteEn: 'Demo blocked domain',
    },
    {
      id: 'rule-2',
      domain: 'endless-clips.test',
      type: 'blocked',
      addedAt: '2026-12-17',
      noteAr: 'تقييد المحتوى المشتت',
      noteEn: 'Distraction restriction',
    },
    {
      id: 'rule-3',
      domain: 'betting-demo.test',
      type: 'blocked',
      addedAt: '2026-12-18',
      noteAr: 'فئة المقامرة',
      noteEn: 'Gambling category',
    },
    {
      id: 'rule-4',
      domain: 'learning-hub.test',
      type: 'allowed',
      addedAt: '2026-12-15',
      noteAr: 'منصة تعليمية موثوقة',
      noteEn: 'Trusted learning resource',
    },
  ],

  events: [
    {
      id: 'ev-1',
      type: 'blocked_site',
      titleAr: 'تم حجب موقع بالغين',
      titleEn: 'Adult website blocked',
      detailAr: 'تم منع الوصول إلى example-adult.test وفق مستوى الحماية المُعزّز.',
      detailEn: 'Access to example-adult.test was blocked under Enhanced protection.',
      domain: 'example-adult.test',
      categoryAr: 'المواقع الإباحية والبالغين',
      categoryEn: 'Adult Websites',
      timestampAr: 'اليوم، ٤:١٥ م',
      timestampEn: 'Today, 4:15 PM',
      memberId: 'ahmad',
      status: 'blocked',
    },
    {
      id: 'ev-2',
      type: 'restricted_short',
      titleAr: 'تفعيل تقييد الفيديوهات القصيرة',
      titleEn: 'Short-video restriction activated',
      detailAr: 'تم إيقاف الوصول إلى Instagram Reels بعد تجاوز الحد اليومي.',
      detailEn: 'Instagram Reels paused after reaching the daily mindful limit.',
      categoryAr: 'المحتوى القصير',
      categoryEn: 'Short-form Content',
      timestampAr: 'اليوم، ٢:٤٠ م',
      timestampEn: 'Today, 2:40 PM',
      memberId: 'ahmad',
      status: 'active',
    },
    {
      id: 'ev-3',
      type: 'focus_completed',
      titleAr: 'اكتملت جلسة التركيز',
      titleEn: 'Focus session completed',
      detailAr: 'أنهى أحمد جلسة تركيز هادئة لمدة ٤٥ دقيقة دون مقاطعات.',
      detailEn: 'Ahmad completed a calm 45-minute Focus Mode session uninterrupted.',
      timestampAr: 'اليوم، ١١:٣٠ ص',
      timestampEn: 'Today, 11:30 AM',
      memberId: 'ahmad',
      status: 'completed',
    },
    {
      id: 'ev-4',
      type: 'blocked_site',
      titleAr: 'رصد محتوى مقيّد',
      titleEn: 'Restricted content detected',
      detailAr: 'تم تصفية نتيجة غير ملائمة على جهاز عمر تلقائيًا.',
      detailEn: 'An age-inappropriate link was filtered automatically on Omar’s device.',
      domain: 'unsafe-media.test',
      categoryAr: 'المحتوى الصريح',
      categoryEn: 'Explicit Content',
      timestampAr: 'أمس، ٩:٠٥ م',
      timestampEn: 'Yesterday, 9:05 PM',
      memberId: 'omar',
      status: 'blocked',
    },
  ],

  shortVideoPlatforms: [
    {
      id: 'reels',
      name: 'Instagram Reels',
      nameAr: 'إنستغرام ريلز',
      enabled: true,
      mode: 'limited',
      dailyLimitMinutes: 15,
      previousMinutes: 64,
      currentMinutes: 12,
    },
    {
      id: 'shorts',
      name: 'YouTube Shorts',
      nameAr: 'يوتيوب شورتس',
      enabled: true,
      mode: 'focus_only',
      dailyLimitMinutes: 10,
      previousMinutes: 48,
      currentMinutes: 6,
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      nameAr: 'تيك توك',
      enabled: true,
      mode: 'full',
      dailyLimitMinutes: 0,
      previousMinutes: 52,
      currentMinutes: 0,
    },
    {
      id: 'other_shorts',
      name: 'Other Short-Form Feeds',
      nameAr: 'محتوى قصير آخر',
      enabled: true,
      mode: 'reminder',
      dailyLimitMinutes: 20,
      previousMinutes: 25,
      currentMinutes: 8,
    },
  ],

  focus: {
    defaultDuration: 25,
    dailyTargetMinutes: 90,
    restrictShortVideos: true,
    restrictWebsites: true,
    silenceNotifications: true,
    remindersEnabled: true,
    completedSessionsToday: 2,
    totalFocusMinutesToday: 70,
    weeklyFocusMinutes: 340,
  },

  familyMembers: [
    {
      id: 'ahmad',
      nameAr: 'أحمد',
      nameEn: 'Ahmad',
      initials: 'أح',
      role: 'parent',
      relationAr: 'ولي الأمر',
      relationEn: 'Parent',
      protectionLevel: 'enhanced',
      status: 'protected',
      screenTimeMinutes: 162,
      dailyLimitMinutes: 180,
      focusSessionsWeek: 9,
      shortVideoRestricted: true,
      blockedAttemptsWeek: 11,
      avatarTone: '#244C3C',
      activeRestrictionsAr: ['حماية المواقع المُعزّزة', 'تقييد الفيديوهات القصيرة', 'جلسات تركيز يومية'],
      activeRestrictionsEn: ['Enhanced Web Filter', 'Short-Video Limits', 'Daily Focus Sessions'],
      recentActivityAr: 'أكمل جلسة تركيز لمدة ٤٥ دقيقة اليوم',
      recentActivityEn: 'Completed a 45-min Focus session today',
    },
    {
      id: 'layan',
      nameAr: 'ليان',
      nameEn: 'Layan',
      initials: 'لي',
      role: 'child',
      relationAr: 'ابنة (١٣ سنة)',
      relationEn: 'Daughter (13)',
      protectionLevel: 'strict',
      status: 'focus',
      screenTimeMinutes: 95,
      dailyLimitMinutes: 120,
      focusSessionsWeek: 6,
      shortVideoRestricted: true,
      blockedAttemptsWeek: 4,
      avatarTone: '#536B55',
      activeRestrictionsAr: ['حماية صارمة للمتصفح', 'حجب كامل لتيك توك وريلز', 'وضع الدراسة من ٤ إلى ٦ مساءً'],
      activeRestrictionsEn: ['Strict Browser Protection', 'Full Reels & TikTok Block', 'Study Focus 4–6 PM'],
      recentActivityAr: 'في وضع التركيز الدراسي حاليًا',
      recentActivityEn: 'Currently in Study Focus Mode',
    },
    {
      id: 'omar',
      nameAr: 'عمر',
      nameEn: 'Omar',
      initials: 'عم',
      role: 'child',
      relationAr: 'ابن (١٠ سنوات)',
      relationEn: 'Son (10)',
      protectionLevel: 'strict',
      status: 'protected',
      screenTimeMinutes: 74,
      dailyLimitMinutes: 90,
      focusSessionsWeek: 5,
      shortVideoRestricted: true,
      blockedAttemptsWeek: 6,
      avatarTone: '#8C7A5B',
      activeRestrictionsAr: ['حماية صارمة ومحتوى آمن للأطفال', 'تقييد يوتيوب شورتس', 'إغلاق الشاشة ٨:٣٠ مساءً'],
      activeRestrictionsEn: ['Strict Child-Safe Filtering', 'YouTube Shorts Restricted', 'Bedtime Pause at 8:30 PM'],
      recentActivityAr: 'تم حجب رابط غير مناسب تلقائيًا أمس',
      recentActivityEn: 'Inappropriate link filtered automatically yesterday',
    },
    {
      id: 'sara',
      nameAr: 'سارة',
      nameEn: 'Sara',
      initials: 'سا',
      role: 'partner',
      relationAr: 'شريكة المساءلة',
      relationEn: 'Accountability Partner',
      protectionLevel: 'balanced',
      status: 'protected',
      screenTimeMinutes: 138,
      dailyLimitMinutes: 180,
      focusSessionsWeek: 8,
      shortVideoRestricted: true,
      blockedAttemptsWeek: 2,
      avatarTone: '#6F7D6E',
      activeRestrictionsAr: ['مشاركة ملخص التقدم الأسبوعي فقط', 'تسجيلات وصول داعمة'],
      activeRestrictionsEn: ['Weekly Progress Summary Only', 'Supportive Check-ins Enabled'],
      recentActivityAr: 'أرسلت تسجيل وصول داعم منذ ساعتين',
      recentActivityEn: 'Sent a supportive check-in 2 hours ago',
    },
  ],

  accountability: {
    partnerNameAr: 'سارة',
    partnerNameEn: 'Sara',
    partnerEmail: 'sara.partner@sakina.demo',
    connected: true,
    lastCheckInAr: 'منذ ساعتين',
    lastCheckInEn: '2 hours ago',
    weeklyScore: 88,
    sharing: {
      overallProgress: true,
      focusSessions: true,
      selectedAchievements: true,
      detailedBrowsing: false,
    },
    notifications: {
      dailyReminder: true,
      checkInAlerts: true,
      milestoneUpdates: true,
    },
    goals: [
      {
        id: 'goal-1',
        titleAr: 'تقليل مشاهدة الفيديوهات القصيرة إلى أقل من ٢٠ دقيقة يوميًا',
        titleEn: 'Keep short-video consumption under 20 mins daily',
        progress: 85,
        completed: false,
        streakDays: 6,
      },
      {
        id: 'goal-2',
        titleAr: 'إتمام جلستي تركيز يوميًا خلال أيام العمل',
        titleEn: 'Complete two daily Focus Mode sessions on weekdays',
        progress: 100,
        completed: true,
        streakDays: 9,
      },
      {
        id: 'goal-3',
        titleAr: 'الحفاظ على إعدادات الحماية المفعلة دون تعطيل',
        titleEn: 'Maintain active protection settings without interruption',
        progress: 100,
        completed: true,
        streakDays: 14,
      },
      {
        id: 'goal-4',
        titleAr: 'إيقاف التصفح قبل النوم بـ ٤٥ دقيقة',
        titleEn: 'Pause browsing 45 minutes before sleep',
        progress: 60,
        completed: false,
        streakDays: 4,
      },
    ],
    checkIns: [
      {
        id: 'ci-1',
        mood: 'good',
        labelAr: 'كان يومًا جيدًا ومتوازنًا',
        labelEn: 'It was a calm, balanced day',
        timestampAr: 'أمس، ٨:٣٠ م',
        timestampEn: 'Yesterday, 8:30 PM',
        noteAr: 'التزمت بجلستي تركيز وقلّلت التصفح المسائي.',
        noteEn: 'Completed two focus sessions and reduced evening scrolling.',
      },
      {
        id: 'ci-2',
        mood: 'review',
        labelAr: 'مراجعة الأهداف الأسبوعية',
        labelEn: 'Reviewed weekly goals',
        timestampAr: 'قبل ٣ أيام',
        timestampEn: '3 days ago',
        noteAr: 'تم تحديث هدف الفيديوهات القصيرة بنجاح.',
        noteEn: 'Updated short-video reduction goal successfully.',
      },
    ],
  },

  notifications: [
    {
      id: 'n-1',
      category: 'protection',
      titleAr: 'تمت حماية جهازك بنجاح',
      titleEn: 'Your device is actively protected',
      bodyAr: 'تم حجب محاولة وصول غير مرغوبة إلى example-adult.test تلقائيًا.',
      bodyEn: 'An unwanted access attempt to example-adult.test was blocked automatically.',
      timeAr: 'منذ ١٥ دقيقة',
      timeEn: '15 mins ago',
      read: false,
      route: '/app/protection',
    },
    {
      id: 'n-2',
      category: 'accountability',
      titleAr: 'أرسل شريك المساءلة تسجيل وصول جديدًا',
      titleEn: 'Your accountability partner sent a check-in',
      bodyAr: 'سارة: "عمل رائع هذا الأسبوع! استمر في وتيرة جلسات التركيز الهادئة."',
      bodyEn: 'Sara: "Great rhythm this week! Keep up your calm focus sessions."',
      timeAr: 'منذ ساعتين',
      timeEn: '2 hours ago',
      read: false,
      route: '/app/accountability',
    },
    {
      id: 'n-3',
      category: 'focus',
      titleAr: 'اكتملت جلسة التركيز',
      titleEn: 'Focus session completed',
      bodyAr: 'أتممت ٤٥ دقيقة من التركيز الهادئ. تقدمك الأسبوعي وصل إلى ٧٦٪.',
      bodyEn: 'You completed 45 minutes of calm focus. Weekly progress is now 76%.',
      timeAr: 'اليوم، ١١:٣٠ ص',
      timeEn: 'Today, 11:30 AM',
      read: false,
      route: '/app/focus',
    },
    {
      id: 'n-4',
      category: 'family',
      titleAr: 'تم تحديث مستوى الحماية',
      titleEn: 'Protection level updated',
      bodyAr: 'جهاز ليان يعمل الآن على مستوى الحماية الصارم مع وضع الدراسة.',
      bodyEn: 'Layan’s device is now on Strict protection with Study Focus enabled.',
      timeAr: 'أمس، ٧:٢٠ م',
      timeEn: 'Yesterday, 7:20 PM',
      read: true,
      route: '/app/family',
    },
    {
      id: 'n-5',
      category: 'accountability',
      titleAr: 'حان وقت مراجعة أهدافك',
      titleEn: 'Time to review your goals',
      bodyAr: 'تبقّى يومان على نهاية الأسبوع. خذ دقيقة لمراجعة خطتك الرقمية.',
      bodyEn: 'Two days left in the week. Take a calm moment to review your habits.',
      timeAr: 'قبل يومين',
      timeEn: '2 days ago',
      read: true,
      route: '/app/accountability',
    },
  ],

  privacy: {
    shareActivitySummary: true,
    anonymousInsights: false,
    localOnlyLogs: true,
  },

  integrity: {
    lastCheckAr: 'اليوم، ٩:٠٠ ص',
    lastCheckEn: 'Today, 9:00 AM',
    settingsLocked: true,
    uninstallGuard: true,
    filterMonitoring: true,
    tamperAlerts: true,
    adminRecovery: true,
    devicePermissions: true,
  },
};

// Deterministic chart datasets
export const WELLBEING_CHART_DATA = {
  daily: [
    { labelAr: '٨ ص', labelEn: '8 AM', screenMins: 18, focusMins: 25, shortsMins: 0, blocked: 0 },
    { labelAr: '١٠ ص', labelEn: '10 AM', screenMins: 24, focusMins: 45, shortsMins: 4, blocked: 1 },
    { labelAr: '١٢ م', labelEn: '12 PM', screenMins: 32, focusMins: 0, shortsMins: 6, blocked: 2 },
    { labelAr: '٢ م', labelEn: '2 PM', screenMins: 28, focusMins: 25, shortsMins: 5, blocked: 1 },
    { labelAr: '٤ م', labelEn: '4 PM', screenMins: 35, focusMins: 45, shortsMins: 3, blocked: 2 },
    { labelAr: '٦ م', labelEn: '6 PM', screenMins: 25, focusMins: 0, shortsMins: 0, blocked: 1 },
  ],
  weekly: [
    { labelAr: 'السبت', labelEn: 'Sat', screenMins: 195, focusMins: 45, shortsMins: 32, blocked: 6 },
    { labelAr: 'الأحد', labelEn: 'Sun', screenMins: 178, focusMins: 60, shortsMins: 26, blocked: 4 },
    { labelAr: 'الإثنين', labelEn: 'Mon', screenMins: 165, focusMins: 75, shortsMins: 22, blocked: 5 },
    { labelAr: 'الثلاثاء', labelEn: 'Tue', screenMins: 152, focusMins: 90, shortsMins: 19, blocked: 3 },
    { labelAr: 'الأربعاء', labelEn: 'Wed', screenMins: 170, focusMins: 65, shortsMins: 21, blocked: 4 },
    { labelAr: 'الخميس', labelEn: 'Thu', screenMins: 148, focusMins: 80, shortsMins: 15, blocked: 2 },
    { labelAr: 'الجمعة', labelEn: 'Fri', screenMins: 162, focusMins: 70, shortsMins: 18, blocked: 7 },
  ],
  monthly: [
    { labelAr: 'الأسبوع ١', labelEn: 'Week 1', screenMins: 235, focusMins: 210, shortsMins: 58, blocked: 29 },
    { labelAr: 'الأسبوع ٢', labelEn: 'Week 2', screenMins: 205, focusMins: 265, shortsMins: 41, blocked: 22 },
    { labelAr: 'الأسبوع ٣', labelEn: 'Week 3', screenMins: 182, focusMins: 310, shortsMins: 27, blocked: 18 },
    { labelAr: 'الأسبوع ٤', labelEn: 'Week 4', screenMins: 164, focusMins: 340, shortsMins: 19, blocked: 14 },
  ],
};

export const SHORTS_COMPARISON_DATA = [
  { dayAr: 'السبت', dayEn: 'Sat', previous: 68, current: 24 },
  { dayAr: 'الأحد', dayEn: 'Sun', previous: 62, current: 20 },
  { dayAr: 'الإثنين', dayEn: 'Mon', previous: 55, current: 18 },
  { dayAr: 'الثلاثاء', dayEn: 'Tue', previous: 71, current: 16 },
  { dayAr: 'الأربعاء', dayEn: 'Wed', previous: 64, current: 19 },
  { dayAr: 'الخميس', dayEn: 'Thu', previous: 59, current: 14 },
  { dayAr: 'الجمعة', dayEn: 'Fri', previous: 74, current: 18 },
];

export const BLOCKED_CATEGORY_DISTRIBUTION = [
  { nameAr: 'مواقع البالغين', nameEn: 'Adult Sites', value: 38, color: '#244C3C' },
  { nameAr: 'محتوى صريح', nameEn: 'Explicit Media', value: 24, color: '#536B55' },
  { nameAr: 'مواقع خطرة', nameEn: 'Dangerous Links', value: 16, color: '#B69B68' },
  { nameAr: 'مجتمعات ضارة', nameEn: 'Harmful Groups', value: 12, color: '#A8B6A0' },
  { nameAr: 'المقامرة والعنف', nameEn: 'Gambling & Violence', value: 10, color: '#B96B62' },
];

// Local compassionate AI Companion response engine (no backend)
export function generateCompanionReply(input: string, lang: 'ar' | 'en', turnIndex: number): string {
  const normalized = input.toLowerCase();

  // Crisis / severe emotional distress guardrail
  const crisisKeywords = ['أؤذي نفسي', 'انتحار', 'لا أريد العيش', 'يأس شديد', 'hurt myself', 'suicide', 'end my life', 'hopeless'];
  if (crisisKeywords.some((k) => normalized.includes(k))) {
    return lang === 'ar'
      ? 'أشعر بمدى صعوبة ما تمرّ به الآن، وأقدّر شجاعتك في التعبير عنه. أنت لست وحدك، ولكنني رفيق رقمي ولست بديلًا عن الدعم المتخصص. من فضلك تواصل الآن مع شخص موثوق من عائلتك أو مع مختص نفسي أو خط مساندة قريب منك. سلامتك هي الأهم.'
      : 'I hear how heavy this moment feels, and I appreciate you sharing it. You do not have to carry this alone—while I am a digital wellbeing companion and not a substitute for professional care, please reach out right now to a trusted person in your life or a qualified professional / local support line. Your wellbeing matters deeply.';
  }

  // Temptation / urges
  const urgeKeywords = ['رغبة', 'محتوى', 'أعود', 'عادة', 'إغراء', 'ضعف', 'urge', 'tempt', 'relapse', 'watch', 'habit'];
  if (urgeKeywords.some((k) => normalized.includes(k))) {
    const repliesAr = [
      'لا بأس، خذ نفسًا هادئًا للحظة. الشعور بالرغبة لا يعني أنك مضطر للاستجابة لها؛ هي مجرد موجة تمر وتهدأ خلال دقائق قليلة. هل نبدأ معًا تمرين "أحتاج إلى لحظة" لمدة دقيقة واحدة؟',
      'أقدّر وعيك بهذه اللحظة وتوقفك للحديث قبل اتخاذ أي خطوة. هذه بحد ذاتها قوة حقيقية. ما الذي تشعر به الآن—هل هو ملل، تعب، أم ضغط يومي؟',
      'لست بحاجة إلى حسم الأمر للأبد الآن، يكفي أن تمنح نفسك خمس دقائق من الهدوء بعيدًا عن الشاشة. يمكنك أيضًا تشغيل جلسة تركيز قصيرة أو شرب كوب ماء ثم نكمل حديثنا.',
    ];
    const repliesEn = [
      'It is okay—pause and take one slow breath. Feeling an urge does not mean you have to act on it; urges rise and settle within a few minutes. Would you like to try the 60-second "I need a moment" breathing pause together?',
      'Pausing to talk instead of reacting automatically is already a meaningful step. What is underneath this moment right now—boredom, fatigue, or stress from the day?',
      'You do not have to decide everything for the rest of the week—just give yourself five quiet minutes away from the trigger. Starting a short Focus session or stepping away for a glass of water can help reset the moment.',
    ];
    return lang === 'ar' ? repliesAr[turnIndex % repliesAr.length] : repliesEn[turnIndex % repliesEn.length];
  }

  // Distraction / time / shorts
  const distractKeywords = ['وقت', 'تشتت', 'تصفح', 'فيديو', 'ريلز', 'شورتس', 'time', 'distract', 'scroll', 'reels', 'shorts'];
  if (distractKeywords.some((k) => normalized.includes(k))) {
    const repliesAr = [
      'التصفح السريع مصمّم ليجذب انتباهنا دون أن نشعر، فلا تقسُ على نفسك. ما رأيك أن نبدأ بخطوة صغيرة اليوم: تفعيل تقييد الفيديوهات القصيرة لساعة واحدة والانتقال إلى نشاط يريح ذهنك؟',
      'استعادة وقتك تبدأ بلحظة وعي مثل هذه. هل هناك وقت معيّن في يومك يكثر فيه التشتت—كالمساء أو فترات الاستراحة؟ يمكننا ضبط تذكير هادئ لذلك الوقت.',
    ];
    const repliesEn = [
      'Short-form feeds are designed to pull attention effortlessly, so be gentle with yourself. What if we take one small step today: enable a 1-hour short-video pause and switch to something restorative?',
      'Reclaiming your time starts with noticing the pattern. Is there a specific time of day—like late evening or work breaks—when scrolling tends to creep in?',
    ];
    return lang === 'ar' ? repliesAr[turnIndex % repliesAr.length] : repliesEn[turnIndex % repliesEn.length];
  }

  // Focus
  const focusKeywords = ['تركيز', 'جلسة', 'دراسة', 'عمل', 'focus', 'study', 'work', 'session'];
  if (focusKeywords.some((k) => normalized.includes(k))) {
    const repliesAr = [
      'فكرة ممتازة! جلسة تركيز لمدة ٢٥ دقيقة كافية تمامًا لتغيير إيقاع يومك وإعادة الهدوء لذهنك. اختر مهمة واحدة واضحة فقط، وسأكون هنا عندما تنتهي. يمكنك الانتقال مباشرة إلى وضع التركيز متى شئت.',
      'لنبقِ البداية خفيفة وبسيطة: ١٥ دقيقة فقط دون إشعارات أو تصفح. بمجرد أن تبدأ، يصبح الاستمرار أسهل بكثير. ما هي المهمة الواحدة التي تود إنجازها الآن؟',
    ];
    const repliesEn = [
      'That sounds like a grounded next step. Even a single 25-minute Focus session can reset your whole rhythm. Pick just one clear task, silence distractions, and begin gently.',
      'Let’s keep the bar light: 15 calm minutes without feeds or alerts. Starting is the hardest part. What is the one thing you would like to give your attention to right now?',
    ];
    return lang === 'ar' ? repliesAr[turnIndex % repliesAr.length] : repliesEn[turnIndex % repliesEn.length];
  }

  // Motivation / encouragement
  const motiveKeywords = ['تشجيع', 'دعم', 'تغيير', 'تعب', 'ضغط', 'encourage', 'motivat', 'stress', 'tired', 'change'];
  if (motiveKeywords.some((k) => normalized.includes(k))) {
    const repliesAr = [
      'التغيير الحقيقي لا يحدث دفعة واحدة، بل عبر خطوات صغيرة وهادئة تتكرر كل يوم. وجودك هنا واهتمامك بحياتك الرقمية دليل صادق على أنك تسير في الاتجاه الصحيح.',
      'لقد حققت هذا الأسبوع تقدمًا ملموسًا في تقليل التشتت وإتمام جلسات التركيز. تذكّر أن الأيام الهادئة وغير المثالية جزء طبيعي من الرحلة—أنت تبني عادة طويلة الأمد، لا سباقًا قصيرًا.',
    ];
    const repliesEn = [
      'Meaningful change rarely happens overnight—it grows through small, steady choices. Being here and caring about your digital peace is already proof you are moving forward.',
      'You have already made steady progress this week in reducing distractions and completing focus sessions. Imperfect days are a normal part of building lasting habits.',
    ];
    return lang === 'ar' ? repliesAr[turnIndex % repliesAr.length] : repliesEn[turnIndex % repliesEn.length];
  }

  // Default warm empathetic response
  const defaultsAr = [
    'أنا أستمع إليك بكل هدوء. خذ وقتك في التعبير عما يدور في ذهنك—هل تفضل أن نرتّب أفكارك معًا، أم نأخذ دقيقة تنفّس قصيرة؟',
    'شكرًا لمشاركتك هذا معي. أحيانًا يكون مجرد التوقف والتفكير بهدوء هو أفضل خطوة نحتاجها. ما الذي قد يجلب لك بعض الطمأنينة في الساعة القادمة؟',
  ];
  const defaultsEn = [
    'I am here and listening without judgment. Take your time—would it help to talk through what is on your mind, or try a brief 60-second grounding pause?',
    'Thank you for sharing that. Sometimes simply pausing to reflect is the calmest step forward. What is one small thing that would bring you a bit of peace over the next hour?',
  ];
  return lang === 'ar' ? defaultsAr[turnIndex % defaultsAr.length] : defaultsEn[turnIndex % defaultsEn.length];
}
