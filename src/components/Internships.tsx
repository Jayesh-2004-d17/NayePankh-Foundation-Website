/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, MapPin, Calendar, Clock, Award, X, Check, Heart, HelpCircle, Briefcase, FileCode, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { internshipsData } from "../data/ngoData";
import { Internship } from "../types";

export default function Internships() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedInternship, setSelectedInternship] = useState<Internship | null>(null);
  const [applyInternship, setApplyInternship] = useState<Internship | null>(null);

  // Application form states
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [college, setCollege] = useState("");
  const [gradYear, setGradYear] = useState("");
  const [resumeLink, setResumeLink] = useState("");
  const [sop, setSop] = useState("");
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [appId, setAppId] = useState("");

  const categories = ["All", "Technology", "Marketing", "Design", "Writing", "Social Work"];

  const filteredInternships = internshipsData.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) ||
                          item.description.toLowerCase().includes(search.toLowerCase()) ||
                          item.requirements.some(r => r.toLowerCase().includes(search.toLowerCase()));
    
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleApplyClick = (internship: Internship, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent card expand
    setApplyInternship(internship);
    setIsSubmitted(false);
    setErrors({});
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) newErrors.fullName = "Full name is required";
    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please input a valid email structure";
    }
    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(phone.replace(/\D/g, ""))) {
      newErrors.phone = "Provide a valid 10-digit phone number";
    }
    if (!college.trim()) newErrors.college = "College/Institute name is required";
    if (!gradYear) newErrors.gradYear = "Expected graduation year is required";
    if (!resumeLink.trim()) {
      newErrors.resumeLink = "Resume drive/document URL is required";
    } else if (!resumeLink.startsWith("http://") && !resumeLink.startsWith("https://")) {
      newErrors.resumeLink = "Must supply a valid URL link (starting with http/https)";
    }
    if (!sop.trim()) {
      newErrors.sop = "A brief Statement of Purpose is required";
    } else if (sop.trim().length < 20) {
      newErrors.sop = "SOP must be at least 20 characters long";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Success Simulation
    const randomId = "NP-INT-" + Math.floor(100000 + Math.random() * 900000);
    setAppId(randomId);
    setIsSubmitted(true);
    
    // Clear form
    setFullName("");
    setEmail("");
    setPhone("");
    setCollege("");
    setGradYear("");
    setResumeLink("");
    setSop("");
    setErrors({});
  };

  return (
    <div id="internships-page-root" className="pt-24 pb-20 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-300">
      
      {/* Upper Title Segment */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold font-mono text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/40 px-3 py-1 rounded-full border border-teal-100 dark:border-teal-900/40">
            Professional Wings
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-sans text-slate-900 dark:text-white">
            NayePankh Internship Portal
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Build hands-on experience by completing verified structural goals. All internships are remote, cost-free, part-time, and accompanied by industrial references.
          </p>
        </div>
      </section>

      {/* Search & Selection Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between bg-white dark:bg-slate-900 p-4.5 rounded-2xl shadow-sm border border-slate-200/50 dark:border-slate-800/50 mb-10">
          
          {/* Search Box */}
          <div className="relative w-full lg:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by title, category, requirements..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 focus:outline-none focus:border-teal-500 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 transition-colors"
            />
          </div>

          {/* Filtering Categories */}
          <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto w-full lg:w-auto py-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-xl shrink-0 transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-teal-600 text-white shadow-sm shadow-teal-500/10"
                    : "bg-slate-50 hover:bg-slate-100 text-slate-600 dark:bg-slate-950 dark:hover:bg-slate-800 dark:text-slate-350"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Internships Grid List */}
        {filteredInternships.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredInternships.map((internship, idx) => (
              <motion.div
                key={internship.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => setSelectedInternship(internship)}
                className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-teal-500/40 dark:hover:border-teal-500/40 cursor-pointer group flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 text-xs font-bold rounded-lg bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-400 font-mono">
                      {internship.category}
                    </span>
                    <span className="flex items-center text-xs font-mono text-slate-450 dark:text-slate-400 font-medium">
                      <Clock className="w-3.5 h-3.5 mr-1 text-slate-400" />
                      {internship.duration}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 leading-snug font-sans group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                    {internship.title}
                  </h3>

                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3 mb-4">
                    {internship.description}
                  </p>

                  <div className="space-y-2 mb-6 border-t border-slate-105 dark:border-slate-850 pt-4">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono mb-2">
                      Key Perks Includes:
                    </p>
                    {internship.perks.slice(0, 3).map((perk, pIdx) => (
                      <div key={pIdx} className="flex items-center space-x-2 text-xs text-slate-600 dark:text-slate-350">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setSelectedInternship(internship)}
                    className="flex-1 text-center py-2.5 rounded-xl border border-slate-200 dark:border-slate-750 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                  >
                    View Criteria
                  </button>
                  <button
                    onClick={(e) => handleApplyClick(internship, e)}
                    className="flex-1 text-center py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs sm:text-sm font-medium shadow-sm transition-colors cursor-pointer"
                  >
                    Apply Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl max-w-lg mx-auto p-8 space-y-4 shadow-sm">
            <div className="w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-950 text-slate-400 flex items-center justify-center mx-auto">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No Matching Positions Found</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              We couldn't locate any internships matching "{search}" in "{selectedCategory}". Try adjusting your keywords or browse all categories.
            </p>
            <button
              onClick={() => { setSearch(""); setSelectedCategory("All"); }}
              className="text-sm font-semibold text-teal-600 dark:text-teal-400 hover:underline cursor-pointer"
            >
              Reset Search Filter
            </button>
          </div>
        )}
      </section>

      {/* 2. SPECIFIC INTERNSHIP DETAIL MODAL MODAL */}
      <AnimatePresence>
        {selectedInternship && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[85vh] flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-start dark:bg-slate-900/60 ">
                <div>
                  <span className="px-2.5 py-0.5 text-xs font-bold rounded-md bg-teal-100/50 dark:bg-teal-950 text-teal-800 dark:text-teal-400">
                    {selectedInternship.category}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black font-sans text-slate-900 dark:text-white mt-2 leading-tight">
                    {selectedInternship.title}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedInternship(null)}
                  className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable details Body */}
              <div className="p-6 overflow-y-auto space-y-6 text-slate-700 dark:text-slate-300">
                
                {/* Details Pills */}
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-100 dark:border-slate-800 font-mono text-xs sm:text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-teal-500" />
                    <span>Duration: <strong>{selectedInternship.duration}</strong></span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-indigo-500" />
                    <span>Format: <strong>{selectedInternship.type}</strong></span>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-sm sm:text-base">Role Overview</h4>
                  <p className="text-sm text-slate-650 dark:text-slate-350 leading-relaxed">
                    {selectedInternship.description}
                  </p>
                </div>

                {/* Responsibilities */}
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2.5 text-sm sm:text-base">Primary Goals & Responsibilities</h4>
                  <ul className="space-y-2">
                    {selectedInternship.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start text-xs sm:text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0 mt-2 mr-2.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Requirements */}
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2.5 text-sm sm:text-base">Selection Requirements</h4>
                  <ul className="space-y-2">
                    {selectedInternship.requirements.map((req, qIdx) => (
                      <li key={qIdx} className="flex items-start text-xs sm:text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0 mt-2 mr-2.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Perks list expanded */}
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2 text-sm sm:text-base">Alumni Perks & Recognition</h4>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {selectedInternship.perks.map((per, pIdx) => (
                      <span key={pIdx} className="px-3 py-1 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-450 border border-amber-100/60 dark:border-amber-900/40 text-xs font-semibold rounded-lg">
                        {per}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Apply bar footer */}
              <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-end space-x-3">
                <button
                  onClick={() => setSelectedInternship(null)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs sm:text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={(e) => {
                    const inst = selectedInternship;
                    setSelectedInternship(null);
                    setApplyInternship(inst);
                  }}
                  className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs sm:text-sm font-semibold shadow-md transition-colors cursor-pointer"
                >
                  Apply For Position
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. APPLICATION FORM MODAL FOR INTERNSHIP */}
      <AnimatePresence>
        {applyInternship && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-slate-900 w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-850 my-8 flex flex-col"
            >
              
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center dark:bg-slate-900/60">
                <div>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest font-mono">
                    Candidate Application
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-tight mt-0.5">
                    Applying: <span className="text-teal-600 dark:text-teal-400">{applyInternship.title}</span>
                  </h2>
                </div>
                <button
                  onClick={() => setApplyInternship(null)}
                  className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 text-slate-400 hover:text-slate-600 hover:bg-slate-150 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Content body */}
              <div className="p-6 overflow-y-auto max-h-[70vh]">
                
                {!isSubmitted ? (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        className={`w-full px-4 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border ${
                          errors.fullName ? "border-rose-500" : "border-slate-250 dark:border-slate-800 focus:border-teal-500"
                        } text-slate-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-teal-500/20`}
                      />
                      {errors.fullName && <p className="text-rose-500 text-xs mt-1">{errors.fullName}</p>}
                    </div>

                    {/* Email & Phone grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                          Personal Email *
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="john@example.com"
                          className={`w-full px-4 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border ${
                            errors.email ? "border-rose-500" : "border-slate-250 dark:border-slate-800 focus:border-teal-500"
                          } text-slate-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-teal-500/20`}
                        />
                        {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                          Contact Number *
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. 9876543210"
                          className={`w-full px-4 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border ${
                            errors.phone ? "border-rose-500" : "border-slate-250 dark:border-slate-800 focus:border-teal-500"
                          } text-slate-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-teal-500/20`}
                        />
                        {errors.phone && <p className="text-rose-500 text-xs mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* College & Grad Year grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                          College / Institute *
                        </label>
                        <input
                          type="text"
                          value={college}
                          onChange={(e) => setCollege(e.target.value)}
                          placeholder="A.B.V. Engineering College"
                          className={`w-full px-4 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border ${
                            errors.college ? "border-rose-500" : "border-slate-250 dark:border-slate-800 focus:border-teal-500"
                          } text-slate-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-teal-500/20`}
                        />
                        {errors.college && <p className="text-rose-500 text-xs mt-1">{errors.college}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                          Grad Year *
                        </label>
                        <select
                          value={gradYear}
                          onChange={(e) => setGradYear(e.target.value)}
                          className={`w-full px-4 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border ${
                            errors.gradYear ? "border-rose-500" : "border-slate-250 dark:border-slate-800 focus:border-teal-500"
                          } text-slate-850 dark:text-white focus:outline-none`}
                        >
                          <option value="">Select</option>
                          <option value="2026">2026</option>
                          <option value="2027">2027</option>
                          <option value="2028">2028</option>
                          <option value="2029">2029</option>
                          <option value="2030">2030</option>
                        </select>
                        {errors.gradYear && <p className="text-rose-500 text-xs mt-1">{errors.gradYear}</p>}
                      </div>
                    </div>

                    {/* Resume Upload/Drive Link */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                          Resume Document Link *
                        </label>
                        <span className="text-[10px] text-slate-400">(Google Drive, PDF link, etc.)</span>
                      </div>
                      <input
                        type="url"
                        value={resumeLink}
                        onChange={(e) => setResumeLink(e.target.value)}
                        placeholder="https://drive.google.com/file/..."
                        className={`w-full px-4 py-2 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border ${
                          errors.resumeLink ? "border-rose-500" : "border-slate-250 dark:border-slate-800 focus:border-teal-500"
                        } text-slate-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-teal-500/20`}
                      />
                      {errors.resumeLink && <p className="text-rose-500 text-xs mt-1">{errors.resumeLink}</p>}
                    </div>

                    {/* Statement of purpose */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                        Why do you want to intern at NayePankh? *
                      </label>
                      <textarea
                        value={sop}
                        onChange={(e) => setSop(e.target.value)}
                        rows={4}
                        placeholder="Please write a brief statement on what you expect to learn and contribute here..."
                        className={`w-full px-4 py-3 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border ${
                          errors.sop ? "border-rose-500" : "border-slate-250 dark:border-slate-800 focus:border-teal-500"
                        } text-slate-850 dark:text-white focus:outline-none`}
                      />
                      {errors.sop && <p className="text-rose-500 text-xs mt-1">{errors.sop}</p>}
                    </div>

                    <div className="flex items-center space-x-2.5 pt-2 text-xs text-slate-500">
                      <input type="checkbox" required className="rounded accent-teal-600 cursor-pointer" id="agree-terms" />
                      <label htmlFor="agree-terms" className="cursor-pointer">
                        I pledge that all data provided are authentic and I can allocate 12-15 hours/week for the assigned tasks.
                      </label>
                    </div>

                    {/* Buttons */}
                    <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => setApplyInternship(null)}
                        className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold shadow-md transition-colors cursor-pointer"
                      >
                        Submit Application
                      </button>
                    </div>

                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-10 h-10 animate-pulse" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-sans">
                        Application Active!
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                        Thank you for applying to NayePankh Foundation! Your profile has been queued for human evaluation.
                      </p>
                    </div>

                    <div className="p-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200/40 dark:border-slate-800/40 max-w-sm mx-auto space-y-3 font-mono text-xs sm:text-sm">
                      <div className="flex justify-between border-b border-slate-100 dark:border-slate-900 pb-2">
                        <span className="text-slate-400">Position Path:</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-300">{applyInternship.title}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-100 dark:border-slate-900 pb-2">
                        <span className="text-slate-400">Application ID:</span>
                        <span className="font-bold text-teal-600 dark:text-teal-400">{appId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Queue Status:</span>
                        <span className="px-2 py-0.5 rounded text-[10px] bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 font-bold">
                          PENDING REVIEW
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
                      A copy of your registration voucher has been mock-dispatched to <strong>{email}</strong>. Our HR mentors will communicate with you in next 4 days.
                    </p>

                    <button
                      onClick={() => setApplyInternship(null)}
                      className="w-full max-w-xs py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-705 text-white text-sm font-medium tracking-wide transition-colors cursor-pointer"
                    >
                      Return to Portal
                    </button>
                  </motion.div>
                )}

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
