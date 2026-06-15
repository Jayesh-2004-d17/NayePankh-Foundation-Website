/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Check, 
  Linkedin, 
  Twitter, 
  Facebook, 
  Instagram, 
  Send, 
  Sparkles,
  Navigation,
  MessageSquare
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Contact() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSent, setIsSent] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) newErrors.fullName = "Full name is required";
    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please specify a valid email address";
    }
    if (!subject.trim()) newErrors.subject = "Subject header is required";
    if (!message.trim()) {
      newErrors.message = "Message text is required";
    } else if (message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    const randomTicket = "NP-TCK-" + Math.floor(10000 + Math.random() * 90000);
    setTicketId(randomTicket);
    setIsSent(true);

    // Clear form
    setFullName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div id="contact-page-root" className="pt-24 pb-20 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-300">
      
      {/* Title Segment Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold font-mono text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/40 px-3 py-1 rounded-full border border-teal-100 dark:border-teal-900/40">
            Contact Support
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-sans text-slate-900 dark:text-white leading-tight">
            We are Here to Guide You
          </h1>
          <p className="text-slate-550 dark:text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Have questions about candidate listings, corporate CSR funding models, custom workshops, or certificate verification queries? Reach our team cells directly.
          </p>
        </div>
      </section>

      {/* Primary Coordinates Upper Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Column - Form Card */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-205/60 dark:border-slate-800/60 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {!isSent ? (
                <form onSubmit={handleSubmit} id="contact-form-block" className="space-y-5">
                  <div className="flex items-center space-x-2 text-teal-600 dark:text-teal-400 mb-2">
                    <MessageSquare className="w-5 h-5 text-teal-600" />
                    <h2 className="text-lg font-bold font-sans text-slate-800 dark:text-slate-100">
                      Discourse Custom Inquiry Message
                    </h2>
                  </div>

                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rachel Roy"
                      className={`w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border ${
                        errors.fullName ? "border-rose-505" : "border-slate-200 dark:border-slate-800 focus:border-teal-500"
                      } text-slate-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-teal-500/10`}
                    />
                    {errors.fullName && <p className="text-rose-500 text-xs mt-1">{errors.fullName}</p>}
                  </div>

                  {/* Email & Subject */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@email.com"
                        className={`w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border ${
                          errors.email ? "border-rose-505" : "border-slate-200 dark:border-slate-800 focus:border-teal-500"
                        } text-slate-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-teal-500/10`}
                      />
                      {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">
                        Subject Query *
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. CSR Sponsor model"
                        className={`w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border ${
                          errors.subject ? "border-rose-505" : "border-slate-200 dark:border-slate-800 focus:border-teal-500"
                        } text-slate-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-teal-500/10`}
                      />
                      {errors.subject && <p className="text-rose-500 text-xs mt-1">{errors.subject}</p>}
                    </div>
                  </div>

                  {/* Message body */}
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">
                      Context / Details *
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={5}
                      placeholder="Write your primary support questions, partnership coordinates, or certificate queries..."
                      className={`w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border ${
                        errors.message ? "border-rose-505" : "border-slate-200 dark:border-slate-800 focus:border-teal-500"
                      } text-slate-850 dark:text-white focus:outline-none`}
                    />
                    {errors.message && <p className="text-rose-500 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm flex items-center justify-center space-x-2 shadow-md cursor-pointer transition-all duration-200 self-end"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-10 space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8 font-black" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold font-sans text-slate-900 dark:text-white">Inquiry Forwarded</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                      Thank you for contacting NayePankh Foundation. Your queries have been pushed to our operations deck.
                    </p>
                  </div>

                  <div className="p-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-205/60 dark:border-slate-850 max-w-sm mx-auto space-y-2 text-xs sm:text-sm font-mono text-left">
                    <div className="flex justify-between border-b border-slate-100 dark:border-slate-900 pb-2">
                      <span className="text-slate-400">Request ID:</span>
                      <span className="font-bold text-teal-600 dark:text-teal-400">{ticketId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Response timeframe:</span>
                      <span className="text-slate-700 dark:text-slate-300 font-semibold">24-36 Business Hours</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsSent(false)}
                    className="px-6 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-705 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-850"
                  >
                    Dispatch Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column - Coordinates info */}
          <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden">
            {/* Soft backdrop shine */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl" />

            <div className="space-y-6 relative z-10">
              <div>
                <span className="text-xs font-extrabold font-mono text-teal-400 uppercase tracking-widest">
                  Official Details
                </span>
                <h3 className="text-2xl font-bold font-sans mt-1">NayePankh Secretariat</h3>
              </div>

              <div className="space-y-5">
                
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white/5 rounded-xl text-teal-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-sm text-slate-300">HQ Secretariat Address</h5>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                      Sector 15, Vasundhara, Ghaziabad, Uttar Pradesh, 201012, India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white/5 rounded-xl text-teal-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-sm text-slate-300">Registered Help Contact</h5>
                    <p className="text-xs sm:text-sm text-slate-405 mt-1">
                      +91 84483 31821
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-white/5 rounded-xl text-teal-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-sm text-slate-300">General Support Inbox</h5>
                    <p className="text-xs sm:text-sm text-slate-420 mt-1 hover:text-teal-400 transition-colors">
                      <a href="mailto:support@nayepankh.org">support@nayepankh.org</a>
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Channels channels */}
            <div className="pt-8 border-t border-white/10 mt-6 relative z-10">
              <span className="text-[10px] font-bold font-mono tracking-widest text-slate-400 uppercase block mb-3.5">
                Join our Global Networks
              </span>
              <div className="flex items-center space-x-3">
                <a href="#" className="p-2.5 rounded-xl bg-white/5 hover:bg-teal-600 hover:text-white text-slate-400 transition-all duration-200" aria-label="LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="p-2.5 rounded-xl bg-white/5 hover:bg-teal-600 hover:text-white text-slate-400 transition-all duration-200" aria-label="Twitter">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="p-2.5 rounded-xl bg-white/5 hover:bg-teal-600 hover:text-white text-slate-400 transition-all duration-200" aria-label="Instagram">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="p-2.5 rounded-xl bg-white/5 hover:bg-teal-600 hover:text-white text-slate-400 transition-all duration-200" aria-label="Facebook">
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. CUSTOM RESPONSIVE MAP CANVAS PLACEHOLDER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10" id="maps-placeholder-root">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-205/60 dark:border-slate-800/60 overflow-hidden space-y-4">
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <Navigation className="w-5 h-5 text-teal-600 dark:text-teal-400 animate-bounce" />
              <div>
                <h3 className="font-bold text-slate-850 dark:text-slate-100 text-sm sm:text-base font-sans">
                  HQ Location Coordinates & Transit Paths
                </h3>
                <p className="text-[10px] sm:text-xs text-slate-400">
                  Interactive representation of Sector 15 Vasundhara Area
                </p>
              </div>
            </div>
            
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center space-x-1"
            >
              <span>Launch Google Maps</span>
              <span>↗</span>
            </a>
          </div>

          {/* Map Vector Mock Layout Canvas canvas */}
          <div className="h-72 w-full rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800 relative overflow-hidden map-grid flex items-center justify-center">
            
            {/* Grid Line Visual Paths */}
            <div className="absolute top-[35%] left-0 right-0 h-4 bg-slate-200/60 dark:bg-slate-900/40 rotate-1" />
            <div className="absolute top-0 bottom-0 left-[60%] w-6 bg-slate-200/60 dark:bg-slate-900/45 -rotate-2" />
            <div className="absolute top-[65%] left-0 right-0 h-3 bg-slate-200/40 dark:bg-slate-900/30" />
            <div className="absolute top-0 bottom-0 left-[25%] w-4 bg-slate-205/50 dark:bg-slate-900/25" />
            
            {/* Mock Landmarks */}
            <div className="absolute top-10 left-[15%] text-[9px] font-bold font-mono text-slate-400 uppercase tracking-widest bg-white/70 dark:bg-slate-900/70 p-1.5 rounded-md border border-slate-200/30">
              Sector 12 Gardens
            </div>
            <div className="absolute bottom-[20%] right-[30%] text-[9px] font-bold font-mono text-slate-400 uppercase tracking-widest bg-white/70 dark:bg-slate-900/70 p-1.5 rounded-md border border-slate-200/30">
              Vasundhara Plaza
            </div>

            {/* Simulated Pinned Point Marker */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [1, 1.15, 1], opacity: 1 }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="relative z-10"
            >
              {/* Pulsing radar */}
              <div className="absolute -inset-4 rounded-full bg-teal-500/20 animate-ping" />
              <div className="absolute -inset-8 rounded-full bg-indigo-500/10 animate-ping [animation-delay:0.5s]" />

              {/* Pin design */}
              <div className="px-4 py-2 bg-gradient-to-r from-teal-600 to-indigo-600 text-white rounded-2xl shadow-xl flex items-center space-x-2 border-2 border-white relative">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                <div className="text-[10px] sm:text-xs font-bold leading-none font-sans whitespace-nowrap">
                  NayePankh Foundation HQ
                </div>
              </div>
            </motion.div>

          </div>

        </div>
      </section>

    </div>
  );
}
