import React, { useEffect } from 'react';
import { X, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { useSakina } from '../../context/SakinaContext';

export const SakinaMark: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 32,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M32 8C18.7452 8 8 18.7452 8 32C8 45.2548 18.7452 56 32 56C45.2548 56 56 45.2548 56 32"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
    />
    <path
      d="M32 17.5C23.9919 17.5 17.5 23.9919 17.5 32C17.5 40.0081 23.9919 46.5 32 46.5C40.0081 46.5 46.5 40.0081 46.5 32"
      stroke="#74B49B"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M25.5 32.5C25.5 28.9101 28.4101 26 32 26C35.5899 26 38.5 28.9101 38.5 32.5"
      stroke="#D4AF6A"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="32" cy="34.5" r="3.2" fill="#D4AF6A" />
  </svg>
);

export const SakinaLogo: React.FC<{ compact?: boolean; light?: boolean }> = ({
  compact = false,
  light = false,
}) => {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
          light
            ? 'bg-white/12 text-white border border-white/15 backdrop-blur-md'
            : 'bg-[#0F3D2E] text-white shadow-sm dark:bg-[#1D644B]'
        }`}
      >
        <SakinaMark size={22} />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`text-lg font-bold tracking-tight ${
              light ? 'text-white' : 'text-[#0F1714] dark:text-[#F4F7F5]'
            }`}
          >
            سَكِينَة
          </span>
          <span
            className={`text-[9.5px] font-semibold tracking-[0.26em] uppercase mt-0.5 ${
              light ? 'text-white/70' : 'text-[#6A7771] dark:text-[#82948C]'
            }`}
          >
            SAKINA
          </span>
        </div>
      )}
    </div>
  );
};

export const Switch: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel?: string;
  disabled?: boolean;
}> = ({ checked, onChange, ariaLabel, disabled = false }) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-200 ${
        checked
          ? 'bg-[#0F3D2E] border-[#0F3D2E] dark:bg-[#237B5C] dark:border-[#237B5C]'
          : 'bg-[#D6DCD9] border-[#C5CEC9] dark:bg-[#25362F] dark:border-[#344940]'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <span
        className={`pointer-events-none block h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          checked
            ? 'ltr:translate-x-[22px] rtl:-translate-x-[22px]'
            : 'ltr:translate-x-[3px] rtl:-translate-x-[3px]'
        }`}
      />
    </button>
  );
};

export const Badge: React.FC<{
  children: React.ReactNode;
  tone?: 'forest' | 'sage' | 'sand' | 'gold' | 'danger' | 'neutral' | 'glass';
  className?: string;
}> = ({ children, tone = 'sage', className = '' }) => {
  const styles: Record<string, string> = {
    forest: 'bg-[#0F3D2E] text-white dark:bg-[#1F6B50] dark:text-white',
    sage: 'bg-[#E6F4EE] text-[#0E3D2E] border border-[#0F3D2E]/10 dark:bg-[#18352B] dark:text-[#9CE0C4] dark:border-[#3BB287]/25',
    sand: 'bg-[#F5EFE3] text-[#7A5922] border border-[#C6A15B]/25 dark:bg-[#2B2418] dark:text-[#EAD09B]',
    gold: 'bg-[#C8A25A]/15 text-[#8A6727] border border-[#C8A25A]/25 dark:bg-[#C8A25A]/20 dark:text-[#F0D395]',
    danger: 'bg-[#FEECEB] text-[#B42318] border border-[#FECDCA] dark:bg-[#3A1918] dark:text-[#F99B95] dark:border-[#7A271A]',
    neutral: 'bg-[#EEF1EF] text-[#3B4742] dark:bg-[#1D2B26] dark:text-[#B9C7C0]',
    glass: 'bg-white/12 text-white border border-white/20 backdrop-blur-md',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-tight ${styles[tone]} ${className}`}
    >
      {children}
    </span>
  );
};

export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: string;
}> = ({ open, onClose, title, subtitle, children, maxWidth = 'max-w-lg' }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07100D]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidth} rounded-3xl bg-app-surface border border-app shadow-luxury overflow-hidden max-h-[90vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || subtitle) && (
          <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-app">
            <div>
              {title && <h3 className="text-lg font-bold text-app-primary">{title}</h3>}
              {subtitle && <p className="text-sm text-app-muted mt-1">{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-2 rounded-xl text-app-muted hover:text-app-primary hover:bg-app-subtle transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useSakina();
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-20 md:bottom-6 inset-x-4 md:inset-x-auto md:ltr:right-6 md:rtl:left-6 z-50 flex flex-col gap-2 pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-[#0B1F18] text-white shadow-luxury border border-white/12 max-w-md"
        >
          {toast.tone === 'warning' ? (
            <AlertTriangle className="w-4 h-4 text-[#E5C98B] shrink-0" />
          ) : toast.tone === 'info' ? (
            <Info className="w-4 h-4 text-[#74B49B] shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
          )}
          <p className="text-sm font-medium flex-1">{toast.text}</p>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Dismiss"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};

export function formatMinutes(minutes: number, lang: 'ar' | 'en'): string {
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (lang === 'ar') {
    if (hrs === 0) return `${mins} د`;
    if (mins === 0) return `${hrs} س`;
    return `${hrs} س ${mins} د`;
  }
  if (hrs === 0) return `${mins}m`;
  if (mins === 0) return `${hrs}h`;
  return `${hrs}h ${mins}m`;
}
