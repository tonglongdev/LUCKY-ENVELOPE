/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { Envelope } from './components/Envelope';
import { LuckyResult } from './components/LuckyResult';
import { ShareButton } from './components/ShareButton';
import { pickRandomGreeting, type NewYearGreeting } from './data/greetings';
import { pickWeightedLuckyMoney, type LuckyMoneyOption } from './utils/randomLuckyMoney';

type GameStage = 'SEALED' | 'OPENING' | 'RESULT';

interface DrawResult {
  amount: LuckyMoneyOption;
  greeting: NewYearGreeting;
  drawId: number;
}

export default function App() {
  const [stage, setStage] = useState<GameStage>('SEALED');
  const [result, setResult] = useState<DrawResult | null>(null);
  const [confettiBurstKey, setConfettiBurstKey] = useState(0);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const lastGreetingIdRef = useRef<number | null>(null);
  const drawCounterRef = useRef(0);
  const isAnimatingRef = useRef(false);
  const confettiTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  const clearTimers = useCallback(() => {
    if (confettiTimerRef.current !== null) {
      window.clearTimeout(confettiTimerRef.current);
      confettiTimerRef.current = null;
    }
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, [clearTimers]);

  const showFeedback = useCallback((message: string) => {
    setShareFeedback(message);
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setShareFeedback(null);
      feedbackTimerRef.current = null;
    }, 3500);
  }, []);

  const handleOpenEnvelope = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    clearTimers();
    setShareFeedback(null);

    const amount = pickWeightedLuckyMoney();
    const greeting = pickRandomGreeting(lastGreetingIdRef.current);
    lastGreetingIdRef.current = greeting.id;
    drawCounterRef.current += 1;

    const nextResult: DrawResult = {
      amount,
      greeting,
      drawId: drawCounterRef.current,
    };

    setStage('OPENING');

    const confettiDelay = prefersReducedMotion ? 0 : 180;
    const revealDelay = prefersReducedMotion ? 120 : 680;

    confettiTimerRef.current = window.setTimeout(() => {
      setConfettiBurstKey((prev) => prev + 1);
      confettiTimerRef.current = null;
    }, confettiDelay);

    revealTimerRef.current = window.setTimeout(() => {
      setResult(nextResult);
      setStage('RESULT');
      isAnimatingRef.current = false;
      revealTimerRef.current = null;
    }, revealDelay);
  }, [clearTimers, prefersReducedMotion]);

  const handleOpenAgain = useCallback(() => {
    if (isAnimatingRef.current) return;
    clearTimers();
    setShareFeedback(null);
    setStage('SEALED');

    resetTimerRef.current = window.setTimeout(() => {
      resetTimerRef.current = null;
      handleOpenEnvelope();
    }, prefersReducedMotion ? 60 : 160);
  }, [clearTimers, handleOpenEnvelope, prefersReducedMotion]);

  const isOpening = stage === 'OPENING';
  const showEnvelopeStage = stage === 'SEALED' || stage === 'OPENING';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-hidden selection:bg-champagne-gold selection:text-light-on-secondary-container">
        {/* Full-screen confetti & sparkle canvas */}
        <ConfettiCanvas burstKey={confettiBurstKey} />

        {/* Centered single-screen stage */}
        <main className="relative min-h-screen w-full flex flex-col items-center justify-center px-gutter-lg py-gutter-xl overflow-hidden">
          {/* Subtle festive corner ornaments */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {/* Top-left blossom & gold filigree */}
            <svg
              className="absolute -top-4 -left-4 w-36 h-36 sm:w-48 sm:h-48 text-champagne-gold opacity-55"
              viewBox="0 0 160 160"
              fill="none"
            >
              <path
                d="M0 0C52 12 88 48 100 100C48 88 12 52 0 0Z"
                fill="currentColor"
                fillOpacity="0.12"
              />
              <circle
                cx="38"
                cy="36"
                r="14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <circle cx="38" cy="36" r="4" fill="#A91624" fillOpacity="0.55" />
              <circle cx="72" cy="24" r="6" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="24" cy="72" r="6" stroke="currentColor" strokeWidth="1.2" />
            </svg>

            {/* Bottom-right blossom & gold filigree */}
            <svg
              className="absolute -bottom-4 -right-4 w-36 h-36 sm:w-48 sm:h-48 text-champagne-gold opacity-55 rotate-180"
              viewBox="0 0 160 160"
              fill="none"
            >
              <path
                d="M0 0C52 12 88 48 100 100C48 88 12 52 0 0Z"
                fill="currentColor"
                fillOpacity="0.12"
              />
              <circle
                cx="38"
                cy="36"
                r="14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <circle cx="38" cy="36" r="4" fill="#A91624" fillOpacity="0.55" />
              <circle cx="72" cy="24" r="6" stroke="currentColor" strokeWidth="1.2" />
              <circle cx="24" cy="72" r="6" stroke="currentColor" strokeWidth="1.2" />
            </svg>

            {/* Floating ambient gold sparkles */}
            <svg
              className="sparkle-twinkle absolute top-16 right-8 sm:right-24 w-6 h-6 text-champagne-gold"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
            <svg
              className="sparkle-twinkle absolute bottom-20 left-8 sm:left-24 w-5 h-5 text-champagne-gold"
              style={{ animationDelay: '1.1s' }}
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          </div>

          {/* Centered content container */}
          <div className="relative z-10 w-full max-w-lg mx-auto flex flex-col items-center text-center gap-gutter-xl">
            {/* Header */}
            <header className="flex flex-col items-center gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low border border-champagne-gold/70">
                <Sparkles className="w-[14px] h-[14px] text-light-secondary shrink-0" aria-hidden="true" />
                <span className="font-label text-label-sm uppercase tracking-widest text-light-secondary whitespace-nowrap">
                  Tết An Khang · Vạn Sự Như Ý
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-deep-red text-balance tracking-tight">
                LÌ XÌ ĐẦU NĂM
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-md">
                Mở lì xì nhận lộc, nhận lời chúc may mắn!
              </p>
            </header>

            <AnimatePresence mode="wait">
              {showEnvelopeStage ? (
                <motion.section
                  key="envelope-stage"
                  aria-live="polite"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full flex flex-col items-center gap-gutter-xl"
                >
                  <Envelope
                    isOpening={isOpening}
                    onOpen={handleOpenEnvelope}
                    reducedMotion={prefersReducedMotion}
                  />

                  <button
                    type="button"
                    onClick={handleOpenEnvelope}
                    disabled={isOpening}
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-deep-red text-light-on-primary-container border-2 border-champagne-gold shadow-lg transition-transform duration-150 hover:scale-[1.04] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer disabled:opacity-80 disabled:cursor-default whitespace-nowrap shrink-0"
                  >
                    <span className="font-label text-label-lg uppercase tracking-wider">
                      MỞ LÌ XÌ 🧧
                    </span>
                  </button>
                </motion.section>
              ) : (
                result && (
                  <motion.section
                    key={`result-stage-${result.drawId}`}
                    aria-live="polite"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                    className="w-full flex flex-col items-center gap-gutter-xl"
                  >
                    <LuckyResult
                      amount={result.amount}
                      greeting={result.greeting}
                      reducedMotion={prefersReducedMotion}
                    />

                    {/* Result Action Buttons */}
                    <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-gutter-md">
                      <button
                        type="button"
                        onClick={handleOpenAgain}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-deep-red text-light-on-primary-container border-2 border-champagne-gold shadow-lg transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span className="font-label text-label-lg uppercase tracking-wider">
                          MỞ LÌ XÌ TIẾP 🧧
                        </span>
                      </button>

                      <ShareButton
                        amountLabel={result.amount.label}
                        greetingText={result.greeting.text}
                        onFeedback={showFeedback}
                      />
                    </div>

                    {/* Inline share feedback toast */}
                    <AnimatePresence>
                      {shareFeedback && (
                        <motion.p
                          role="status"
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                          className="font-body text-body-md text-light-primary bg-light-surface-container-lowest border border-champagne-gold rounded-full px-gutter-lg py-gutter-xs shadow-sm"
                        >
                          {shareFeedback}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.section>
                )
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </MotionConfig>
  );
}
