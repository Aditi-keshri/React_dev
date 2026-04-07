import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';

function AuthCard({
  eyebrow,
  title,
  subtitle,
  alternateLabel,
  alternateHref,
  alternateText,
  headerAction,
  visual,
  children,
}) {
  const cardRef = useRef(null);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, rgba(114,221,247,0.12), transparent 28%)`;

  const handlePointerMove = (event) => {
    // The hover glow follows the cursor, but the text itself stays stable and crisp.
    if (!cardRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    glowX.set((x / rect.width) * 100);
    glowY.set((y / rect.height) * 100);
  };

  const handlePointerLeave = () => {
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <motion.section
      ref={cardRef}
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      whileHover={{ y: -6, scale: 1.006 }}
      className="glass-panel card-depth card-sheen relative mx-auto w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/25 p-3 shadow-panel sm:p-4"
    >
      {/* Soft lighting makes the card feel premium without changing the actual layout. */}
      <motion.div className="pointer-events-none absolute inset-0 opacity-90" style={{ background: glow }} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.28),transparent_40%)]" />
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
      <div className="relative z-10 grid gap-3 lg:grid-cols-[0.95fr_1.05fr]">
        {visual}

        {/* The right panel always contains the working form and actions. */}
        <div className="rounded-[1.7rem] bg-white/88 px-4 py-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.92)] backdrop-blur-md sm:px-6 sm:py-7 lg:px-8">
          <div className="mb-8">
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex rounded-full border border-white/40 bg-slate-950/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200 backdrop-blur-md">
                {eyebrow}
              </span>
              {headerAction}
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-slate-950">{title}</h2>
            <p className="mt-3 max-w-md text-sm font-medium leading-6 text-slate-700 sm:text-[15px]">{subtitle}</p>
          </div>

          <div className="relative z-10">{children}</div>

          <p className="relative z-10 mt-8 text-center text-sm font-semibold text-slate-800">
            {alternateText}{' '}
            <Link
              className="font-bold text-slate-950 underline decoration-cyan-300 underline-offset-4"
              to={alternateHref}
            >
              {alternateLabel}
            </Link>
          </p>
        </div>
      </div>
    </motion.section>
  );
}

export default AuthCard;
