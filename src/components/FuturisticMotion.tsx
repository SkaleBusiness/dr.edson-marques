import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

/**
 * Sleek luminous scroll-depth progress rail beneath the sticky desktop header.
 */
export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="h-[2px] w-full origin-left bg-gradient-to-r from-[#194C65] via-[#9EC6E8] to-[#D0C5A7]"
    />
  );
}

interface KineticHeadlineProps {
  text: string;
  highlight?: string;
  highlightClassName?: string;
  as?: 'h1' | 'h2' | 'h3';
  variant?: 'light-bg' | 'dark-bg';
  className?: string;
  immediate?: boolean;
}

/**
 * Editorial masked word-by-word kinetic reveal that optionally applies a
 * refined highlight style to a chosen phrase without changing copy.
 */
export function KineticHeadline({
  text,
  highlight,
  highlightClassName,
  as = 'h2',
  variant = 'light-bg',
  className = '',
  immediate = false,
}: KineticHeadlineProps) {
  const shimmerClass =
    highlightClassName ??
    (variant === 'dark-bg' ? 'text-shimmer-light italic' : 'text-shimmer-petrol italic');

  const highlightIdx = highlight ? text.indexOf(highlight) : -1;
  const segments: Array<{ content: string; isHighlight: boolean }> =
    highlight && highlightIdx !== -1
      ? [
          { content: text.slice(0, highlightIdx), isHighlight: false },
          { content: highlight, isHighlight: true },
          { content: text.slice(highlightIdx + highlight.length), isHighlight: false },
        ].filter((seg) => seg.content.length > 0)
      : [{ content: text, isHighlight: false }];

  let wordCounter = 0;

  const content = segments.map((segment, segIdx) => {
    const words = segment.content.trim().split(/\s+/);
    const hasLeadingSpace = segment.content.startsWith(' ');
    const hasTrailingSpace = segment.content.endsWith(' ');

    return (
      <span key={segIdx}>
        {hasLeadingSpace ? ' ' : ''}
        {words.map((word, wIdx) => {
          const currentIndex = wordCounter++;
          const delay = Math.min(currentIndex * 0.032, 0.45);
          return (
            <span
              key={`${segIdx}-${wIdx}`}
              className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]"
            >
              <motion.span
                initial={{ y: '105%', opacity: 0 }}
                {...(immediate
                  ? { animate: { y: '0%', opacity: 1 } }
                  : {
                      whileInView: { y: '0%', opacity: 1 },
                      viewport: { once: true, amount: 0.2 },
                    })}
                transition={{
                  duration: 0.52,
                  delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline-block ${segment.isHighlight ? shimmerClass : ''}`}
              >
                {word}
              </motion.span>
              {wIdx < words.length - 1 ? '\u00A0' : ''}
            </span>
          );
        })}
        {hasTrailingSpace ? ' ' : ''}
      </span>
    );
  });

  if (as === 'h1') {
    return <h1 className={className}>{content}</h1>;
  }
  if (as === 'h3') {
    return <h3 className={className}>{content}</h3>;
  }
  return <h2 className={className}>{content}</h2>;
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  tone?: 'light' | 'dark';
  delay?: number;
}

/**
 * Interactive futuristic precision card with pointer-tracking radial luminance,
 * subtle optical corner brackets, and smooth elevation on hover.
 */
export function SpotlightCard({
  children,
  className = '',
  tone = 'light',
  delay = 0,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  const glowColor =
    tone === 'dark' ? 'rgba(158, 198, 232, 0.16)' : 'rgba(158, 198, 232, 0.24)';
  const cornerColor =
    tone === 'dark' ? 'border-[#9EC6E8]/45' : 'border-[#194C65]/30';

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className={`group relative overflow-hidden ${className}`}
    >
      {/* Pointer-tracking luminous spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, ${glowColor}, transparent 68%)`,
        }}
      />

      {/* Precision optical corner brackets */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l ${cornerColor} opacity-40 group-hover:opacity-100 transition-opacity duration-300`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-2.5 right-2.5 w-3 h-3 border-t border-r ${cornerColor} opacity-40 group-hover:opacity-100 transition-opacity duration-300`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l ${cornerColor} opacity-40 group-hover:opacity-100 transition-opacity duration-300`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r ${cornerColor} opacity-40 group-hover:opacity-100 transition-opacity duration-300`}
      />

      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </motion.div>
  );
}

interface OrbitalFieldProps {
  className?: string;
  tone?: 'light' | 'dark';
}

/**
 * Animated concentric cellular/embryology orbital rings for scientific luxury depth.
 */
export function OrbitalField({ className = '', tone = 'light' }: OrbitalFieldProps) {
  const primaryStroke = tone === 'dark' ? '#9EC6E8' : '#194C65';
  const secondaryStroke = '#D0C5A7';
  const ringOpacity = tone === 'dark' ? 0.3 : 0.14;

  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <g className="animate-orbit-slow">
        <circle
          cx="300"
          cy="300"
          r="260"
          stroke={primaryStroke}
          strokeWidth="0.9"
          opacity={ringOpacity}
        />
        <circle cx="300" cy="40" r="4" fill="#9EC6E8" opacity={tone === 'dark' ? 0.75 : 0.55} />
        <circle cx="560" cy="300" r="3" fill={secondaryStroke} opacity={tone === 'dark' ? 0.75 : 0.65} />
      </g>

      <g className="animate-orbit-reverse">
        <circle
          cx="300"
          cy="300"
          r="196"
          stroke="#9EC6E8"
          strokeWidth="1.1"
          strokeDasharray="4 8"
          opacity={tone === 'dark' ? 0.45 : 0.42}
        />
        <circle cx="104" cy="300" r="3.5" fill="#9EC6E8" opacity={tone === 'dark' ? 0.8 : 0.6} />
      </g>

      <g className="animate-orbit-slow">
        <circle
          cx="300"
          cy="300"
          r="130"
          stroke={secondaryStroke}
          strokeWidth="1"
          opacity={tone === 'dark' ? 0.4 : 0.5}
        />
        <circle cx="300" cy="170" r="2.5" fill={secondaryStroke} opacity={0.85} />
      </g>
    </svg>
  );
}

interface EditorialImageFrameProps {
  src: string;
  alt: string;
  fallback: ReactNode;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  tone?: 'light' | 'dark';
  caption?: string;
}

/**
 * Futuristic optical frame for Dr. Edson's real photographs with smooth
 * scroll-linked parallax, luminous precision brackets, and subtle hover sheen.
 */
export function EditorialImageFrame({
  src,
  alt,
  fallback,
  className = '',
  imgClassName = 'object-cover object-top',
  eager = false,
  tone = 'light',
  caption,
}: EditorialImageFrameProps) {
  const [imgError, setImgError] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const borderStyle =
    tone === 'dark'
      ? 'border-[#9EC6E8]/35 bg-[#0D303A]'
      : 'border-[#D0C5A7]/80 bg-[#EAE5DB]';

  return (
    <motion.div
      ref={frameRef}
      initial={{ opacity: 0, scale: 0.97, y: 16 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden rounded-xl border shadow-md ${borderStyle} ${className}`}
    >
      {!imgError ? (
        <motion.div
          style={{ y: parallaxY }}
          className="w-full h-[108%] -mt-[4%] will-change-transform"
        >
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={eager ? 'eager' : 'lazy'}
            fetchPriority={eager ? 'high' : undefined}
            onError={() => setImgError(true)}
            className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imgClassName}`}
          />
        </motion.div>
      ) : (
        fallback
      )}

      {/* Subtle architectural glass refraction sweep on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0D303A]/20 via-transparent to-[#9EC6E8]/15 opacity-75 group-hover:opacity-100 transition-opacity duration-500"
      />

      {/* Precision optical corner markers */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 left-3.5 w-4 h-4 border-t-2 border-l-2 border-[#FAF7F2]/75 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 right-3.5 w-4 h-4 border-t-2 border-r-2 border-[#9EC6E8]/85 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 left-3.5 w-4 h-4 border-b-2 border-l-2 border-[#D0C5A7]/85 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 right-3.5 w-4 h-4 border-b-2 border-r-2 border-[#FAF7F2]/75 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
      />

      {/* Optional frosted architectural caption bar with WCAG-compliant scrim */}
      {caption && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D303A]/85 via-[#0D303A]/45 to-transparent pt-10 pb-4 px-5">
          <p className="text-[11.5px] font-medium tracking-[0.12em] text-[#FAF7F2]/95 uppercase">
            {caption}
          </p>
        </div>
      )}
    </motion.div>
  );
}
