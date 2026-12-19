import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useSakina } from '../context/SakinaContext';

interface LoadingScreenProps {
  onComplete: () => void;
  compact?: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete, compact = false }) => {
  const { t } = useSakina();
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = prefersReduced ? 400 : compact ? 650 : 1550;
    const timer = window.setTimeout(() => {
      setVisible(false);
      window.setTimeout(onComplete, prefersReduced ? 50 : 350);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [onComplete, prefersReduced, compact]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.05 : 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#091410] text-white px-6 select-none overflow-hidden"
          role="status"
          aria-live="polite"
          aria-label={t('جارٍ تهيئة سكينة', 'Preparing Sakina')}
        >
          {/* Ambient radial champagne & emerald glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(21, 90, 66, 0.38) 0%, rgba(198, 161, 91, 0.09) 34%, transparent 66%)',
            }}
          />

          {/* Protective architectural emblem */}
          <div className="relative z-10 flex items-center justify-center mb-7">
            <svg width="82" height="82" viewBox="0 0 80 80" fill="none">
              <motion.path
                d="M40 10C23.4315 10 10 23.4315 10 40C10 56.5685 23.4315 70 40 70C56.5685 70 70 56.5685 70 40"
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={{ pathLength: prefersReduced ? 1 : 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: compact ? 0.4 : 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M40 21C29.5066 21 21 29.5066 21 40C21 50.4934 29.5066 59 40 59C50.4934 59 59 50.4934 59 40"
                stroke="#63B898"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: prefersReduced ? 1 : 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: compact ? 0.35 : 0.75, delay: 0.15, ease: 'easeOut' }}
              />
              <motion.path
                d="M32 41C32 36.5817 35.5817 33 40 33C44.4183 33 48 36.5817 48 41"
                stroke="#DFBA72"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.25 }}
              />
              <motion.circle
                cx="40"
                cy="43.5"
                r="3.4"
                fill="#DFBA72"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.35 }}
              />
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="relative z-10 text-center"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">سَكِينَة</h1>
            <p className="text-[11px] font-semibold tracking-[0.38em] uppercase text-[#DFBA72] mt-1.5">
              SAKINA
            </p>
          </motion.div>

          {/* Thin luminous progress indicator */}
          <div className="relative z-10 w-44 h-[2px] bg-white/15 rounded-full overflow-hidden mt-7">
            <motion.div
              className="h-full bg-gradient-to-r from-[#63B898] to-[#DFBA72] rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: compact ? 0.5 : 1.25, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>

          {!compact && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.5 }}
              className="relative z-10 mt-5 text-sm text-white/75 text-center"
            >
              {t('مساحة أكثر أمانًا لحياة رقمية أفضل', 'A safer sanctuary for a calmer digital life')}
            </motion.p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
