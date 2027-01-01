import { motion } from 'framer-motion';
import { Gift } from 'lucide-react';
import type { NewYearGreeting } from '../data/greetings';
import type { LuckyMoneyOption } from '../utils/randomLuckyMoney';

interface LuckyResultProps {
  amount: LuckyMoneyOption;
  greeting: NewYearGreeting;
  reducedMotion: boolean;
}

export function LuckyResult({ amount, greeting, reducedMotion }: LuckyResultProps) {
  return (
    <motion.article
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
      transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{
        boxShadow:
          '0 24px 54px -14px rgba(130, 0, 20, 0.18), 0 4px 16px -4px rgba(118, 90, 5, 0.12)',
      }}
      className="relative w-full rounded-xl bg-light-surface-container-lowest border-2 border-champagne-gold p-gutter-lg sm:p-gutter-xl text-center flex flex-col items-center gap-gutter-lg overflow-hidden"
    >
      {/* Top festive crimson ribbon accent */}
      <div className="w-full flex items-center justify-center gap-gutter-sm">
        <span className="h-px flex-1 bg-champagne-gold/70" />
        <span className="font-label text-label-lg uppercase tracking-widest text-light-primary whitespace-nowrap">
          CHÚC MỪNG NĂM MỚI!
        </span>
        <span className="h-px flex-1 bg-champagne-gold/70" />
      </div>

      {/* Lucky Money Amount */}
      <div className="flex flex-col items-center gap-gutter-xs">
        <span className="font-body text-body-md text-light-on-surface-variant">
          Lộc may mắn dành riêng cho bạn
        </span>
        <motion.h2
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: reducedMotion ? 0 : 0.42,
            delay: reducedMotion ? 0 : 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="font-display text-display-lg-mobile sm:text-display-lg text-deep-red tabular-nums tracking-tight"
        >
          {amount.label}
        </motion.h2>
      </div>

      {/* Decorative divider connecting amount & greeting as one lucky gift */}
      <div
        className="flex items-center justify-center gap-gutter-sm text-light-secondary"
        aria-hidden="true"
      >
        <span className="w-10 h-px bg-champagne-gold" />
        <Gift className="w-[18px] h-[18px] stroke-[1.9]" />
        <span className="w-10 h-px bg-champagne-gold" />
      </div>

      {/* Randomly Selected Vietnamese New Year Greeting */}
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.4,
          delay: reducedMotion ? 0 : 0.18,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="w-full rounded-lg bg-light-surface-container-low border border-champagne-gold/80 p-gutter-lg sm:p-gutter-xl flex flex-col items-center gap-gutter-sm"
      >
        <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary">
          {greeting.category}
        </span>
        <p className="font-headline text-headline-md text-light-on-surface text-pretty leading-relaxed">
          “{greeting.text}”
        </p>
      </motion.div>
    </motion.article>
  );
}
