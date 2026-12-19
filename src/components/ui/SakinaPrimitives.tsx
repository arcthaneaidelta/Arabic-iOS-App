import React, { useEffect } from 'react';
import { X, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { useSakina } from '../../context/SakinaContext';

export const SakinaMark: React.FC<{ className?: string; size?: number; animated?: boolean }> = ({
  className = '',
  size = 32,
  animated = false,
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
      strokeWidth="3.2"
      strokeLinecap="round"
      style={
        animated
          ? {
              strokeDasharray: 140,
              strokeDashoffset: 0,
              transition: 'stroke-dashoffset 1.2s ease-out',
            }
          : undefined
      }
    />
    <path
      d="M32 17C23.7157 17 17 23.7157 17 32C17 40.2843 23.7157 47 32 47C40.2843 47 47 40.2843 47 32"
      stroke="#A8B6A0"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M25.5 32.5C25.5 28.9101 28.4101 26 32 26C35.5899 26 38.5 28.9101 38.5 32.5"
      stroke="#B69B68"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <circle cx="32" cy="34" r="3" fill="#B69B68" />
  </svg>
);

export const SakinaLogo: React.FC<{ compact?: boolean; light?: boolean }> = ({
  compact = false,
  light = false,
}) => {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center ${
          light
            ? 'bg-white/15 text-[#F7F6F0]'
            : 'bg-[#244C3C] text-[#F7F6F0] dark:bg-[#3B735C]'
        }`}
      >
        <SakinaMark size={22} />
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`text-lg font-semibold tracking-tight ${
              light ? 'text-[#FEFDF9]' : 'text-[#244C3C] dark:text-[#E9EEE6]'
            }`}
          >
            سَكِينَة
          </span>
          <span
            className={`text-[10px] font-medium tracking-[0.22em] uppercase mt-0.5 ${
              light ? 'text-[#E9EEE6]/80' : 'text-[#858A83]'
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
          ? 'bg-[#244C3C] border-[#244C3C] dark:bg-[#3B735C] dark:border-[#3B735C]'
          : 'bg-[#E7E7DE] border-[#D8D8CE] dark:bg-[#2D3530] dark:border-[#3B443E]'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <span
        className={`pointer-events-none block h-4 w-4 rounded-full bg-[#FEFDF9] shadow-sm transition-transform duration-200 ${
          checked
            ? 'ltr:translate-x-5.5 rtl:-translate-x-5.5'
            : 'ltr:translate-x-1 rtl:-translate-x-1'
        }`}
      />
    </button>
  );
};

export const Badge: React.FC<{
  children: React.ReactNode;
  tone?: 'forest' | 'sage' | 'sand' | 'gold' | 'danger' | 'neutral';
  className?: string;
}> = ({ children, tone = 'sage', className = '' }) => {
  const styles: Record<string, string> = {
    forest: 'bg-[#244C3C] text-[#FEFDF9] dark:bg-[#3B735C]',
    sage: 'bg-[#E9EEE6] text-[#244C3C] dark:bg-[#25302A] dark:text-[#C8D9C3]',
    sand: 'bg-[#E9DFCE] text-[#5C4B32] dark:bg-[#332E25] dark:text-[#DFCFAF]',
    gold: 'bg-[#B69B68]/15 text-[#8A7042] dark:text-[#D5BC8B]',
    danger: 'bg-[#B96B62]/12 text-[#A04E45] dark:bg-[#B96B62]/20 dark:text-[#E29A91]',
    neutral: 'bg-[#F0EFE9] text-[#5B625C] dark:bg-[#272F2B] dark:text-[#BCC2BC]',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${styles[tone]} ${className}`}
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A211D]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className={`w-full ${maxWidth} rounded-2xl bg-app-surface border border-app shadow-sakina-lg overflow-hidden max-h-[90vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || subtitle) && (
          <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-app">
            <div>
              {title && <h3 className="text-lg font-semibold text-app-primary">{title}</h3>}
              {subtitle && <p className="text-sm text-app-muted mt-1">{subtitle}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-2 rounded-xl text-app-muted hover:text-app-primary hover:bg-app-subtle transition-colors"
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
          className="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#244C3C] text-[#FEFDF9] shadow-sakina-lg border border-white/10 max-w-md"
        >
          {toast.tone === 'warning' ? (
            <AlertTriangle className="w-4 h-4 text-[#E9DFCE] shrink-0" />
          ) : toast.tone === 'info' ? (
            <Info className="w-4 h-4 text-[#A8B6A0] shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#A8B6A0] shrink-0" />
          )}
          <p className="text-sm font-medium flex-1">{toast.text}</p>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            className="p-1 rounded-lg hover:bg-white/10 transition-colors"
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
