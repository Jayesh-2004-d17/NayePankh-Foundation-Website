/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export default function Loader() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="relative flex flex-col items-center">
        {/* Animated Wing-like SVG or glowing spheres */}
        <div className="relative w-24 h-24 mb-6">
          <motion.div
            className="absolute inset-0 border-4 border-teal-500/20 rounded-full"
            style={{ borderTopColor: "#0d9488" }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-2 border-4 border-sky-500/20 rounded-full"
            style={{ borderBottomColor: "#0284c7" }}
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
          
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Minimal wing shape inside loader */}
            <motion.svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-8 h-8 text-teal-600 dark:text-teal-400"
              initial={{ scale: 0.8 }}
              animate={{ scale: [0.8, 1.1, 0.8] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            >
              <path d="M2 12c0-3.3 2.7-6 6-6s6 3 10 3" />
              <path d="M22 12c0-3.3-2.7-6-6-6s-6 3-10 3" />
              <path d="M12 18V6" />
            </motion.svg>
          </div>
        </div>

        {/* Brand Text Loader */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <div className="flex items-center justify-center space-x-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-slate-50 font-sans">
              Naye<span className="text-teal-600 dark:text-teal-400">Pankh</span>
            </h1>
            <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-mono tracking-wide uppercase">
            Giving Wings to Dreams
          </p>
        </motion.div>
      </div>
    </div>
  );
}
