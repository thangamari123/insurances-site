import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import logo from "../assets/logo (2).png";

export function AppPreloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate app loading/initialization time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center"
        >
          {/* Logo Animation */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <img src={logo} alt="Trust Insurances Logo" className="h-16 md:h-24 w-auto drop-shadow-2xl" />
          </motion.div>

          {/* iOS Style Loading Spinner */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="size-8 md:size-10 border-4 border-slate-100 border-t-blue-600 rounded-full animate-spin"></div>
            <span className="text-sm md:text-base font-semibold text-slate-400 tracking-widest uppercase">Loading...</span>
          </motion.div>

          {/* Version/Footer at bottom of splash screen */}
          <div className="absolute bottom-10 md:bottom-12 text-[10px] md:text-xs text-slate-400 font-medium">
            Trust Insurances v1.0
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AppPreloader;
