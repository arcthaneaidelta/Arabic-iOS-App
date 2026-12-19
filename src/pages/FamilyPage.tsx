import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  ShieldCheck,
  Clock,
  Timer,
  CheckCircle2,
  Sliders,
} from 'lucide-react';
import { useSakina } from '../context/SakinaContext';
import { Badge, Switch, Modal, formatMinutes } from '../components/ui/SakinaPrimitives';
import type { ProtectionLevel } from '../types/sakina';

export const FamilyPage: React.FC = () => {
  const { state, t, updateFamilyMember, addFamilyMember, showToast } = useSakina();
  const [selectedId, setSelectedId] = useState(state.familyMembers[1]?.id || state.familyMembers[0]?.id);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    relationAr: 'ابن / ابنة',
    relationEn: 'Child',
    email: '',
    level: 'strict' as ProtectionLevel,
  });
  const [formError, setFormError] = useState('');

  const selected = state.familyMembers.find((m) => m.id === selectedId) || state.familyMembers[0];

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setFormError(t('يرجى إدخال اسم فرد العائلة.', 'Please enter the family member’s name.'));
      return;
    }
    setFormError('');
    addFamilyMember({
      nameAr: form.name.trim(),
      nameEn: form.name.trim(),
      role: form.relationEn === 'Accountability Partner' ? 'partner' : 'child',
      relationAr: form.relationAr,
      relationEn: form.relationEn,
      protectionLevel: form.level,
      status: 'protected',
      screenTimeMinutes: 45,
      dailyLimitMinutes: 120,
      focusSessionsWeek: 2,
      shortVideoRestricted: true,
      blockedAttemptsWeek: 0,
      activeRestrictionsAr: ['حماية المواقع المفعلة', 'تقييد الفيديوهات القصيرة'],
      activeRestrictionsEn: ['Active Web Protection', 'Short-Video Restrictions'],
      recentActivityAr: 'تمت الإضافة إلى مساحة العائلة الآن',
      recentActivityEn: 'Added to the Family Space just now',
    });
    setAddModalOpen(false);
    setForm({ name: '', relationAr: 'ابن / ابنة', relationEn: 'Child', email: '', level: 'strict' });
    showToast(t('تمت إضافة فرد العائلة بنجاح (محاكاة).', 'Family member added to local demo space.'));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge tone="sage" className="mb-2">{t('مساحة العائلة', 'Family Space')}</Badge>
          <h2 className="text-2xl font-semibold text-app-primary">{t('إدارة حماية أفراد العائلة', 'Family Safety Management')}</h2>
          <p className="text-sm text-app-secondary mt-1">
            {t(
              'تابع حالة الحماية، واضبط مستويات التصفية وحدود الوقت لكل فرد بمرونة وهدوء.',
              'Inspect protection status and customize age-appropriate limits for every family member.'
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setAddModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] shrink-0 cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>{t('إضافة فرد جديد', 'Add Family Member')}</span>
        </button>
      </div>

      {/* Member Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {state.familyMembers.map((member) => {
          const active = selected?.id === member.id;
          return (
            <button
              key={member.id}
              type="button"
              onClick={() => setSelectedId(member.id)}
              className={`p-5 rounded-3xl border-2 text-start transition-all cursor-pointer space-y-3 ${
                active
                  ? 'sakina-option-selected'
                  : 'bg-app-surface border-app text-app-primary hover:border-[#0F3D2E]/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className="w-11 h-11 rounded-full text-white text-sm font-bold flex items-center justify-center border border-white/20"
                  style={{ backgroundColor: member.avatarTone }}
                >
                  {member.initials}
                </span>
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${active ? 'bg-[#DFBA72] text-[#0B1914]' : 'bg-app-subtle text-[#0F3D2E] dark:text-[#9CE0C4]'}`}>
                  {member.status === 'focus' ? t('في التركيز', 'Focusing') : t('محمي', 'Protected')}
                </span>
              </div>
              <div>
                <h3 className={`text-base font-bold ${active ? 'text-white' : 'text-app-primary'}`}>
                  {t(member.nameAr, member.nameEn)}
                </h3>
                <p className={`text-xs ${active ? 'text-white/75' : 'text-app-muted'}`}>
                  {t(member.relationAr, member.relationEn)}
                </p>
              </div>
              <p className={`text-[11px] font-medium ${active ? 'text-white/85' : 'text-app-secondary'}`}>
                {formatMinutes(member.screenTimeMinutes, state.language)} / {formatMinutes(member.dailyLimitMinutes, state.language)}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Member Details + Parent Controls */}
      {selected && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-app">
              <div className="flex items-center gap-3.5">
                <span
                  className="w-12 h-12 rounded-2xl text-[#FEFDF9] text-base font-semibold flex items-center justify-center"
                  style={{ backgroundColor: selected.avatarTone }}
                >
                  {selected.initials}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-app-primary">
                    {t(selected.nameAr, selected.nameEn)} — {t(selected.relationAr, selected.relationEn)}
                  </h3>
                  <p className="text-xs text-app-muted">{t(selected.recentActivityAr, selected.recentActivityEn)}</p>
                </div>
              </div>
              <Badge tone="forest">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>
                  {selected.protectionLevel === 'strict'
                    ? t('حماية صارمة', 'Strict')
                    : selected.protectionLevel === 'enhanced'
                    ? t('حماية مُعزّزة', 'Enhanced')
                    : t('حماية متوازنة', 'Balanced')}
                </span>
              </Badge>
            </div>

            {/* Member Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-app-main border border-app">
                <p className="text-[11px] text-app-muted inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {t('وقت الشاشة', 'Screen Time')}
                </p>
                <p className="text-base font-semibold text-app-primary mt-1">
                  {formatMinutes(selected.screenTimeMinutes, state.language)}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-app-main border border-app">
                <p className="text-[11px] text-app-muted inline-flex items-center gap-1">
                  <Timer className="w-3.5 h-3.5" />
                  {t('جلسات التركيز', 'Focus / Wk')}
                </p>
                <p className="text-base font-semibold text-[#244C3C] dark:text-[#A8B6A0] mt-1">
                  {selected.focusSessionsWeek}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-app-main border border-app">
                <p className="text-[11px] text-app-muted">{t('أحداث محجوبة', 'Blocked / Wk')}</p>
                <p className="text-base font-semibold text-app-primary mt-1">{selected.blockedAttemptsWeek}</p>
              </div>
            </div>

            {/* Parent Controls */}
            <div className="space-y-4">
              <h4 className="text-sm font-semibold text-app-primary inline-flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#244C3C]" />
                <span>{t('إعدادات الحماية والحدود', 'Protection & Limit Controls')}</span>
              </h4>

              <div className="space-y-2">
                <p className="text-xs text-app-muted">{t('مستوى الحماية', 'Protection Level')}</p>
                <div className="grid grid-cols-3 gap-2">
                  {(['balanced', 'enhanced', 'strict'] as ProtectionLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        updateFamilyMember(selected.id, { protectionLevel: lvl });
                        showToast(t('تم تحديث مستوى الحماية للفرد.', 'Member protection level updated.'));
                      }}
                      className={`py-2.5 rounded-xl text-xs font-bold border-2 transition-colors cursor-pointer ${
                        selected.protectionLevel === lvl
                          ? 'sakina-option-selected'
                          : 'bg-app-main border-app text-app-primary hover:border-[#0F3D2E]/40'
                      }`}
                    >
                      {lvl === 'strict' ? t('صارم', 'Strict') : lvl === 'enhanced' ? t('مُعزّز', 'Enhanced') : t('متوازن', 'Balanced')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-app-main border border-app">
                <span className="text-xs sm:text-sm font-medium text-app-primary">
                  {t('تقييد الفيديوهات القصيرة', 'Restrict Short-Form Videos')}
                </span>
                <Switch
                  checked={selected.shortVideoRestricted}
                  onChange={(v) => {
                    updateFamilyMember(selected.id, { shortVideoRestricted: v });
                    showToast(t('تم تحديث تقييد الفيديوهات القصيرة.', 'Short-video restriction updated.'));
                  }}
                />
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-app-main border border-app">
                <span className="text-xs sm:text-sm font-medium text-app-primary">
                  {t('تفعيل وضع التركيز الآن', 'Enable Focus Mode Now')}
                </span>
                <Switch
                  checked={selected.status === 'focus'}
                  onChange={(v) => {
                    updateFamilyMember(selected.id, { status: v ? 'focus' : 'protected' });
                    showToast(v ? t('تم تفعيل وضع التركيز.', 'Focus Mode enabled.') : t('تم إنهاء وضع التركيز.', 'Focus Mode turned off.'));
                  }}
                />
              </div>

              <div className="p-3.5 rounded-2xl bg-app-main border border-app space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-app-primary">{t('الحد اليومي للشاشة', 'Daily Screen Limit')}</span>
                  <span className="font-semibold text-[#244C3C] dark:text-[#A8B6A0]">
                    {formatMinutes(selected.dailyLimitMinutes, state.language)}
                  </span>
                </div>
                <input
                  type="range"
                  min={60}
                  max={240}
                  step={15}
                  value={selected.dailyLimitMinutes}
                  onChange={(e) => updateFamilyMember(selected.id, { dailyLimitMinutes: Number(e.target.value) })}
                  className="w-full accent-[#244C3C] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Family Activity Feed */}
          <div className="lg:col-span-5 rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-4">
            <h3 className="text-base font-semibold text-app-primary inline-flex items-center gap-2">
              <Users className="w-4 h-4 text-[#244C3C]" />
              <span>{t('القيود المفعلة ونشاط العائلة', 'Active Boundaries & Activity')}</span>
            </h3>

            <div className="space-y-2">
              {(state.language === 'ar' ? selected.activeRestrictionsAr : selected.activeRestrictionsEn).map((r, i) => (
                <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-[#E9EEE6]/60 dark:bg-[#25302A] text-xs font-medium text-app-primary">
                  <CheckCircle2 className="w-4 h-4 text-[#244C3C] dark:text-[#A8B6A0] shrink-0" />
                  <span>{r}</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-app space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-app-muted">
                {t('أحدث أنشطة العائلة', 'Recent Family Feed')}
              </h4>
              {state.events.slice(0, 4).map((ev) => (
                <div key={ev.id} className="p-3 rounded-xl bg-app-main border border-app space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-app-primary">{t(ev.titleAr, ev.titleEn)}</p>
                    <span className="text-[10px] text-app-muted">{t(ev.timestampAr, ev.timestampEn)}</span>
                  </div>
                  <p className="text-[11px] text-app-secondary">{t(ev.detailAr, ev.detailEn)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Add Family Member Modal */}
      <Modal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title={t('إضافة فرد إلى العائلة', 'Invite a Family Member')}
        subtitle={t('دعوة تجريبية محلية — لا يتم إرسال بريد خارجي.', 'Local demo invitation — no external email is sent.')}
      >
        <form onSubmit={handleAddMember} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-app-secondary mb-1.5">{t('الاسم', 'Name')}</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder={t('مثلًا: يوسف', 'e.g. Youssef')}
              className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-app-secondary mb-1.5">{t('صلة القرابة', 'Relationship')}</label>
            <select
              value={form.relationEn}
              onChange={(e) => {
                const map: Record<string, string> = {
                  Child: 'ابن / ابنة',
                  Parent: 'ولي أمر',
                  'Accountability Partner': 'شريك مساءلة',
                };
                setForm((f) => ({ ...f, relationEn: e.target.value, relationAr: map[e.target.value] || 'فرد عائلة' }));
              }}
              className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary"
            >
              <option value="Child">{t('ابن / ابنة', 'Child')}</option>
              <option value="Parent">{t('ولي أمر', 'Parent')}</option>
              <option value="Accountability Partner">{t('شريك مساءلة', 'Accountability Partner')}</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-app-secondary mb-1.5">{t('البريد الإلكتروني (اختياري)', 'Email (optional)')}</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              placeholder="member@sakina.demo"
              className="w-full px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-app-secondary mb-1.5">{t('مستوى الحماية', 'Protection Level')}</label>
            <div className="grid grid-cols-3 gap-2">
              {(['balanced', 'enhanced', 'strict'] as ProtectionLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, level: lvl }))}
                  className={`py-2 rounded-xl text-xs font-medium border cursor-pointer ${
                    form.level === lvl ? 'bg-[#244C3C] text-[#FEFDF9] border-[#244C3C]' : 'bg-app-main border-app text-app-secondary'
                  }`}
                >
                  {lvl === 'strict' ? t('صارم', 'Strict') : lvl === 'enhanced' ? t('مُعزّز', 'Enhanced') : t('متوازن', 'Balanced')}
                </button>
              ))}
            </div>
          </div>
          {formError && <p className="text-xs text-[#B96B62]">{formError}</p>}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setAddModalOpen(false)} className="px-4 py-2 rounded-xl border border-app text-sm cursor-pointer">
              {t('إلغاء', 'Cancel')}
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium cursor-pointer">
              {t('إضافة العضو', 'Add Member')}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
