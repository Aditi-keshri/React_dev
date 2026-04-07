import { motion } from 'framer-motion';

function AuthShowcasePanel({ badge, title, subtitle, footer }) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="auth-showcase relative hidden min-h-[640px] overflow-hidden rounded-[2rem] lg:block"
    >
      {/* These decorative layers create the premium visual panel on larger screens. */}
      <div className="auth-showcase-grid" />
      <div className="auth-showcase-waves" />
      <div className="auth-showcase-rings" />
      <div className="auth-showcase-glow auth-showcase-glow-cyan" />
      <div className="auth-showcase-glow auth-showcase-glow-coral" />
      <div className="auth-showcase-overlay" />

      <div className="relative z-10 flex h-full flex-col justify-between p-8 xl:p-10">
        <div>
          <span className="inline-flex rounded-full border border-slate-900/15 bg-white/45 px-4 py-2 text-xs font-bold uppercase tracking-[0.24em] text-slate-950 backdrop-blur-sm">
            {badge}
          </span>
        </div>

        <div className="max-w-sm">
          <h3 className="font-display text-4xl font-extrabold leading-tight text-slate-950 xl:text-5xl">
            {title}
          </h3>
          <p className="mt-4 text-base font-semibold leading-7 text-slate-900/90">{subtitle}</p>
        </div>

        <p className="text-sm font-bold text-slate-950/80">{footer}</p>
      </div>
    </motion.aside>
  );
}

export default AuthShowcasePanel;
