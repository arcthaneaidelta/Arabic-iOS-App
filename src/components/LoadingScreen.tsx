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
    const duration = prefersReduced ? 450 : compact ? 700 : 1750;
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
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F7F6F0] dark:bg-[#151917] px-6 select-none"
          role="status"
          aria-live="polite"
          aria-label={t('جارٍ تهيئة سكينة', 'Preparing Sakina')}
        >
          {/* Minimal protective circle / abstract shelter symbol */}
          <div className="relative flex items-center justify-center mb-7">
            <svg width="78" height="78" viewBox="0 0 80 80" fill="none">
              <motion.path
                d="M40 10C23.4315 10 10 23.4315 10 40C10 56.5685 23.4315 70 40 70C56.5685 70 70 56.5685 70 40"
                stroke="#244C3C"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={{ pathLength: prefersReduced ? 1 : 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: compact ? 0.4 : 0.85, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M40 21C29.5066 21 21 29.5066 21 40C21 50.4934 29.5066 59 40 59C50.4934 59 59 50.4934 59 40"
                stroke="#A8B6A0"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: prefersReduced ? 1 : 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: compact ? 0.35 : 0.75, delay: 0.15, ease: 'easeOut' }}
              />
              <motion.path
                d="M32 41C32 36.5817 35.5817 33 40 33C44.4183 33 48 36.5817 48 41"
                stroke="#B69B68"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.3 }}
              />
              <motion.circle
                cx="40"
                cy="43"
                r="3.2"
                fill="#B69B68"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.4 }}
              />
            </svg>
          </div>

          {/* Arabic wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-center"
          >
            <h1 className="text-3xl md:text-4xl font-semibold text-[#244C3C] dark:text-[#E9EEE6] tracking-tight">
              سَكِينَة
            </h1>
            <p className="text-xs font-medium tracking-[0.34em] uppercase text-[#858A83] mt-1.5">
              SAKINA
            </p>
          </motion.div>

          {/* Thin forest-green progress indicator */}
          <div className="w-40 h-[2px] bg-[#E7E7DE] dark:bg-[#2D3530] rounded-full overflow-hidden mt-7">
            <motion.div
              className="h-full bg-[#244C3C] dark:bg-[#5E9A80] rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: compact ? 0.55 : 1.35, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>

          {/* Tagline */}
          {!compact && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.65 }}
              className="mt-5 text-sm text-[#536B55] dark:text-[#A8B6A0] text-center"
            >
              {t('مساحة أكثر أمانًا لحياة رقمية أفضل', 'A safer space for a calmer digital life')}
            </motion.p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
