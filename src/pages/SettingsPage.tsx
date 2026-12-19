import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Globe,
  ShieldCheck,
  Timer,
  Sun,
  Moon,
  Lock,
  RotateCcw,
} from 'lucide-react';
import { useSakina } from '../context/SakinaContext';
import { Switch } from '../components/ui/SakinaPrimitives';
import type { ProtectionLevel, UserRole } from '../types/sakina';

export const SettingsPage: React.FC = () => {
  const {
    state,
    t,
    setLanguage,
    setTheme,
    setRole,
    setProtectionLevel,
    updateFocusPrefs,
    updateUserProfile,
    updatePrivacy,
    resetDemo,
    showToast,
  } = useSakina();
  const navigate = useNavigate();

  const [nameInput, setNameInput] = useState(state.language === 'ar' ? state.userNameAr : state.userNameEn);
  const [emailInput, setEmailInput] = useState(state.userEmail);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    updateUserProfile({
      userNameAr: nameInput.trim(),
      userNameEn: nameInput.trim(),
      userEmail: emailInput.trim() || state.userEmail,
    });
    showToast(t('تم حفظ بيانات الحساب محليًا.', 'Account profile saved locally.'));
  };

  const handleResetDemo = () => {
    resetDemo();
    showToast(t('تمت إعادة ضبط النموذج إلى حالته الأصلية.', 'Demo restored to its original state.'), 'info');
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Account Section */}
      <section className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-5">
        <div className="flex items-center gap-2.5">
          <User className="w-5 h-5 text-[#244C3C] dark:text-[#A8B6A0]" />
          <h2 className="text-lg font-semibold text-app-primary">{t('الحساب والملف الشخصي', 'Account & Profile')}</h2>
        </div>

        <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-app-secondary mb-1.5">{t('الاسم', 'Display Name')}</label>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-app-secondary mb-1.5">{t('البريد الإلكتروني', 'Email')}</label>
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-app-secondary mb-1.5">{t('دور الحساب', 'Account Role')}</label>
            <div className="grid grid-cols-2 gap-2">
              {(['personal', 'parent'] as UserRole[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    setRole(r);
                    showToast(t('تم تحديث دور الحساب.', 'Account role updated.'));
                  }}
                  className={`py-2.5 rounded-xl text-xs font-medium border cursor-pointer ${
                    state.role === r ? 'bg-[#244C3C] text-[#FEFDF9] border-[#244C3C]' : 'bg-app-main border-app text-app-secondary'
                  }`}
                >
                  {r === 'personal' ? t('شخصي', 'Personal') : t('ولي أمر', 'Parent')}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] cursor-pointer"
            >
              {t('حفظ التغييرات', 'Save Changes')}
            </button>
          </div>
        </form>
      </section>

      {/* Language & Appearance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-4">
          <div className="flex items-center gap-2.5">
            <Globe className="w-5 h-5 text-[#244C3C] dark:text-[#A8B6A0]" />
            <h3 className="text-base font-semibold text-app-primary">{t('اللغة والاتجاه', 'Language & Direction')}</h3>
          </div>
          <p className="text-xs text-app-muted">
            {t('يتبدل اتجاه الواجهة تلقائيًا بين العربية (RTL) والإنجليزية (LTR).', 'Automatically switches layout direction between Arabic (RTL) and English (LTR).')}
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setLanguage('ar')}
              className={`py-3 rounded-xl text-sm font-medium border cursor-pointer ${
                state.language === 'ar' ? 'bg-[#244C3C] text-[#FEFDF9] border-[#244C3C]' : 'bg-app-main border-app text-app-secondary'
              }`}
            >
              العربية (RTL)
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`py-3 rounded-xl text-sm font-medium border cursor-pointer ${
                state.language === 'en' ? 'bg-[#244C3C] text-[#FEFDF9] border-[#244C3C]' : 'bg-app-main border-app text-app-secondary'
              }`}
            >
              English (LTR)
            </button>
          </div>
        </section>

        <section className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-4">
          <div className="flex items-center gap-2.5">
            {state.theme === 'dark' ? (
              <Moon className="w-5 h-5 text-[#A8B6A0]" />
            ) : (
              <Sun className="w-5 h-5 text-[#244C3C]" />
            )}
            <h3 className="text-base font-semibold text-app-primary">{t('المظهر', 'Appearance')}</h3>
          </div>
          <p className="text-xs text-app-muted">
            {t('اختر المظهر العاجي الدافئ أو الوضع الليلي الهادئ.', 'Choose Warm Ivory light theme or calm forest dark mode.')}
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`py-3 rounded-xl text-sm font-medium border inline-flex items-center justify-center gap-2 cursor-pointer ${
                state.theme === 'light' ? 'bg-[#244C3C] text-[#FEFDF9] border-[#244C3C]' : 'bg-app-main border-app text-app-secondary'
              }`}
            >
              <Sun className="w-4 h-4" />
              <span>{t('فاتح', 'Light')}</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`py-3 rounded-xl text-sm font-medium border inline-flex items-center justify-center gap-2 cursor-pointer ${
                state.theme === 'dark' ? 'bg-[#244C3C] text-[#FEFDF9] border-[#244C3C]' : 'bg-app-main border-app text-app-secondary'
              }`}
            >
              <Moon className="w-4 h-4" />
              <span>{t('داكن هادئ', 'Calm Dark')}</span>
            </button>
          </div>
        </section>
      </div>

      {/* Protection & Focus Defaults */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#244C3C] dark:text-[#A8B6A0]" />
            <h3 className="text-base font-semibold text-app-primary">{t('مستوى الحماية الافتراضي', 'Default Protection')}</h3>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(['balanced', 'enhanced', 'strict'] as ProtectionLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setProtectionLevel(lvl);
                  showToast(t('تم تحديث مستوى الحماية الافتراضي.', 'Default protection updated.'));
                }}
                className={`py-2.5 rounded-xl text-xs font-medium border cursor-pointer ${
                  state.protectionLevel === lvl
                    ? 'bg-[#244C3C] text-[#FEFDF9] border-[#244C3C]'
                    : 'bg-app-main border-app text-app-secondary'
                }`}
              >
                {lvl === 'strict' ? t('صارم', 'Strict') : lvl === 'enhanced' ? t('مُعزّز', 'Enhanced') : t('متوازن', 'Balanced')}
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-4">
          <div className="flex items-center gap-2.5">
            <Timer className="w-5 h-5 text-[#244C3C] dark:text-[#A8B6A0]" />
            <h3 className="text-base font-semibold text-app-primary">{t('تفضيلات التركيز', 'Focus Preferences')}</h3>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-app-secondary">{t('المدة الافتراضية للجلسة', 'Default Session Length')}</span>
            <select
              value={state.focus.defaultDuration}
              onChange={(e) => updateFocusPrefs({ defaultDuration: Number(e.target.value) })}
              className="px-3 py-1.5 rounded-xl bg-app-main border border-app text-xs font-medium text-app-primary"
            >
              {[15, 25, 45, 60].map((m) => (
                <option key={m} value={m}>
                  {m} {t('دقيقة', 'mins')}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-app-secondary">{t('تذكيرات التركيز اليومية', 'Daily Focus Reminders')}</span>
            <Switch
              checked={state.focus.remindersEnabled}
              onChange={(v) => updateFocusPrefs({ remindersEnabled: v })}
            />
          </div>
        </section>
      </div>

      {/* Privacy & Reset Demo */}
      <section className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-4">
        <div className="flex items-center gap-2.5">
          <Lock className="w-5 h-5 text-[#244C3C] dark:text-[#A8B6A0]" />
          <h3 className="text-base font-semibold text-app-primary">{t('الخصوصية وإدارة بيانات العرض', 'Privacy & Demo Data')}</h3>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-app-main border border-app">
            <span className="text-xs sm:text-sm text-app-primary">
              {t('مشاركة ملخص النشاط مع العائلة/شريك المساءلة فقط', 'Share high-level summary with family/partner only')}
            </span>
            <Switch
              checked={state.privacy.shareActivitySummary}
              onChange={(v) => updatePrivacy({ shareActivitySummary: v })}
            />
          </div>
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-app-main border border-app">
            <span className="text-xs sm:text-sm text-app-primary">
              {t('الاحتفاظ بسجل الأحداث محليًا على الجهاز', 'Keep activity logs stored locally on device')}
            </span>
            <Switch
              checked={state.privacy.localOnlyLogs}
              onChange={(v) => updatePrivacy({ localOnlyLogs: v })}
            />
          </div>
        </div>

        <div className="pt-4 border-t border-app flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-app-primary">{t('إعادة ضبط بيانات العرض التجريبي', 'Reset Demo Experience')}</p>
            <p className="text-xs text-app-muted">
              {t('يعيد جميع الإعدادات والأعضاء والبيانات إلى حالتها الافتراضية.', 'Restores all settings, family members, and stats to default.')}
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#B96B62]/40 text-[#B96B62] text-sm font-medium hover:bg-[#B96B62]/10 cursor-pointer shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t('إعادة ضبط العرض', 'Reset Demo')}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
