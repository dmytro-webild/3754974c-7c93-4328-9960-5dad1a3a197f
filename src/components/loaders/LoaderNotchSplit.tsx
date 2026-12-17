"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

type LoaderNotchSplitProps = {
  logoSrc?: string;
  brand?: string;
  onComplete?: () => void;
};

export default function LoaderNotchSplit({
  logoSrc = "https://hoffmanbuilder.com/wp-content/uploads/2023/09/H_B_logo_2-removebg-preview.png",
  brand = "Hoffman Builder",
  onComplete,
}: LoaderNotchSplitProps) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduce) {
      setVisible(false);
      onComplete?.();
      return;
    }
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1200);
    return () => clearTimeout(timer);
  }, [reduce, onComplete]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="loader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        aria-hidden="true"
        className="fixed inset-0 z-[100000] flex items-center justify-center bg-background p-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
          className="flex flex-col items-center justify-center gap-4"
        >
          <img
            src={logoSrc}
            alt={brand}
            className="w-[280px] sm:w-[360px] md:w-[420px] h-auto max-h-[140px] sm:max-h-[180px] object-contain drop-shadow-md"
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
