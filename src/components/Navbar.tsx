/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";
import { Menu, X, Feather, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll effect for subtle glassmorphism header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "About Us", id: "about" },
    { name: "Internships", id: "internships" },
    { name: "Volunteer", id: "volunteer" },
    { name: "Contact", id: "contact" },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
    // Smooth scroll to top of viewport
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 dark:bg-slate-950/90 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-800/50 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand Brand */}
          <div
            onClick={() => handleLinkClick("home")}
            id="navbar-logo"
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-600 text-white shadow-md shadow-teal-500/10 group-hover:shadow-teal-500/20 transition-all duration-200">
              <Feather className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <div>
              <span className="text-xl font-bold font-sans tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-1">
                Naye<span className="text-teal-600 dark:text-teal-400">Pankh</span>
              </span>
              <p className="text-[9px] text-slate-500 dark:text-slate-400 font-mono tracking-widest uppercase -mt-1">
                Foundation
              </p>
            </div>
          </div>

          {/* Desktop Links Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-teal-600 dark:text-teal-400 font-semibold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-slate-100 dark:hover:bg-slate-900"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-gradient-to-r from-teal-500 to-indigo-500 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Action Zone: Theme + Quick Join CTA + Hamburger */}
          <div className="flex items-center space-x-2">
            <div id="desktop-theme-wrapper" className="flex items-center">
              <ThemeToggle />
            </div>

            {/* Quick CTA - Desktop */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleLinkClick("volunteer")}
              id="navbar-cta-btn"
              className="hidden md:flex items-center space-x-1 px-4.5 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-700 hover:to-sky-700 text-white text-sm font-medium shadow-sm cursor-pointer transition-all duration-200"
            >
              <span>Join Us</span>
              <Sparkles className="w-3.5 h-3.5" />
            </motion.button>

            {/* Mobile Hamburger Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="navbar-mobile-toggle"
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-slate-100 dark:hover:bg-slate-900 md:hidden transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            id="mobile-nav-panel"
            className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-200/70 dark:border-slate-800/70 overflow-hidden shadow-lg"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => {
                const isActive = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    id={`mobile-nav-link-${link.id}`}
                    onClick={() => handleLinkClick(link.id)}
                    className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      isActive
                        ? "bg-slate-50 dark:bg-slate-900 text-teal-600 dark:text-teal-400 border-l-4 border-teal-500 font-semibold"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-300 dark:hover:text-slate-150 dark:hover:bg-slate-900"
                    }`}
                  >
                    {link.name}
                  </button>
                );
              })}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-3">
                <button
                  onClick={() => handleLinkClick("volunteer")}
                  id="mobile-nav-cta-btn"
                  className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-teal-600 to-sky-600 text-white font-medium shadow-md flex items-center justify-center space-x-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Become a Volunteer</span>
                </button>
                <button
                  onClick={() => handleLinkClick("internships")}
                  className="w-full text-center py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-50 dark:hover:bg-slate-900"
                >
                  Apply For Internships
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </nav>
  );
}
