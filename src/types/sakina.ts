export type Language = 'ar' | 'en';
export type UserRole = 'personal' | 'parent';
export type ProtectionLevel = 'balanced' | 'enhanced' | 'strict';
export type ThemeMode = 'light' | 'dark';
export type RestrictionMode = 'full' | 'focus_only' | 'limited' | 'reminder';

export interface ContentCategory {
  id: string;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  enabled: boolean;
  blockedCount: number;
  strictOnly?: boolean;
}

export interface CustomWebsiteRule {
  id: string;
  domain: string;
  type: 'blocked' | 'allowed';
  addedAt: string;
  noteAr?: string;
  noteEn?: string;
}

export interface ProtectionEvent {
  id: string;
  type: 'blocked_site' | 'restricted_short' | 'focus_completed' | 'level_updated' | 'integrity_alert';
  titleAr: string;
  titleEn: string;
  detailAr: string;
  detailEn: string;
  domain?: string;
  categoryAr?: string;
  categoryEn?: string;
  timestampAr: string;
  timestampEn: string;
  memberId?: string;
  status: 'blocked' | 'completed' | 'active' | 'warning';
}

export interface ShortVideoPlatform {
  id: string;
  name: string;
  nameAr: string;
  enabled: boolean;
  mode: RestrictionMode;
  dailyLimitMinutes: number;
  previousMinutes: number;
  currentMinutes: number;
}

export interface FamilyMember {
  id: string;
  nameAr: string;
  nameEn: string;
  initials: string;
  role: 'parent' | 'child' | 'partner';
  relationAr: string;
  relationEn: string;
  protectionLevel: ProtectionLevel;
  status: 'protected' | 'focus' | 'attention';
  screenTimeMinutes: number;
  dailyLimitMinutes: number;
  focusSessionsWeek: number;
  shortVideoRestricted: boolean;
  blockedAttemptsWeek: number;
  avatarTone: string;
  activeRestrictionsAr: string[];
  activeRestrictionsEn: string[];
  recentActivityAr: string;
  recentActivityEn: string;
}

export interface AccountabilityGoal {
  id: string;
  titleAr: string;
  titleEn: string;
  progress: number;
  completed: boolean;
  streakDays: number;
}

export interface CheckInEntry {
  id: string;
  mood: 'good' | 'support' | 'review';
  labelAr: string;
  labelEn: string;
  timestampAr: string;
  timestampEn: string;
  noteAr?: string;
  noteEn?: string;
}

export interface AccountabilityState {
  partnerNameAr: string;
  partnerNameEn: string;
  partnerEmail: string;
  connected: boolean;
  lastCheckInAr: string;
  lastCheckInEn: string;
  weeklyScore: number;
  sharing: {
    overallProgress: boolean;
    focusSessions: boolean;
    selectedAchievements: boolean;
    detailedBrowsing: boolean; // Always false by default, privacy-first
  };
  notifications: {
    dailyReminder: boolean;
    checkInAlerts: boolean;
    milestoneUpdates: boolean;
  };
  goals: AccountabilityGoal[];
  checkIns: CheckInEntry[];
}

export interface AppNotification {
  id: string;
  category: 'protection' | 'focus' | 'family' | 'accountability' | 'system';
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  timeAr: string;
  timeEn: string;
  read: boolean;
  route: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'sakina';
  text: string;
  time: string;
}

export interface FocusPreferences {
  defaultDuration: number;
  dailyTargetMinutes: number;
  restrictShortVideos: boolean;
  restrictWebsites: boolean;
  silenceNotifications: boolean;
  remindersEnabled: boolean;
  completedSessionsToday: number;
  totalFocusMinutesToday: number;
  weeklyFocusMinutes: number;
}

export interface SakinaState {
  language: Language;
  theme: ThemeMode;
  userNameAr: string;
  userNameEn: string;
  userEmail: string;
  role: UserRole;
  onboardingCompleted: boolean;
  intentions: string[];
  protectionActive: boolean;
  protectionLevel: ProtectionLevel;
  lastUpdatedAr: string;
  lastUpdatedEn: string;
  categories: ContentCategory[];
  customRules: CustomWebsiteRule[];
  events: ProtectionEvent[];
  shortVideoPlatforms: ShortVideoPlatform[];
  focus: FocusPreferences;
  familyMembers: FamilyMember[];
  accountability: AccountabilityState;
  notifications: AppNotification[];
  screenTimeTodayMinutes: number;
  shortVideoTodayMinutes: number;
  blockedAttemptsToday: number;
  dailyUsageGoalMinutes: number;
  privacy: {
    shareActivitySummary: boolean;
    anonymousInsights: boolean;
    localOnlyLogs: boolean;
  };
  integrity: {
    lastCheckAr: string;
    lastCheckEn: string;
    settingsLocked: boolean;
    uninstallGuard: boolean;
    filterMonitoring: boolean;
    tamperAlerts: boolean;
    adminRecovery: boolean;
    devicePermissions: boolean;
  };
}
