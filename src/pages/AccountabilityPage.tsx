import React, { useState } from 'react';
import {
  HeartHandshake,
  CheckCircle2,
  Plus,
  Shield,
  Send,
  UserPlus,
  EyeOff,
} from 'lucide-react';
import { useSakina } from '../context/SakinaContext';
import { Badge, Switch, Modal } from '../components/ui/SakinaPrimitives';

export const AccountabilityPage: React.FC = () => {
  const {
    state,
    t,
    toggleGoalCompletion,
    addGoal,
    addCheckIn,
    updateAccountabilitySharing,
    invitePartner,
    showToast,
  } = useSakina();

  const [newGoal, setNewGoal] = useState('');
  const [checkInNote, setCheckInNote] = useState('');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [partnerForm, setPartnerForm] = useState({ name: '', email: '' });
  const [partnerError, setPartnerError] = useState('');

  const acc = state.accountability;

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    addGoal(newGoal.trim(), newGoal.trim());
    setNewGoal('');
    showToast(t('تمت إضافة الهدف المشترك بنجاح.', 'Shared goal added.'));
  };

  const handleCheckIn = (mood: 'good' | 'support' | 'review') => {
    addCheckIn(mood, checkInNote.trim());
    setCheckInNote('');
    showToast(t('تم تسجيل يومك الرقمي ومشاركته بهدوء مع شريكك.', 'Your check-in has been recorded.'));
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerForm.name.trim() || !partnerForm.email.includes('@')) {
      setPartnerError(t('يرجى إدخال اسم الشريك وبريد إلكتروني صحيح.', 'Enter a partner name and valid email.'));
      return;
    }
    setPartnerError('');
    invitePartner(partnerForm.name.trim(), partnerForm.email.trim());
    setInviteOpen(false);
    setPartnerForm({ name: '', email: '' });
    showToast(t('تم تحديث شريك المساءلة بنجاح (محاكاة).', 'Accountability partner updated (demo).'));
  };

  return (
    <div className="space-y-6">
      {/* Connected Partner Overview */}
      <div className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="w-13 h-13 rounded-2xl bg-[#E9EEE6] dark:bg-[#25302A] text-[#244C3C] dark:text-[#A8B6A0] flex items-center justify-center shrink-0">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-semibold text-app-primary">
                {t(`شريك المساءلة: ${acc.partnerNameAr}`, `Partner: ${acc.partnerNameEn}`)}
              </h2>
              <Badge tone="sage">{t('متصل بأمان', 'Connected')}</Badge>
            </div>
            <p className="text-xs sm:text-sm text-app-muted mt-1">
              {acc.partnerEmail} • {t(`آخر تسجيل وصول: ${acc.lastCheckInAr}`, `Last check-in: ${acc.lastCheckInEn}`)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-app-main border border-app text-center">
            <p className="text-[10px] text-app-muted">{t('التزام الأسبوع', 'Weekly Rhythm')}</p>
            <p className="text-lg font-semibold text-[#244C3C] dark:text-[#A8B6A0]">{acc.weeklyScore}%</p>
          </div>
          <button
            type="button"
            onClick={() => setInviteOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-xs sm:text-sm font-medium hover:bg-[#1D3E31] cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>{t('دعوة / تغيير شريك', 'Invite Partner')}</span>
          </button>
        </div>
      </div>

      {/* Check-in + Privacy Permissions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Daily Check-in */}
        <div className="lg:col-span-7 rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-5">
          <div>
            <Badge tone="sand" className="mb-2">{t('تسجيل الوصول اليومي', 'Daily Check-in')}</Badge>
            <h3 className="text-lg font-semibold text-app-primary">
              {t('كيف كان يومك الرقمي اليوم؟', 'How was your digital day today?')}
            </h3>
            <p className="text-xs text-app-muted mt-0.5">
              {t('دعم بلا أحكام — شارك شعورك بخطوة بسيطة.', 'Judgment-free reflection — share how today felt.')}
            </p>
          </div>

          <input
            type="text"
            value={checkInNote}
            onChange={(e) => setCheckInNote(e.target.value)}
            placeholder={t('أضف ملاحظة قصيرة اختيارية...', 'Add an optional short reflection...')}
            className="w-full px-4 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              { id: 'good' as const, ar: 'كان يومًا جيدًا', en: 'It was a good day' },
              { id: 'support' as const, ar: 'أحتاج إلى بعض الدعم', en: 'I need some support' },
              { id: 'review' as const, ar: 'أريد مراجعة أهدافي', en: 'Review my goals' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleCheckIn(opt.id)}
                className="p-3.5 rounded-2xl bg-app-main border border-app hover:border-[#244C3C] hover:bg-[#E9EEE6]/50 dark:hover:bg-[#25302A] text-xs sm:text-sm font-medium text-app-primary transition-all cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5 text-[#244C3C] dark:text-[#A8B6A0]" />
                <span>{t(opt.ar, opt.en)}</span>
              </button>
            ))}
          </div>

          {/* Check-in History */}
          <div className="pt-3 border-t border-app space-y-2.5">
            <h4 className="text-xs font-semibold text-app-muted">{t('سجل تسجيلات الوصول', 'Recent Check-ins')}</h4>
            {acc.checkIns.slice(0, 4).map((ci) => (
              <div key={ci.id} className="p-3.5 rounded-2xl bg-app-main border border-app flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-app-primary">{t(ci.labelAr, ci.labelEn)}</p>
                  {ci.noteAr && <p className="text-xs text-app-secondary mt-0.5">{t(ci.noteAr, ci.noteEn || ci.noteAr)}</p>}
                </div>
                <span className="text-[11px] text-app-muted whitespace-nowrap">
                  {t(ci.timestampAr, ci.timestampEn)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy-Conscious Reporting Permissions */}
        <div className="lg:col-span-5 rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-4">
          <div className="flex items-center gap-2.5">
            <Shield className="w-5 h-5 text-[#244C3C] dark:text-[#A8B6A0]" />
            <h3 className="text-base font-semibold text-app-primary">
              {t('أذونات المشاركة والخصوصية', 'Privacy-First Sharing')}
            </h3>
          </div>
          <p className="text-xs text-app-secondary leading-relaxed">
            {t(
              'أنت تتحكم بدقة فيما يراه شريك المساءلة. لا تشارك سكينة سجل تصفحك التفصيلي أبدًا بشكل تلقائي.',
              'You decide exactly what your partner sees. Detailed browsing history is never exposed automatically.'
            )}
          </p>

          <div className="space-y-3 pt-1">
            {[
              {
                ar: 'مشاركة ملخص التقدم العام',
                en: 'Share overall progress summary',
                checked: acc.sharing.overallProgress,
                onChange: (v: boolean) => updateAccountabilitySharing({ overallProgress: v }),
              },
              {
                ar: 'مشاركة إتمام جلسات التركيز',
                en: 'Share Focus Mode completions',
                checked: acc.sharing.focusSessions,
                onChange: (v: boolean) => updateAccountabilitySharing({ focusSessions: v }),
              },
              {
                ar: 'مشاركة الإنجازات المختارة',
                en: 'Share selected milestones',
                checked: acc.sharing.selectedAchievements,
                onChange: (v: boolean) => updateAccountabilitySharing({ selectedAchievements: v }),
              },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-app-main border border-app">
                <span className="text-xs sm:text-sm font-medium text-app-primary">{t(item.ar, item.en)}</span>
                <Switch checked={item.checked} onChange={item.onChange} />
              </div>
            ))}

            <div className="p-3.5 rounded-2xl bg-[#E9EEE6]/60 dark:bg-[#25302A] border border-[#244C3C]/20 flex items-start gap-2.5">
              <EyeOff className="w-4 h-4 text-[#244C3C] dark:text-[#A8B6A0] shrink-0 mt-0.5" />
              <p className="text-xs text-app-secondary leading-relaxed">
                {t(
                  'عدم مشاركة تفاصيل التصفح: محمي افتراضيًا لضمان الكرامة والخصوصية.',
                  'Detailed browsing excluded: protected by default for dignity and trust.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Shared Goals */}
      <div className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-app-primary">{t('الأهداف المشتركة', 'Shared Goals')}</h3>
            <p className="text-xs text-app-muted">{t('اضغط على أي هدف لتحديث حالة إنجازه.', 'Click any goal to toggle completion.')}</p>
          </div>
          <form onSubmit={handleAddGoal} className="flex gap-2 w-full sm:w-auto">
            <input
              type="text"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              placeholder={t('أضف هدفًا رقميًا جديدًا...', 'Add a new digital goal...')}
              className="flex-1 sm:w-64 px-3.5 py-2 rounded-xl bg-app-main border border-app text-xs sm:text-sm text-app-primary"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-xs font-medium cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t('إضافة', 'Add')}</span>
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {acc.goals.map((goal) => (
            <button
              key={goal.id}
              type="button"
              onClick={() => {
                toggleGoalCompletion(goal.id);
                showToast(t('تم تحديث حالة الهدف.', 'Goal status updated.'));
              }}
              className={`p-4 rounded-2xl border text-start transition-all cursor-pointer space-y-2.5 ${
                goal.completed
                  ? 'bg-[#E9EEE6]/65 dark:bg-[#25302A] border-[#244C3C]/40'
                  : 'bg-app-main border-app hover:border-[#244C3C]/35'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className={`text-sm font-medium ${goal.completed ? 'line-through text-app-muted' : 'text-app-primary'}`}>
                  {t(goal.titleAr, goal.titleEn)}
                </span>
                <CheckCircle2
                  className={`w-5 h-5 shrink-0 ${
                    goal.completed ? 'text-[#244C3C] dark:text-[#A8B6A0]' : 'text-app-muted/40'
                  }`}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-app-muted">
                <span>{t(`سلسلة ${goal.streakDays} أيام`, `${goal.streakDays}-day streak`)}</span>
                <span>{goal.progress}%</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Invite Partner Modal */}
      <Modal
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title={t('دعوة شريك المساءلة', 'Invite an Accountability Partner')}
        subtitle={t('اختر شخصًا تثق به لدعمك بهدوء وخصوصية.', 'Choose someone you trust to encourage your goals privately.')}
      >
        <form onSubmit={handleInviteSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-app-secondary mb-1.5">{t('اسم الشريك', 'Partner Name')}</label>
            <input
              type="text"
              value={partnerForm.name}
              onChange={(e) => setPartnerForm((f) => ({ ...f, name: e.target.value }))}
              placeholder={t('مثلًا: خالد', 'e.g. Khalid')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-app-secondary mb-1.5">{t('البريد الإلكتروني', 'Email')}</label>
            <input
              type="email"
              value={partnerForm.email}
              onChange={(e) => setPartnerForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="partner@sakina.demo"
              className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary"
            />
          </div>
          {partnerError && <p className="text-xs text-[#B96B62]">{partnerError}</p>}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setInviteOpen(false)} className="px-4 py-2 rounded-xl border border-app text-sm cursor-pointer">
              {t('إلغاء', 'Cancel')}
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium cursor-pointer">
              {t('إرسال الدعوة', 'Send Invitation')}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
