/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Feather, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Twitter, 
  Facebook, 
  Instagram, 
  ChevronRight, 
  Send,
  CheckCircle2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Please input an email address.");
      return;
    }
    
    // Simple email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please provide a valid email form.");
      return;
    }

    // Success
    setIsSubscribed(true);
    setEmail("");
    
    // Auto-reset state after 4 seconds
    setTimeout(() => {
      setIsSubscribed(false);
    }, 4000);
  };

  const handleQuickLink = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-slate-900 border-t border-slate-800 text-slate-300">
      
      {/* Upper Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Col */}
          <div id="footer-col-brand" className="space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleQuickLink("home")}>
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-teal-500 to-indigo-500 text-white shadow-md shadow-teal-500/10">
                <Feather className="w-4.5 h-4.5" />
              </div>
              <span className="text-xl font-bold font-sans tracking-tight text-white">
                Naye<span className="text-teal-400">Pankh</span>
              </span>
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed">
              NayePankh Foundation is a registered, youth-led NGO striving to bridge the skill gap in under-resourced students, coordinate volunteer social relief programs, and lead societal upliftment across multiple states.
            </p>
            
            <div className="flex items-center space-x-3 pt-2">
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-teal-600 hover:text-white text-slate-400 transition-all duration-200" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-teal-600 hover:text-white text-slate-400 transition-all duration-200" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-teal-600 hover:text-white text-slate-400 transition-all duration-200" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-teal-600 hover:text-white text-slate-400 transition-all duration-200" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Col */}
          <div id="footer-col-links" className="space-y-4">
            <h3 className="text-white font-semibold text-base tracking-wide uppercase font-mono border-b border-slate-800 pb-2">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              {[
                { label: "Home Base", page: "home" },
                { label: "About Our Cause", page: "about" },
                { label: "Internships Programs", page: "internships" },
                { label: "Volunteer Registration", page: "volunteer" },
                { label: "Contact Us Support", page: "contact" }
              ].map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleQuickLink(link.page)}
                    className="flex items-center hover:text-teal-400 transition-colors duration-150 py-1 cursor-pointer group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 mr-1 text-slate-600 group-hover:text-teal-400 transition-transform group-hover:translate-x-0.5" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Col */}
          <div id="footer-col-contact" className="space-y-4">
            <h3 className="text-white font-semibold text-base tracking-wide uppercase font-mono border-b border-slate-800 pb-2">
              Contact Desk
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-5 h-5 text-teal-500 shrink-0 mt-0.5" />
                <span>Sector 15, Vasundhara, Ghaziabad, Uttar Pradesh, 201012</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-teal-500 shrink-0" />
                <span>+91 84483 31821</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-teal-500 shrink-0" />
                <a href="mailto:support@nayepankh.org" className="hover:text-teal-400 transition-colors">
                  support@nayepankh.org
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Newsletter */}
          <div id="footer-col-newsletter" className="space-y-4">
            <h3 className="text-white font-semibold text-base tracking-wide uppercase font-mono border-b border-slate-800 pb-2">
              Monthly Newsletter
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Stay updated on active drives, list results, and monthly skill training opportunities.
            </p>
            
            <form onSubmit={handleSubscribe} className="space-y-2 mt-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="name@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 pr-10 rounded-xl bg-slate-800 border border-slate-700/60 focus:outline-none focus:border-teal-500 text-sm text-white placeholder:text-slate-500 transition-colors duration-200"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3.5 bg-teal-600 hover:bg-teal-500 text-white rounded-lg transition-colors cursor-pointer flex items-center justify-center"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              
              <AnimatePresence mode="wait">
                {error && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-xs text-rose-400"
                  >
                    {error}
                  </motion.p>
                )}
                {isSubscribed && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center space-x-1.5 text-emerald-400 text-xs py-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Fantastic! You have subscribed.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-slate-950 py-6 border-t border-slate-800/65">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>© {currentYear} NayePankh Foundation. All Rights Reserved. ISO 9001:2015 Certified NGO.</p>
          <div className="flex space-x-4 mt-3 sm:mt-0">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Tax Benefits (80G)</a>
          </div>
        </div>
      </div>
      
    </footer>
  );
}
