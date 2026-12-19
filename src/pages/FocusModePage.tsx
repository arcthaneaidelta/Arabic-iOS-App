import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Pause, RotateCcw, Square, CheckCircle2, Sparkles, FastForward } from 'lucide-react';
import { useSakina } from '../context/SakinaContext';
import { Switch, Badge } from '../components/ui/SakinaPrimitives';

export const FocusModePage: React.FC = () => {
  const { state, t, updateFocusPrefs, recordFocusCompletion, showToast } = useSakina();
  const navigate = useNavigate();

  const [selectedMinutes, setSelectedMinutes] = useState(state.focus.defaultDuration || 25);
  const [customMinutes, setCustomMinutes] = useState('');
  const [remainingSeconds, setRemainingSeconds] = useState((state.focus.defaultDuration || 25) * 60);
  const [status, setStatus] = useState<'idle' | 'running' | 'paused' | 'completed'>('idle');

  const totalSeconds = selectedMinutes * 60;
  const progress = totalSeconds > 0 ? (totalSeconds - remainingSeconds) / totalSeconds : 0;

  // Clean timer lifecycle management
  useEffect(() => {
    if (status !== 'running') return;
    const interval = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setStatus('completed');
          recordFocusCompletion(selectedMinutes);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [status, selectedMinutes, recordFocusCompletion]);

  const handleSelectDuration = (mins: number) => {
    if (status === 'running') return;
    setSelectedMinutes(mins);
    setRemainingSeconds(mins * 60);
    setStatus('idle');
    updateFocusPrefs({ defaultDuration: mins });
  };

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(customMinutes, 10);
    if (!num || num < 5 || num > 180) {
      showToast(t('اختر مدة بين ٥ و١٨٠ دقيقة.', 'Choose a duration between 5 and 180 minutes.'), 'warning');
      return;
    }
    handleSelectDuration(num);
    setCustomMinutes('');
  };

  const handleSimulateComplete = () => {
    setRemainingSeconds(0);
    setStatus('completed');
    recordFocusCompletion(selectedMinutes);
    showToast(t('تم تسجيل إتمام جلسة التركيز بنجاح.', 'Focus session completion recorded.'));
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const radius = 104;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  if (status === 'completed') {
    return (
      <div className="max-w-xl mx-auto py-8">
        <div className="rounded-[32px] bg-app-surface border border-app shadow-sakina-lg p-8 sm:p-12 text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#244C3C] text-[#FEFDF9] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 text-[#B69B68]" />
          </div>
          <div className="space-y-2">
            <Badge tone="sage">{t('جلسة مكتملة', 'Session Complete')}</Badge>
            <h2 className="text-2xl sm:text-3xl font-semibold text-app-primary pt-1">
              {t('أحسنت. لقد منحت نفسك وقتًا أفضل.', 'Well done. You gave yourself calmer time.')}
            </h2>
            <p className="text-sm text-app-secondary">
              {t(
                `تمت إضافة ${selectedMinutes} دقيقة إلى رصيد تركيزك اليومي والأسبوعي.`,
                `Added ${selectedMinutes} mindful minutes to your daily and weekly focus log.`
              )}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-4 rounded-2xl bg-app-main border border-app">
              <p className="text-xs text-app-muted">{t('مدة الجلسة', 'Session Duration')}</p>
              <p className="text-xl font-semibold text-[#244C3C] dark:text-[#A8B6A0] mt-1">
                {selectedMinutes} {t('دقيقة', 'mins')}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-app-main border border-app">
              <p className="text-xs text-app-muted">{t('إجمالي الأسبوع', 'Weekly Total')}</p>
              <p className="text-xl font-semibold text-app-primary mt-1">
                {state.focus.weeklyFocusMinutes} {t('دقيقة', 'mins')}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-3">
            <button
              type="button"
              onClick={() => navigate('/app/dashboard')}
              className="px-6 py-3 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] cursor-pointer"
            >
              {t('العودة إلى الرئيسية', 'Return to Dashboard')}
            </button>
            <button
              type="button"
              onClick={() => {
                setRemainingSeconds(selectedMinutes * 60);
                setStatus('idle');
              }}
              className="px-6 py-3 rounded-xl border border-app text-sm font-medium text-app-primary hover:bg-app-main cursor-pointer"
            >
              {t('جلسة جديدة', 'Start Another')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Main Serene Timer Card */}
      <div className="rounded-[32px] bg-app-surface border border-app shadow-sakina-lg p-7 sm:p-10 text-center space-y-8">
        <div className="space-y-1.5">
          <Badge tone="sage">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {status === 'running'
                ? t('جلسة التركيز نشطة الآن', 'Focus Session Active')
                : status === 'paused'
                ? t('متوقفة مؤقتًا', 'Paused')
                : t('وضع التركيز الهادئ', 'Calm Focus Mode')}
            </span>
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#244C3C] dark:text-[#E9EEE6] pt-1">
            {t('خذ لحظة لنفسك.', 'Take a moment for yourself.')}
          </h2>
          <p className="text-xs sm:text-sm text-app-muted">
            {t(
              'أثناء الجلسة يتم تقليل المشتتات وتقييد الفيديوهات القصيرة تلقائيًا.',
              'Short-form feeds and distracting sites stay gently paused during your session.'
            )}
          </p>
        </div>

        {/* Circular SVG Progress Timer */}
        <div className="relative w-60 h-60 mx-auto flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 240 240">
            <circle
              cx="120"
              cy="120"
              r={radius}
              stroke="currentColor"
              className="text-[#E7E7DE] dark:text-[#2D3530]"
              strokeWidth="7"
              fill="none"
            />
            <circle
              cx="120"
              cy="120"
              r={radius}
              stroke="currentColor"
              className="text-[#244C3C] dark:text-[#5E9A80] transition-all duration-500"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl sm:text-5xl font-semibold text-[#244C3C] dark:text-[#E9EEE6] tabular-nums tracking-tight">
              {formatTimer(remainingSeconds)}
            </span>
            <span className="text-xs text-app-muted mt-1.5">
              {Math.round(progress * 100)}% {t('مكتمل', 'complete')}
            </span>
          </div>
        </div>

        {/* Preset Durations */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[15, 25, 45, 60].map((mins) => (
            <button
              key={mins}
              type="button"
              disabled={status === 'running'}
              onClick={() => handleSelectDuration(mins)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer disabled:opacity-45 ${
                selectedMinutes === mins
                  ? 'bg-[#244C3C] text-[#FEFDF9] border-[#244C3C]'
                  : 'bg-app-main text-app-secondary border-app hover:border-[#244C3C]/40'
              }`}
            >
              {mins} {t('دقيقة', 'min')}
            </button>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {status === 'idle' && (
            <button
              type="button"
              onClick={() => setStatus('running')}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] shadow-sakina cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>{t('ابدأ جلسة التركيز', 'Start Session')}</span>
            </button>
          )}
          {status === 'running' && (
            <button
              type="button"
              onClick={() => setStatus('paused')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] cursor-pointer"
            >
              <Pause className="w-4 h-4" />
              <span>{t('إيقاف مؤقت', 'Pause')}</span>
            </button>
          )}
          {status === 'paused' && (
            <button
              type="button"
              onClick={() => setStatus('running')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[#244C3C] text-[#FEFDF9] text-sm font-medium hover:bg-[#1D3E31] cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>{t('استئناف', 'Resume')}</span>
            </button>
          )}
          {(status === 'running' || status === 'paused') && (
            <>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setRemainingSeconds(selectedMinutes * 60);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-2xl border border-app text-sm font-medium text-app-secondary hover:text-app-primary cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{t('إعادة ضبط', 'Reset')}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setRemainingSeconds(selectedMinutes * 60);
                  showToast(t('تم إنهاء الجلسة مبكرًا.', 'Session ended early.'), 'info');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-2xl border border-[#B96B62]/30 text-sm font-medium text-[#B96B62] hover:bg-[#B96B62]/10 cursor-pointer"
              >
                <Square className="w-3.5 h-3.5" />
                <span>{t('إنهاء', 'End')}</span>
              </button>
            </>
          )}
        </div>

        {/* Demo Quick Completion Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleSimulateComplete}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#536B55] dark:text-[#A8B6A0] hover:underline cursor-pointer"
          >
            <FastForward className="w-3.5 h-3.5" />
            <span>{t('محاكاة إتمام الجلسة فورًا (للعرض التجريبي)', 'Simulate instant completion (demo)')}</span>
          </button>
        </div>
      </div>

      {/* Session Configuration & Custom Duration */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="md:col-span-7 rounded-3xl bg-app-surface border border-app p-6 shadow-sakina space-y-4">
          <h3 className="text-base font-semibold text-app-primary">{t('إعدادات جلسة التركيز', 'Session Safeguards')}</h3>
          {[
            {
              ar: 'تقييد الفيديوهات القصيرة تلقائيًا',
              en: 'Restrict short-form videos automatically',
              checked: state.focus.restrictShortVideos,
              onChange: (v: boolean) => updateFocusPrefs({ restrictShortVideos: v }),
            },
            {
              ar: 'تقييد المواقع المشتتة أثناء الجلسة',
              en: 'Restrict distracting websites during session',
              checked: state.focus.restrictWebsites,
              onChange: (v: boolean) => updateFocusPrefs({ restrictWebsites: v }),
            },
            {
              ar: 'كتم الإشعارات غير الضرورية (محاكاة)',
              en: 'Silence non-essential alerts (simulated)',
              checked: state.focus.silenceNotifications,
              onChange: (v: boolean) => updateFocusPrefs({ silenceNotifications: v }),
            },
            {
              ar: 'تذكير لطيف عند انتهاء الجلسة',
              en: 'Gentle focus completion reminders',
              checked: state.focus.remindersEnabled,
              onChange: (v: boolean) => updateFocusPrefs({ remindersEnabled: v }),
            },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between gap-4 py-1">
              <span className="text-sm text-app-primary">{t(item.ar, item.en)}</span>
              <Switch checked={item.checked} onChange={item.onChange} />
            </div>
          ))}
        </div>

        <div className="md:col-span-5 rounded-3xl bg-app-surface border border-app p-6 shadow-sakina flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-app-primary">{t('مدة مخصصة', 'Custom Duration')}</h3>
            <p className="text-xs text-app-muted">
              {t('اختر أي مدة تناسب مهمتك الحالية بين ٥ و١٨٠ دقيقة.', 'Set any duration between 5 and 180 minutes.')}
            </p>
            <form onSubmit={handleApplyCustom} className="flex gap-2">
              <input
                type="number"
                min={5}
                max={180}
                value={customMinutes}
                onChange={(e) => setCustomMinutes(e.target.value)}
                placeholder="35"
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-app-main border border-app text-sm text-app-primary"
              />
              <button
                type="submit"
                disabled={status === 'running'}
                className="px-4 py-2.5 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-xs font-medium disabled:opacity-45 cursor-pointer"
              >
                {t('تطبيق', 'Set')}
              </button>
            </form>
          </div>

          <div className="p-4 rounded-2xl bg-[#E9EEE6]/70 dark:bg-[#25302A] space-y-1">
            <p className="text-xs text-app-muted">{t('إنجازك اليوم', 'Today’s Progress')}</p>
            <p className="text-lg font-semibold text-[#244C3C] dark:text-[#E9EEE6]">
              {state.focus.completedSessionsToday} {t('جلسات', 'sessions')} • {state.focus.totalFocusMinutesToday}{' '}
              {t('دقيقة', 'mins')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
