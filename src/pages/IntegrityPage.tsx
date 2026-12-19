import React, { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Lock,
  Smartphone,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  KeyRound,
  Info,
} from 'lucide-react';
import { useSakina } from '../context/SakinaContext';
import { Badge, Switch, Modal } from '../components/ui/SakinaPrimitives';

export const IntegrityPage: React.FC = () => {
  const { state, t, updateIntegrity, showToast } = useSakina();
  const [checking, setChecking] = useState(false);
  const [checkProgress, setCheckProgress] = useState(0);
  const [reportReady, setReportReady] = useState(false);
  const [tamperModalOpen, setTamperModalOpen] = useState(false);
  const [adminPin, setAdminPin] = useState('');
  const [pinError, setPinError] = useState('');

  const safeguards = [
    {
      key: 'devicePermissions' as const,
      titleAr: 'أذونات حماية الجهاز',
      titleEn: 'Device Protection Permissions',
      descAr: 'التحقق من تفعيل أذونات النظام اللازمة لتشغيل مرشح الحماية باستمرار.',
      descEn: 'Verifies required OS-level permissions for continuous content filtering.',
    },
    {
      key: 'uninstallGuard' as const,
      titleAr: 'إعداد تقييد إلغاء التثبيت',
      titleEn: 'Uninstallation Restriction Config',
      descAr: 'طلب موافقة ولي الأمر أو المسؤول الموثوق قبل إزالة التطبيق على الأجهزة المُدارة.',
      descEn: 'Requires trusted administrator confirmation before removal on supported managed devices.',
    },
    {
      key: 'settingsLocked' as const,
      titleAr: 'قفل إعدادات الحماية',
      titleEn: 'Protection Settings Lock',
      descAr: 'حماية مستويات التصفية وقوائم الحجب برمز تحقق أو موافقة مزدوجة.',
      descEn: 'Protects filter tiers and blocklists with PIN or partner approval.',
    },
    {
      key: 'filterMonitoring' as const,
      titleAr: 'مراقبة سلامة المرشحات',
      titleEn: 'Filter Integrity Monitoring',
      descAr: 'فحص دوري للتأكد من عدم تعطيل خدمة التصفية في الخلفية.',
      descEn: 'Periodic checks ensuring filtering extensions remain active in the background.',
    },
    {
      key: 'tamperAlerts' as const,
      titleAr: 'رصد التعديلات غير المصرح بها',
      titleEn: 'Unauthorized Change Detection',
      descAr: 'تسجيل وإشعار المسؤول عند محاولة تغيير إعدادات الحماية أو التاريخ والوقت.',
      descEn: 'Detects and notifies trusted admins if protection rules or system settings are altered.',
    },
    {
      key: 'adminRecovery' as const,
      titleAr: 'الاستعادة والمسؤول الموثوق',
      titleEn: 'Recovery & Trusted Admin Controls',
      descAr: 'آلية استعادة آمنة عبر ولي الأمر أو شريك المساءلة عند نسيان الرمز.',
      descEn: 'Safe recovery flow through a parent or designated accountability partner.',
    },
  ];

  const activeSafeguards = safeguards.filter((s) => state.integrity[s.key]).length;

  const handleRunCheck = () => {
    if (checking) return;
    setChecking(true);
    setReportReady(false);
    setCheckProgress(15);

    window.setTimeout(() => setCheckProgress(55), 400);
    window.setTimeout(() => setCheckProgress(88), 850);
    window.setTimeout(() => {
      setCheckProgress(100);
      setChecking(false);
      setReportReady(true);
      updateIntegrity({ lastCheckAr: 'الآن', lastCheckEn: 'Just now' });
      showToast(t('اكتمل فحص سلامة الحماية بنجاح.', 'Protection integrity check completed.'));
    }, 1250);
  };

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPin === '1234') {
      setPinError('');
      setAdminPin('');
      setTamperModalOpen(false);
      showToast(t('تم التحقق من رمز المسؤول الموثوق (محاكاة).', 'Trusted administrator verified (demo).'));
    } else {
      setPinError(t('الرمز غير صحيح. للتجربة استخدم: 1234', 'Incorrect code. For demo testing, use: 1234'));
    }
  };

  return (
    <div className="space-y-6">
      {/* Engineering Transparency Note */}
      <div className="rounded-2xl bg-[#E9DFCE]/60 dark:bg-[#2E2B25] border border-[#B69B68]/30 p-4 flex items-start gap-3">
        <Info className="w-4 h-4 text-[#8A7042] dark:text-[#D5BC8B] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-app-secondary leading-relaxed">
          {t(
            'توضيح معماري مهم: يعرض هذا النموذج تجربة المستخدم والبنية الأمنية المستهدفة. منع التعطيل أو إلغاء التثبيت لا يمكن تنفيذه عبر تطبيق ويب عادي، بل يتطلب تنفيذًا أصليًا معتمدًا عبر Apple FamilyControls / ManagedSettings / DeviceActivity على iOS، وVPNService / Device Administration على Android.',
            'Architectural note: This web prototype demonstrates the UX and intended safeguard model. True tamper resistance cannot be enforced by a browser app—it requires native iOS (FamilyControls, ManagedSettings, DeviceActivity) and Android (VPNService, managed-device APIs) engineering.'
          )}
        </p>
      </div>

      {/* Integrity Status Hero */}
      <div className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="w-13 h-13 rounded-2xl bg-[#244C3C] text-[#FEFDF9] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 text-[#B69B68]" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-semibold text-app-primary">
                {t('سلامة الحماية ومقاومة التجاوز', 'Protection Integrity & Safeguards')}
              </h2>
              <Badge tone={activeSafeguards === 6 ? 'sage' : 'gold'}>
                {activeSafeguards}/6 {t('ضمانات نشطة', 'active')}
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-app-muted mt-1">
              {t(`آخر فحص سلامة: ${state.integrity.lastCheckAr}`, `Last integrity check: ${state.integrity.lastCheckEn}`)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleRunCheck}
            disabled={checking}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-xs sm:text-sm font-medium hover:bg-[#1D3E31] cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 ${checking ? 'animate-spin' : ''}`} />
            <span>{checking ? t('جارٍ الفحص...', 'Checking...') : t('محاكاة فحص الحماية', 'Simulate Protection Check')}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setPinError('');
              setAdminPin('');
              setTamperModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#B96B62]/40 text-[#B96B62] text-xs sm:text-sm font-medium hover:bg-[#B96B62]/10 cursor-pointer"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>{t('محاكاة تعديل غير مصرح', 'Simulate Unauthorized Change')}</span>
          </button>
        </div>
      </div>

      {/* Animated Check Progress / Result Banner */}
      {(checking || reportReady) && (
        <div className="rounded-3xl bg-[#E9EEE6]/75 dark:bg-[#25302A] border border-[#244C3C]/25 p-5 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-[#244C3C] dark:text-[#E9EEE6]">
              {checking
                ? t('جارٍ فحص سلامة الإعدادات والمرشحات...', 'Inspecting filter integrity and permissions...')
                : t('تقرير فحص السلامة (محاكاة)', 'Simulated Integrity Report')}
            </span>
            <span className="text-xs font-semibold text-[#244C3C] dark:text-[#A8B6A0]">{checkProgress}%</span>
          </div>
          <div className="h-2 w-full bg-white/70 dark:bg-[#1D2320] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#244C3C] dark:bg-[#5E9A80] transition-all duration-300 rounded-full"
              style={{ width: `${checkProgress}%` }}
            />
          </div>
          {reportReady && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-xs">
              <div className="p-3 rounded-xl bg-app-surface border border-app flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#244C3C] shrink-0" />
                <span>{t('حالة المرشح: نشط ومستقر', 'Filter status: Active & steady')}</span>
              </div>
              <div className="p-3 rounded-xl bg-app-surface border border-app flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#244C3C] shrink-0" />
                <span>{t('قفل الإعدادات: مفعّل', 'Settings lock: Verified')}</span>
              </div>
              <div className="p-3 rounded-xl bg-app-surface border border-app flex items-center gap-2">
                {activeSafeguards < 6 ? (
                  <>
                    <AlertTriangle className="w-4 h-4 text-[#B69B68] shrink-0" />
                    <span>{t(`${6 - activeSafeguards} ضمانات معطّلة`, `${6 - activeSafeguards} safeguard(s) off`)}</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#244C3C] shrink-0" />
                    <span>{t('لا توجد محاولات تجاوز', 'No bypass attempts detected')}</span>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 6 Safeguards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {safeguards.map((item) => {
          const enabled = state.integrity[item.key];
          return (
            <div
              key={item.key}
              className="rounded-2xl bg-app-surface border border-app p-5 shadow-sakina flex items-start justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Lock className={`w-4 h-4 ${enabled ? 'text-[#244C3C] dark:text-[#A8B6A0]' : 'text-app-muted'}`} />
                  <h3 className="text-sm font-semibold text-app-primary">{t(item.titleAr, item.titleEn)}</h3>
                </div>
                <p className="text-xs text-app-secondary leading-relaxed">{t(item.descAr, item.descEn)}</p>
              </div>
              <Switch
                checked={enabled}
                onChange={(val) => {
                  updateIntegrity({ [item.key]: val });
                  showToast(t(`تم تحديث "${item.titleAr}".`, `Updated "${item.titleEn}".`));
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Native iOS vs Android Platform Comparison Card */}
      <div className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-4">
        <div className="flex items-center gap-2.5">
          <Smartphone className="w-5 h-5 text-[#244C3C] dark:text-[#A8B6A0]" />
          <h3 className="text-base font-semibold text-app-primary">
            {t('خطة التنفيذ الأصلي على iOS وAndroid', 'Native iOS & Android Implementation Architecture')}
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-app-secondary">
          <div className="p-4 rounded-2xl bg-app-main border border-app space-y-2">
            <p className="font-semibold text-app-primary">iOS (Swift / SwiftUI)</p>
            <ul className="space-y-1.5 list-disc list-inside">
              <li>FamilyControls & ManagedSettings</li>
              <li>DeviceActivity {t('لمتابعة الاستخدام وجدولة التركيز', 'for usage schedules & focus')}</li>
              <li>{t('مراجعة متطلبات موافقة Apple Entitlements مبكرًا', 'Early Apple Screen Time entitlement review')}</li>
            </ul>
          </div>
          <div className="p-4 rounded-2xl bg-app-main border border-app space-y-2">
            <p className="font-semibold text-app-primary">Android (Kotlin)</p>
            <ul className="space-y-1.5 list-disc list-inside">
              <li>VPNService {t('لتصفية النطاقات والمحتوى عند الحاجة', 'for local DNS / domain filtering')}</li>
              <li>UsageStats {t('لإحصاءات الشاشة والمحتوى القصير', 'for screen time & short-video insights')}</li>
              <li>{t('قدرات إدارة الجهاز المتوافقة مع سياسات Google Play', 'Compliant device-admin & permission flows')}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Unauthorized Change Scenario Modal */}
      <Modal
        open={tamperModalOpen}
        onClose={() => setTamperModalOpen(false)}
        title={t('تم رصد محاولة تعديل غير مصرح بها', 'Unauthorized Configuration Attempt Detected')}
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[#B96B62]/10 border border-[#B96B62]/25 flex items-start gap-3">
            <KeyRound className="w-5 h-5 text-[#B96B62] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-app-primary leading-relaxed">
              {t(
                'إعدادات الحماية مقفلة حاليًا. لتعطيل التصفية أو تغيير مستوى الحماية، يلزم إدخال رمز المسؤول الموثوق أو إرسال إشعار إلى شريك المساءلة.',
                'Protection settings are currently locked. Disabling filters requires the trusted administrator PIN or partner confirmation.'
              )}
            </p>
          </div>
          <form onSubmit={handleVerifyPin} className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-app-secondary mb-1.5">
                {t('رمز المسؤول التجريبي (جرّب: 1234)', 'Demo Admin PIN (try: 1234)')}
              </label>
              <input
                type="password"
                dir="ltr"
                value={adminPin}
                onChange={(e) => setAdminPin(e.target.value)}
                placeholder="••••"
                className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary tracking-widest"
              />
            </div>
            {pinError && <p className="text-xs text-[#B96B62]">{pinError}</p>}
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setTamperModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-app text-xs sm:text-sm cursor-pointer"
              >
                {t('إلغاء والبقاء محميًا', 'Cancel & Stay Protected')}
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-xs sm:text-sm font-medium cursor-pointer"
              >
                {t('تحقق من الرمز', 'Verify PIN')}
              </button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
};
