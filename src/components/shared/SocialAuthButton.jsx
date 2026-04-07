import { motion } from 'framer-motion';

function SocialAuthButton({ children, onClick, isLoading }) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: isLoading ? 1 : 1.01, y: isLoading ? 0 : -1 }}
      whileTap={{ scale: isLoading ? 1 : 0.99 }}
      onClick={onClick}
      disabled={isLoading}
      className="group flex w-full items-center justify-center gap-3 rounded-2xl border border-white/70 bg-white/75 px-5 py-3.5 text-sm font-semibold text-slate-800 shadow-[0_16px_40px_rgba(8,17,31,0.08)] backdrop-blur-md transition hover:border-slate-200 hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
    >
      {/* Inline SVG keeps the Google button self-contained for the demo app. */}
      <GoogleIcon />
      {isLoading ? 'Connecting...' : children}
    </motion.button>
  );
}

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
      <path
        fill="#EA4335"
        d="M12.24 10.285v3.821h5.445c-.22 1.227-1.529 3.6-5.445 3.6-3.277 0-5.947-2.714-5.947-6.064s2.67-6.064 5.947-6.064c1.864 0 3.11.796 3.824 1.482l2.61-2.537C17.003 2.98 14.87 2 12.24 2 6.967 2 2.69 6.281 2.69 11.642s4.276 9.642 9.55 9.642c5.508 0 9.165-3.875 9.165-9.33 0-.626-.068-1.104-.152-1.669H12.24Z"
      />
      <path
        fill="#34A853"
        d="M2.69 11.642c0 1.732.477 3.352 1.305 4.739l3.805-2.961a5.776 5.776 0 0 1-.68-2.778c0-.969.244-1.879.68-2.778L3.995 4.903A9.547 9.547 0 0 0 2.69 11.642Z"
      />
      <path
        fill="#FBBC05"
        d="M12.24 21.284c2.63 0 4.836-.869 6.447-2.356l-3.128-2.426c-.838.587-1.911 1.004-3.319 1.004-2.857 0-5.277-1.938-6.14-4.539l-3.88 2.998c1.59 3.215 4.88 5.319 9.02 5.319Z"
      />
      <path
        fill="#4285F4"
        d="M18.687 18.928c1.793-1.657 2.718-4.094 2.718-6.974 0-.626-.068-1.104-.152-1.669H12.24v3.821h5.445c-.22 1.227-.919 2.266-1.974 2.974l2.976 2.308Z"
      />
    </svg>
  );
}

export default SocialAuthButton;
