import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { useState } from 'react';

function PasswordField({ id, label, placeholder, error, registration, hint, isValid, inputProps }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <label className="block" htmlFor={id}>
      {/* This mirrors InputField, but adds password visibility and status icons. */}
      <div className="mb-2 flex items-center justify-between text-sm font-bold text-slate-800">
        <span>{label}</span>
        {hint ? <span className="text-xs font-semibold text-slate-500">{hint}</span> : null}
      </div>
      <div
        className={`field-ring flex items-center gap-3 rounded-2xl border bg-white/96 px-4 py-3 transition ${
          error
            ? 'border-rose-300 shadow-[0_0_0_4px_rgba(251,113,133,0.12)]'
            : isValid
              ? 'border-emerald-300 shadow-[0_0_0_4px_rgba(16,185,129,0.12)]'
              : 'border-white/60 focus-within:border-cyan-300 focus-within:shadow-[0_0_0_4px_rgba(34,211,238,0.12)]'
        }`}
      >
        <LockKeyhole size={18} className="text-slate-500" />
        <input
          id={id}
          type={isVisible ? 'text' : 'password'}
          placeholder={placeholder}
          className="w-full border-none bg-transparent text-sm font-semibold text-slate-950 outline-none placeholder:text-slate-500"
          {...registration}
          {...inputProps}
        />
        {error ? <AlertCircle size={18} className="text-rose-400" /> : null}
        {!error && isValid ? <CheckCircle2 size={18} className="text-emerald-500" /> : null}
        <button
          type="button"
          className="rounded-full p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          onClick={() => setIsVisible((current) => !current)}
          aria-label={isVisible ? 'Hide password' : 'Show password'}
        >
          {isVisible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
      <div className="mt-2 min-h-5 text-sm">
        <AnimatePresence mode="wait">
          {error?.message ? (
            <motion.div
              key={error.message}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="text-rose-500"
            >
              {error.message}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </label>
  );
}

export default PasswordField;
