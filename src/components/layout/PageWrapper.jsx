import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function PageWrapper({ children }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: reduced ? 0 : 6 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
      exit={{ opacity: 0, y: reduced ? 0 : -4, transition: { duration: 0.12, ease: "easeIn" } }}
      className="min-h-[calc(100vh-48px)] w-full"
    >
      {children}
    </motion.div>
  );
}
