import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Send,
  RotateCcw,
  Wind,
  Timer,
  HeartHandshake,
  X,
  Info,
} from 'lucide-react';
import { useSakina } from '../context/SakinaContext';
import { generateCompanionReply } from '../data/mockData';
import type { ChatMessage } from '../types/sakina';
import { Badge } from '../components/ui/SakinaPrimitives';

export const CompanionPage: React.FC = () => {
  const { state, t, showToast } = useSakina();
  const navigate = useNavigate();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [emergencyPause, setEmergencyPause] = useState(false);
  const [breathSeconds, setBreathSeconds] = useState(60);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  // 60-second grounding exercise timer with clean teardown
  useEffect(() => {
    if (!emergencyPause) return;
    setBreathSeconds(60);
    const interval = window.setInterval(() => {
      setBreathSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [emergencyPause]);

  const starters = [
    { ar: 'أشعر برغبة في مشاهدة محتوى لا أريده.', en: 'I feel an urge to watch content I want to avoid.' },
    { ar: 'أواجه صعوبة في التحكم بوقتي.', en: 'I am struggling to manage my screen time.' },
    { ar: 'أريد تغيير بعض عاداتي الرقمية.', en: 'I want to change some of my digital habits.' },
    { ar: 'أحتاج إلى بعض التشجيع.', en: 'I could use a little encouragement today.' },
    { ar: 'ساعدني على بدء جلسة تركيز.', en: 'Help me start a calm Focus session.' },
  ];

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    const now = new Date().toLocaleTimeString(state.language === 'ar' ? 'ar-SA' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: now,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    const turnIndex = messages.length;
    window.setTimeout(() => {
      const reply = generateCompanionReply(trimmed, state.language, turnIndex);
      const botTime = new Date().toLocaleTimeString(state.language === 'ar' ? 'ar-SA' : 'en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });
      setMessages((prev) => [
        ...prev,
        { id: `m-${Date.now() + 1}`, sender: 'sakina', text: reply, time: botTime },
      ]);
      setTyping(false);
    }, 700);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const breathPhase = () => {
    const cycle = (60 - breathSeconds) % 10;
    if (cycle < 4) return t('شهيق هادئ...', 'Breathe in slowly...');
    if (cycle < 6) return t('ثبات لطيف...', 'Hold gently...');
    return t('زفير مريح...', 'Exhale calmly...');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header Banner */}
      <div className="rounded-3xl bg-app-surface border border-app p-6 shadow-sakina flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <Badge tone="sand">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('رفيق سكينة الذكي', 'Sakina AI Companion')}</span>
          </Badge>
          <h2 className="text-2xl font-semibold text-app-primary">
            {t('أنا هنا عندما تحتاج إلى التحدث.', 'I am here whenever you need to talk.')}
          </h2>
          <p className="text-xs sm:text-sm text-app-secondary">
            {t(
              'مساحة هادئة للتفكير، واستعادة التوازن، واتخاذ خطوة صغيرة نحو الأفضل.',
              'A calm space to reflect, regain balance, and take one gentle step forward.'
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setEmergencyPause(true)}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#244C3C] text-[#FEFDF9] text-xs sm:text-sm font-medium hover:bg-[#1D3E31] shadow-sakina cursor-pointer"
          >
            <Wind className="w-4 h-4 text-[#B69B68]" />
            <span>{t('أحتاج إلى لحظة', 'I Need a Moment')}</span>
          </button>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setMessages([]);
                showToast(t('تم بدء محادثة هادئة جديدة.', 'Started a fresh conversation.'), 'info');
              }}
              className="p-3 rounded-xl border border-app bg-app-main text-app-secondary hover:text-app-primary cursor-pointer"
              aria-label={t('إعادة المحادثة', 'Reset conversation')}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Chat Surface */}
      <div className="rounded-3xl bg-app-surface border border-app shadow-sakina flex flex-col min-h-[470px] max-h-[620px] overflow-hidden">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {messages.length === 0 ? (
            <div className="py-8 text-center space-y-6 max-w-lg mx-auto">
              <div className="w-14 h-14 rounded-full bg-[#E9EEE6] dark:bg-[#25302A] text-[#244C3C] dark:text-[#A8B6A0] flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <p className="text-base font-medium text-app-primary">
                  {t('اختر بداية للمحادثة أو اكتب ما تشعر به الآن', 'Choose a prompt below or write whatever is on your mind')}
                </p>
                <p className="text-xs text-app-muted">
                  {t('محاكاة ذكاء محلية — لا تُرسل رسائلك إلى أي خادم خارجي.', 'Local companion simulation — your messages stay in this browser session.')}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {starters.map((s, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => sendMessage(t(s.ar, s.en))}
                    className="px-4 py-2.5 rounded-2xl bg-app-main border border-app hover:border-[#244C3C] text-xs sm:text-sm text-app-primary transition-colors cursor-pointer text-start"
                  >
                    {t(s.ar, s.en)}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-start' : 'items-end'}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#E9DFCE]/65 dark:bg-[#2E2B25] text-app-primary'
                        : 'bg-[#244C3C] text-[#FEFDF9]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-app-muted mt-1 px-1">{msg.time}</span>
                </div>
              ))}
              {typing && (
                <div className="flex justify-end">
                  <div className="px-4 py-2.5 rounded-2xl bg-[#E9EEE6] dark:bg-[#25302A] text-xs text-app-secondary">
                    {t('رفيق سكينة يكتب بهدوء...', 'Sakina is thinking calmly...')}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </>
          )}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-app bg-app-main/70 flex items-center gap-2.5">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t('اكتب رسالتك هنا بكل راحة...', 'Share what is on your mind...')}
            className="flex-1 px-4 py-3 rounded-2xl bg-app-surface border border-app text-sm text-app-primary"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            className="p-3.5 rounded-2xl bg-[#244C3C] text-[#FEFDF9] hover:bg-[#1D3E31] disabled:opacity-45 transition-colors cursor-pointer"
            aria-label={t('إرسال', 'Send')}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Compassionate Disclaimer */}
      <div className="flex items-start gap-2.5 px-2 text-xs text-app-muted">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <p>
          {t(
            'رفيق سكينة مصمّم لدعم العادات الرقمية والتهدئة الذاتية، ولا يُعد بديلًا عن الاستشارة الطبية أو النفسية المتخصصة.',
            'Sakina Companion supports digital wellbeing habits and grounding; it is not medical advice or clinical therapy.'
          )}
        </p>
      </div>

      {/* FULL-SCREEN EMERGENCY PAUSE ("أحتاج إلى لحظة") */}
      {emergencyPause && (
        <div
          className="fixed inset-0 z-[90] bg-[#081410] text-white flex flex-col items-center justify-center p-6 text-center overflow-hidden"
          role="dialog"
          aria-modal="true"
        >
          <img
            src="/images/sakina-sanctuary.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
          />
          <button
            type="button"
            onClick={() => setEmergencyPause(false)}
            className="absolute top-6 end-6 z-20 p-2.5 rounded-xl border border-white/15 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative z-10 max-w-md w-full space-y-8">
            <div className="space-y-2">
              <Badge tone="glass">{t('توقف هادئ — ٦٠ ثانية', '60-Second Grounding Pause')}</Badge>
              <h2 className="text-3xl font-bold text-white">
                {t('أنت بأمان. خذ نفسًا واحدًا فقط.', 'You are okay. Just take one slow breath.')}
              </h2>
            </div>

            {/* Breathing Circle */}
            <div className="relative w-56 h-56 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-[#3BB287]/15 animate-breathe" />
              <div className="absolute inset-5 rounded-full bg-[#DFBA72]/18 animate-breathe" />
              <div className="relative z-10 w-36 h-36 rounded-full bg-gradient-to-br from-[#164A37] to-[#0B251C] text-white border border-[#DFBA72]/40 flex flex-col items-center justify-center shadow-luxury">
                <span className="text-4xl font-bold tabular-nums">{breathSeconds}</span>
                <span className="text-xs text-[#DFBA72] font-semibold mt-1">{breathPhase()}</span>
              </div>
            </div>

            <p className="text-sm text-white/80 leading-relaxed">
              {t(
                'لاحظ ثلاثة أشياء هادئة حولك في الغرفة، وأرخِ كتفيك قليلًا. الرغبة العابرة تهدأ عندما نمنحها دقيقة من الصمت.',
                'Notice three calm things in the room around you and let your shoulders drop. Passing urges soften when given one quiet minute.'
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  setEmergencyPause(false);
                  navigate('/app/focus');
                }}
                className="btn-sakina-light p-3.5 rounded-2xl text-xs font-bold inline-flex flex-col items-center gap-1.5 cursor-pointer"
              >
                <Timer className="w-4 h-4 text-[#0F3D2E]" />
                <span>{t('ابدأ جلسة تركيز', 'Start Focus Mode')}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmergencyPause(false);
                  navigate('/app/accountability');
                }}
                className="p-3.5 rounded-2xl bg-white/10 border border-white/15 text-white hover:bg-white/18 text-xs font-semibold inline-flex flex-col items-center gap-1.5 cursor-pointer"
              >
                <HeartHandshake className="w-4 h-4 text-[#DFBA72]" />
                <span>{t('تواصل مع شريكك', 'Check in w/ Partner')}</span>
              </button>
              <button
                type="button"
                onClick={() => setEmergencyPause(false)}
                className="p-3.5 rounded-2xl bg-[#164A37] border border-[#3BB287]/35 text-white hover:bg-[#1B5B44] text-xs font-semibold inline-flex flex-col items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#DFBA72]" />
                <span>{t('العودة للمحادثة', 'Return to Chat')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
