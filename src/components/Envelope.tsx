import { motion } from 'framer-motion';

interface EnvelopeProps {
  isOpening: boolean;
  onOpen: () => void;
  reducedMotion: boolean;
}

export function Envelope({ isOpening, onOpen, reducedMotion }: EnvelopeProps) {
  const floatAnimation =
    isOpening || reducedMotion
      ? { y: 0 }
      : {
          y: [0, -7, 0],
        };

  const floatTransition =
    isOpening || reducedMotion
      ? { duration: 0.18 }
      : {
          duration: 3.8,
          ease: 'easeInOut' as const,
          repeat: Infinity,
        };

  return (
    <div className="envelope-perspective flex items-center justify-center pt-gutter-sm">
      <motion.button
        type="button"
        onClick={onOpen}
        disabled={isOpening}
        aria-label="Mở bao lì xì đầu năm"
        animate={floatAnimation}
        transition={floatTransition}
        whileHover={isOpening || reducedMotion ? undefined : { scale: 1.03 }}
        whileTap={isOpening || reducedMotion ? undefined : { scale: 0.98 }}
        className="group relative w-64 sm:w-72 aspect-[3/4] rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary cursor-pointer disabled:cursor-default"
      >
        {/* Inner golden lucky slip (peeks up during opening) */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={
            isOpening
              ? { y: -48, opacity: 1 }
              : { y: 0, opacity: 0 }
          }
          transition={{
            duration: reducedMotion ? 0 : 0.52,
            delay: reducedMotion ? 0 : 0.14,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-x-4 top-5 h-32 rounded-lg bg-light-surface-container-lowest border-2 border-champagne-gold flex flex-col items-center justify-center gap-gutter-xs shadow-md z-10 pointer-events-none"
        >
          <span className="font-label text-label-sm uppercase tracking-widest text-light-primary">
            Lộc Xuân
          </span>
          <span className="font-display text-headline-md text-deep-red">VNĐ</span>
        </motion.div>

        {/* Envelope Body */}
        <div
          style={{
            boxShadow:
              '0 22px 48px -12px rgba(130, 0, 20, 0.24), 0 8px 18px -6px rgba(130, 0, 20, 0.14)',
          }}
          className="relative w-full h-full rounded-xl bg-deep-red border-2 border-champagne-gold overflow-hidden flex flex-col items-center justify-between p-gutter-lg z-20"
        >
          {/* Subtle inner gold frame */}
          <div className="pointer-events-none absolute inset-2.5 rounded-lg border border-champagne-gold/45" />

          {/* Corner auspicious flourishes */}
          <svg
            className="pointer-events-none absolute bottom-3 left-3 w-8 h-8 text-champagne-gold/60"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 28V16C4 9.373 9.373 4 16 4H28"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="8" cy="24" r="2" fill="currentColor" />
          </svg>
          <svg
            className="pointer-events-none absolute bottom-3 right-3 w-8 h-8 text-champagne-gold/60 -scale-x-100"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M4 28V16C4 9.373 9.373 4 16 4H28"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="8" cy="24" r="2" fill="currentColor" />
          </svg>

          {/* Top Flap */}
          <motion.div
            initial={false}
            animate={{ rotateX: isOpening ? 175 : 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="envelope-flap-origin absolute inset-x-0 top-0 h-32 z-30 pointer-events-none"
          >
            <svg
              className="w-full h-full drop-shadow-md"
              viewBox="0 0 288 128"
              preserveAspectRatio="none"
              fill="none"
            >
              <path
                d="M0 0H288V24L158 112C149.5 117.8 138.5 117.8 130 112L0 24V0Z"
                fill="#820014"
              />
              <path
                d="M2 22L131 110C139 115.4 149 115.4 157 110L286 22"
                stroke="#E9C46A"
                strokeWidth="2.5"
              />
            </svg>
          </motion.div>

          {/* Spacer for flap */}
          <div className="h-16" />

          {/* Central Gold Coin / Medallion Seal */}
          <div className="relative z-30 flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-champagne-gold border-4 border-warm-ivory shadow-lg transition-transform duration-200 group-hover:scale-105">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-dashed border-deep-red/60 flex flex-col items-center justify-center">
              <span className="font-display text-headline-lg text-deep-red leading-none">
                Lộc
              </span>
              <span className="font-label text-label-sm uppercase tracking-widest text-light-on-secondary-container mt-1">
                Tết
              </span>
            </div>
          </div>

          {/* Bottom envelope inscription */}
          <div className="relative z-20 flex flex-col items-center gap-gutter-xs pb-gutter-xs">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-on-primary-container/90">
              Chạm để mở bao lì xì
            </span>
          </div>
        </div>
      </motion.button>
    </div>
  );
}
