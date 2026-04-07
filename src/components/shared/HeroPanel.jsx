import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Workflow } from 'lucide-react';

const highlights = [
  {
    icon: ShieldCheck,
    title: 'Smart Validation',
    description: 'Real-time validation using Zod for accurate feedback.',
  },
  {
    icon: Workflow,
    title: 'Production Structure',
    description: 'Reusable components and scalable architecture.',
  },
  {
    icon: Sparkles,
    title: 'Polished Experience',
    description: 'Responsive design with modern UI interactions.',
  },
];

function HeroPanel() {
  return (
    // Kept as a reusable showcase section in case the layout expands again later.
    <section className="text-white">
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="mx-auto max-w-xl lg:mx-0"
      >
        <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold tracking-wide text-cyan-100">
          Frontend Technical Evaluation
        </span>
        <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
          Responsive Authentication UI with proper validation and clean architecture.
        </h1>
        <p className="mt-5 max-w-lg text-base leading-8 text-slate-200 sm:text-lg">
          Responsive design with smooth interactions, ensuring a consistent and engaging user
          experience across devices.
        </p>

        <div className="mt-8 grid gap-4 sm:mt-10">
          {/* Staggered cards make the static showcase feel more product-like without overdoing motion. */}
          {highlights.map(({ icon: Icon, title, description }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.18 + index * 0.12, ease: 'easeOut' }}
              className="glass-panel flex gap-4 rounded-3xl border border-white/20 p-5 text-slate-900 shadow-panel"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-cyan-300 shadow-[0_12px_30px_rgba(8,17,31,0.28)]">
                <Icon size={22} />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold">{title}</h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default HeroPanel;
