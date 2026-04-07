import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import { Outlet } from 'react-router-dom';

function AuthLayout() {
  return (
    <Box component="main" className="relative isolate min-h-screen overflow-hidden px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* These layers build the animated backdrop without affecting the form interactions. */}
      <div className="animated-gradient" />
      <div className="gradient-mesh" />
      <div className="starfield starfield-far" />
      <div className="starfield starfield-near" />
      <div className="particle-stream particle-stream-left" />
      <div className="particle-stream particle-stream-right" />
      <div className="glow-orb glow-orb-cyan" />
      <div className="glow-orb glow-orb-coral" />
      <div className="glow-orb glow-orb-violet" />
      <div className="glow-orb glow-orb-gold" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(120deg,rgba(6,16,31,0.58),rgba(8,17,31,0.2))]" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="mx-auto grid min-h-[calc(100vh-3rem)] max-w-7xl items-center"
      >
        {/* Routed auth page content is rendered here. */}
        <Outlet />
      </motion.div>
    </Box>
  );
}

export default AuthLayout;
