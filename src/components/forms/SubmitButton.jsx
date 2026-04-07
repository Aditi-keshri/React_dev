import { motion } from 'framer-motion';
import { LoaderCircle } from 'lucide-react';

function SubmitButton({ children, disabled, isLoading }) {
  return (
    // The button animation is intentionally subtle so it feels polished, not distracting.
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.985 }}
      whileHover={{ scale: disabled ? 1 : 1.01 }}
      type="submit"
      disabled={disabled}
      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#08111f,#123453)] px-5 py-4 font-semibold text-white shadow-[0_18px_40px_rgba(8,17,31,0.24)] transition hover:shadow-[0_20px_46px_rgba(18,52,83,0.3)] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
    >
      {isLoading ? <LoaderCircle size={18} className="animate-spin" /> : null}
      {isLoading ? 'Please wait...' : children}
    </motion.button>
  );
}

export default SubmitButton;
