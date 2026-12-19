import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  ShieldAlert,
  Search,
  Plus,
  Trash2,
  Info,
  Zap,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { useSakina } from '../context/SakinaContext';
import { Badge, Switch, Modal } from '../components/ui/SakinaPrimitives';
import type { ProtectionEvent, ProtectionLevel } from '../types/sakina';

export const ProtectionPage: React.FC = () => {
  const {
    state,
    t,
    setProtectionActive,
    setProtectionLevel,
    toggleCategory,
    addCustomRule,
    removeCustomRule,
    simulateBlockedAttempt,
    showToast,
  } = useSakina();
  const navigate = useNavigate();

  const [newDomain, setNewDomain] = useState('');
  const [newRuleType, setNewRuleType] = useState<'blocked' | 'allowed'>('blocked');
  const [ruleSearch, setRuleSearch] = useState('');
  const [simResult, setSimResult] = useState<ProtectionEvent | null>(null);

  const enabledCount = state.categories.filter((c) => c.enabled).length;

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
      descAr: 'حجب المواقع الإباحية والخطرة والمقامرة مع مرونة يومية.',
      descEn: 'Filters adult, explicit, phishing, and gambling domains with everyday flexibility.',
      strength: 65,
    },
    {
      id: 'enhanced',
      titleAr: 'مُعزّز',
      titleEn: 'Enhanced',
      descAr: 'حماية شاملة تشمل المجتمعات الضارة والعنف مع تقليل التشتت.',
      descEn: 'Broader shield including harmful communities and graphic media.',
      strength: 85,
    },
    {
      id: 'strict',
      titleAr: 'صارم',
      titleEn: 'Strict',
      descAr: 'تفعيل جميع الفئات الوقائية مع أعلى مستوى تصفية متاح.',
      descEn: 'Enables every protective category with the strictest filtering profile.',
      strength: 100,
    },
  ];

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newDomain.trim();
    if (!cleaned || !cleaned.includes('.')) {
      showToast(t('أدخل نطاقًا تجريبيًا صحيحًا مثل example.test', 'Enter a valid demo domain like example.test'), 'warning');
      return;
    }
    addCustomRule(cleaned, newRuleType);
    setNewDomain('');
    showToast(
      newRuleType === 'blocked'
        ? t(`تمت إضافة ${cleaned} إلى قائمة الحجب التجريبية.`, `Added ${cleaned} to the demo blocked list.`)
        : t(`تمت إضافة ${cleaned} إلى قائمة السماح التجريبية.`, `Added ${cleaned} to the demo allowed list.`)
    );
  };

  const handleSimulate = () => {
    const ev = simulateBlockedAttempt();
    setSimResult(ev);
    showToast(t('تمت محاكاة محاولة الوصول وحجبها بنجاح.', 'Simulated access attempt blocked successfully.'));
  };

  const filteredRules = state.customRules.filter((r) =>
    r.domain.toLowerCase().includes(ruleSearch.trim().toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Native Platform Transparency Banner */}
      <div className="rounded-2xl bg-[#E9EEE6]/70 dark:bg-[#25302A]/80 border border-[#244C3C]/20 p-4 flex items-start gap-3">
        <Info className="w-4 h-4 text-[#244C3C] dark:text-[#A8B6A0] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-app-secondary leading-relaxed">
          {t(
            'ملاحظة تقنية: هذا النموذج يحاكي تجربة إعدادات الحماية داخل المتصفح. التصفية الفعلية على مستوى النظام تتطلب تطبيقًا أصليًا باستخدام Apple FamilyControls على iOS وVPNService على Android.',
            'Prototype note: These switches simulate Sakina’s UX locally. Real system-wide filtering requires native iOS (FamilyControls) and Android (VPNService) implementation.'
          )}
        </p>
      </div>

      {/* Overview Header Card */}
      <div className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#244C3C] text-[#FEFDF9] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-semibold text-app-primary">{t('حماية المواقع والمحتوى', 'Website & Content Protection')}</h2>
              <Badge tone={state.protectionActive ? 'sage' : 'danger'}>
                {state.protectionActive ? t('نشطة', 'Active') : t('متوقفة', 'Paused')}
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-app-muted mt-1">
              {t(
                `${enabledCount} من ${state.categories.length} فئات مفعّلة • ${state.blockedAttemptsToday} محاولات محجوبة اليوم`,
                `${enabledCount} of ${state.categories.length} categories enabled • ${state.blockedAttemptsToday} blocked today`
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-app-main border border-app">
            <span className="text-xs font-medium text-app-secondary">{t('حالة الحماية', 'Master Shield')}</span>
            <Switch
              checked={state.protectionActive}
              onChange={(val) => {
                setProtectionActive(val);
                showToast(
                  val ? t('تم تفعيل درع الحماية.', 'Protection shield enabled.') : t('تم إيقاف الحماية مؤقتًا.', 'Protection paused.'),
                  val ? 'success' : 'warning'
                );
              }}
            />
          </div>
          <button
            type="button"
            onClick={handleSimulate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] transition-colors cursor-pointer"
          >
            <Zap className="w-4 h-4 text-[#B69B68]" />
            <span>{t('محاكاة محاولة وصول', 'Simulate Access Attempt')}</span>
          </button>
        </div>
      </div>

      {/* Protection Levels */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-app-primary">{t('مستويات الحماية', 'Protection Levels')}</h3>
          <button
            type="button"
            onClick={() => navigate('/app/integrity')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#244C3C] dark:text-[#A8B6A0] hover:underline cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{t('إعدادات قفل الحماية ومنع التجاوز', 'Tamper & Lock Safeguards')}</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {levels.map((lvl) => {
            const active = state.protectionLevel === lvl.id;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => {
                  setProtectionLevel(lvl.id);
                  showToast(t(`تم تفعيل مستوى الحماية "${lvl.titleAr}".`, `Switched to ${lvl.titleEn} protection.`));
                }}
                className={`p-5 rounded-2xl border-2 text-start transition-all cursor-pointer space-y-3 ${
                  active
                    ? 'sakina-option-selected'
                    : 'bg-app-surface border-app text-app-primary hover:border-[#0F3D2E]/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-base font-bold ${active ? 'text-white' : 'text-app-primary'}`}>
                    {t(lvl.titleAr, lvl.titleEn)}
                  </span>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${active ? 'bg-[#DFBA72] text-[#0B1914]' : 'bg-app-main text-app-primary'}`}>
                    {lvl.strength}%
                  </span>
                </div>
                <p className={`text-xs leading-relaxed ${active ? 'text-white/85' : 'text-app-secondary'}`}>
                  {t(lvl.descAr, lvl.descEn)}
                </p>
                <div className={`h-1.5 w-full rounded-full overflow-hidden ${active ? 'bg-white/20' : 'bg-[#DFE5E2] dark:bg-[#22342D]'}`}>
                  <div className={`h-full rounded-full ${active ? 'bg-[#DFBA72]' : 'bg-[#0F3D2E] dark:bg-[#49A582]'}`} style={{ width: `${lvl.strength}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Categories & Custom Rules Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Content Categories */}
        <div className="lg:col-span-7 rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-4">
          <div>
            <h3 className="text-base font-semibold text-app-primary">{t('فئات المحتوى المحمي', 'Content Categories')}</h3>
            <p className="text-xs text-app-muted mt-0.5">
              {t('تحكم في كل فئة بشكل مستقل حسب احتياجك.', 'Toggle individual categories as needed.')}
            </p>
          </div>
          <div className="divide-y divide-app">
            {state.categories.map((cat) => (
              <div key={cat.id} className="py-3.5 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-app-primary">{t(cat.nameAr, cat.nameEn)}</p>
                    <span className="text-[11px] text-app-muted">
                      ({cat.blockedCount} {t('حدث', 'events')})
                    </span>
                  </div>
                  <p className="text-xs text-app-muted">{t(cat.descAr, cat.descEn)}</p>
                </div>
                <Switch
                  checked={cat.enabled}
                  onChange={() => {
                    toggleCategory(cat.id);
                    showToast(
                      t(
                        `تم تحديث فئة "${cat.nameAr}".`,
                        `Updated "${cat.nameEn}" filter.`
                      )
                    );
                  }}
                  ariaLabel={t(cat.nameAr, cat.nameEn)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Custom Website Rules */}
        <div className="lg:col-span-5 rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-4">
          <div>
            <h3 className="text-base font-semibold text-app-primary">{t('قواعد المواقع المخصصة', 'Custom Website Rules')}</h3>
            <p className="text-xs text-app-muted mt-0.5">
              {t('أضف نطاقات تجريبية لقائمة الحجب أو السماح.', 'Add demo domains to your blocked or allowed list.')}
            </p>
          </div>

          <form onSubmit={handleAddRule} className="space-y-2.5">
            <input
              type="text"
              dir="ltr"
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              placeholder="example-site.test"
              className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary"
            />
            <div className="flex gap-2">
              <select
                value={newRuleType}
                onChange={(e) => setNewRuleType(e.target.value as 'blocked' | 'allowed')}
                className="flex-1 px-3 py-2.5 rounded-xl bg-app-main border border-app text-xs font-medium text-app-primary"
              >
                <option value="blocked">{t('إضافة إلى الحجب', 'Block domain')}</option>
                <option value="allowed">{t('إضافة إلى السماح', 'Allow domain')}</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-xs font-medium hover:bg-[#1D3E31] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{t('إضافة', 'Add')}</span>
              </button>
            </div>
          </form>

          {/* Search Rules */}
          <div className="relative">
            <Search className="w-4 h-4 text-app-muted absolute top-1/2 -translate-y-1/2 start-3.5" />
            <input
              type="text"
              value={ruleSearch}
              onChange={(e) => setRuleSearch(e.target.value)}
              placeholder={t('ابحث في النطاقات...', 'Search domains...')}
              className="w-full ps-10 pe-3.5 py-2 rounded-xl bg-app-main border border-app text-xs text-app-primary"
            />
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto">
            {filteredRules.map((rule) => (
              <div
                key={rule.id}
                className="p-3 rounded-xl bg-app-main border border-app flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-app-primary truncate" dir="ltr">
                    {rule.domain}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge tone={rule.type === 'blocked' ? 'danger' : 'sage'}>
                      {rule.type === 'blocked' ? t('محجوب', 'Blocked') : t('مسموح', 'Allowed')}
                    </Badge>
                    <span className="text-[10px] text-app-muted">{rule.addedAt}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    removeCustomRule(rule.id);
                    showToast(t('تمت إزالة القاعدة.', 'Rule removed.'), 'info');
                  }}
                  className="p-2 rounded-lg text-app-muted hover:text-[#B96B62] hover:bg-app-surface transition-colors cursor-pointer"
                  aria-label="Remove rule"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            {filteredRules.length === 0 && (
              <p className="text-xs text-app-muted text-center py-6">
                {t('لا توجد نتائج مطابقة للبحث.', 'No matching rules found.')}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Simulation Result Modal */}
      <Modal
        open={Boolean(simResult)}
        onClose={() => setSimResult(null)}
        title={t('تمت محاكاة الحماية بنجاح', 'Protection Event Simulated')}
      >
        {simResult && (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#B96B62]/10 border border-[#B96B62]/25 flex items-center gap-3">
              <ShieldAlert className="w-6 h-6 text-[#B96B62] shrink-0" />
              <div>
                <p className="text-sm font-semibold text-app-primary">{t('تم إيقاف الوصول تلقائيًا', 'Access Blocked Automatically')}</p>
                <p className="text-xs text-app-secondary mt-0.5" dir="ltr">
                  {simResult.domain}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-app-main border border-app">
                <p className="text-app-muted">{t('الفئة', 'Category')}</p>
                <p className="font-semibold text-app-primary mt-0.5">
                  {t(simResult.categoryAr || '', simResult.categoryEn || '')}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-app-main border border-app">
                <p className="text-app-muted">{t('مستوى الحماية', 'Protection Level')}</p>
                <p className="font-semibold text-[#244C3C] dark:text-[#A8B6A0] mt-0.5">
                  {state.protectionLevel === 'strict'
                    ? t('صارم', 'Strict')
                    : state.protectionLevel === 'enhanced'
                    ? t('مُعزّز', 'Enhanced')
                    : t('متوازن', 'Balanced')}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-app-main border border-app">
                <p className="text-app-muted">{t('الوقت', 'Time')}</p>
                <p className="font-semibold text-app-primary mt-0.5">{t(simResult.timestampAr, simResult.timestampEn)}</p>
              </div>
              <div className="p-3 rounded-xl bg-app-main border border-app">
                <p className="text-app-muted">{t('النتيجة', 'Outcome')}</p>
                <p className="font-semibold text-[#244C3C] dark:text-[#A8B6A0] mt-0.5 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {t('محمي ومحجوب', 'Blocked')}
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSimResult(null)}
                className="px-5 py-2.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium cursor-pointer"
              >
                {t('حسنًا', 'Done')}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
