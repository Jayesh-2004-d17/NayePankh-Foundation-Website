/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Check, ArrowRight, ArrowLeft, Heart, Sparkles, User, Info, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function RegisterVolunteer() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [volunteerId, setVolunteerId] = useState("");

  // Form Fields States
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [skillsSelected, setSkillsSelected] = useState<string[]>([]);
  const [availability, setAvailability] = useState("");
  const [stateRegion, setStateRegion] = useState("");
  const [motivation, setMotivation] = useState("");
  
  const [errors, setErrors] = useState<Record<string, string>>({});

  const skillsList = [
    "Food Distribution Team",
    "Creative Teaching Camps",
    "Digital Campaign Coordinating",
    "Field Relief Operations",
    "Creative Arts & Sports Help",
    "Content/Writing Advocacy",
    "Blood Donation Logistics",
    "Environment & Tree Drills"
  ];

  const handleSkillToggle = (skill: string) => {
    if (skillsSelected.includes(skill)) {
      setSkillsSelected(skillsSelected.filter(s => s !== skill));
    } else {
      setSkillsSelected([...skillsSelected, skill]);
    }
  };

  const handleNextStep = () => {
    const stepErrors: Record<string, string> = {};

    if (currentStep === 1) {
      if (!fullName.trim()) stepErrors.fullName = "Full name is required";
      if (!email.trim()) {
        stepErrors.email = "Email address is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        stepErrors.email = "Enter a valid email structure";
      }
      if (!phone.trim()) {
        stepErrors.phone = "Phone number is required";
      } else if (!/^\d{10}$/.test(phone.replace(/\D/g, ""))) {
        stepErrors.phone = "Introduce a valid 10-digit mobile number";
      }
    }

    if (currentStep === 2) {
      if (skillsSelected.length === 0) {
        stepErrors.skills = "Please select at least one team of interest";
      }
      if (!availability) {
        stepErrors.availability = "Availability hours selection is required";
      }
      if (!stateRegion) {
        stepErrors.stateRegion = "State / region location is required";
      }
    }

    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }

    setErrors({});
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    setErrors({});
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!motivation.trim() || motivation.length < 15) {
      setErrors({ motivation: "Please write a slightly longer statement explaining your motivation (min 15 characters)." });
      return;
    }

    setErrors({});
    // Success simulation
    const randomVId = "NP-VOL-" + Math.floor(1000 + Math.random() * 9000);
    setVolunteerId(randomVId);
    setIsSubmitted(true);
  };

  return (
    <div id="volunteer-page-root" className="pt-24 pb-20 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 min-h-screen transition-colors duration-300">
      
      {/* Visual Title Screen Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold font-mono text-teal-600 dark:text-teal-400 uppercase tracking-widest bg-teal-50 dark:bg-teal-950/40 px-3 py-1 rounded-full border border-teal-100 dark:border-teal-900/40">
              Community Change
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-sans text-slate-900 dark:text-white leading-tight">
              Become a Registered <span className="text-gradient">Changemaker</span>
            </h1>
            <p className="text-slate-500 dark:text-slate-405 leading-relaxed text-sm sm:text-base">
              Join NayePankh's active network of over 850 volunteers. Whether coordinating feeding drives locally, or contributing digital design assets online, your small action triggers massive circles of hope.
            </p>
            <div className="space-y-3 pt-2">
              {[
                "No participation charges or mandatory fees ever.",
                "Receive a certified Regional Volunteering Badge.",
                "Flexible active times aligned to your schedule."
              ].map((point, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs sm:text-sm text-slate-650 dark:text-slate-300">
                  <Check className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form Side Visual Column */}
          <div className="lg:col-span-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-md border border-slate-200/50 dark:border-slate-800/50 relative overflow-hidden">
              
              {!isSubmitted ? (
                <div>
                  {/* Progress Tracker Tracker */}
                  <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100 dark:border-slate-800">
                    {[1, 2, 3].map((step) => (
                      <div key={step} className="flex items-center space-x-2">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs font-sans transition-all duration-300 ${
                            currentStep === step
                              ? "bg-teal-600 text-white shadow-md shadow-teal-500/15"
                              : currentStep > step
                              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                              : "bg-slate-100 text-slate-400 dark:bg-slate-950 dark:text-slate-600"
                          }`}
                        >
                          {currentStep > step ? <Check className="w-4 h-4" /> : step}
                        </div>
                        <span
                          className={`hidden sm:inline text-xs font-semibold uppercase tracking-wider ${
                            currentStep === step ? "text-slate-800 dark:text-slate-100" : "text-slate-400"
                          }`}
                        >
                          {step === 1 ? "Profile" : step === 2 ? "Interests" : "Motivation"}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* STEP 1: Personal Coordinates coordinates */}
                  {currentStep === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                      <h3 className="text-base font-bold text-slate-800 dark:text-slate-150 flex items-center gap-2 mb-4 font-sans">
                        <User className="w-4.5 h-4.5 text-teal-600" />
                        Enter Your Personal Coordinates
                      </h3>

                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name"
                          className={`w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border ${
                            errors.fullName ? "border-rose-500" : "border-slate-205 dark:border-slate-800 focus:border-teal-500"
                          } text-slate-850 dark:text-slate-100 focus:outline-none`}
                        />
                        {errors.fullName && <p className="text-rose-500 text-xs mt-1">{errors.fullName}</p>}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">
                            Email Desk *
                          </label>
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@email.com"
                            className={`w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border ${
                              errors.email ? "border-rose-500" : "border-slate-205 dark:border-slate-800 focus:border-teal-500"
                            } text-slate-850 dark:text-slate-100 focus:outline-none`}
                          />
                          {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">
                            Whatsapp No *
                          </label>
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="10-digit number"
                            className={`w-full px-4 py-2.5 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border ${
                              errors.phone ? "border-rose-500" : "border-slate-205 dark:border-slate-800 focus:border-teal-500"
                            } text-slate-850 dark:text-slate-100 focus:outline-none`}
                          />
                          {errors.phone && <p className="text-rose-500 text-xs mt-1">{errors.phone}</p>}
                        </div>
                      </div>

                      <button
                        onClick={handleNextStep}
                        className="w-full py-3 mt-6 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white font-medium text-sm flex items-center justify-center space-x-2 cursor-pointer transition-colors"
                      >
                        <span>Select Outreach Interests</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </motion.div>
                  )}

                  {/* STEP 2: Interests & availability interests */}
                  {currentStep === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                      <h3 className="text-base font-bold text-slate-800 dark:text-slate-150 flex items-center gap-2 mb-2 font-sans">
                        <Heart className="w-4.5 h-4.5 text-rose-500" />
                        Choose Areas of Focus
                      </h3>
                      
                      <div>
                        <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 font-mono">
                          Participating Teams * (Select Multiple)
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[160px] overflow-y-auto pr-1">
                          {skillsList.map((skill) => {
                            const isChosen = skillsSelected.includes(skill);
                            return (
                              <button
                                type="button"
                                key={skill}
                                onClick={() => handleSkillToggle(skill)}
                                className={`px-3 py-2 text-xs text-left rounded-xl transition-all border ${
                                  isChosen
                                    ? "bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-450 border-teal-300"
                                    : "bg-slate-50 dark:bg-slate-950 text-slate-650 dark:text-slate-400 border-slate-100 dark:border-slate-850"
                                }`}
                              >
                                {isChosen ? "✓ " : "+ "}
                                {skill}
                              </button>
                            );
                          })}
                        </div>
                        {errors.skills && <p className="text-rose-500 text-xs mt-1">{errors.skills}</p>}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">
                            Weekly Commitment *
                          </label>
                          <select
                            value={availability}
                            onChange={(e) => setAvailability(e.target.value)}
                            className={`w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border ${
                              errors.availability ? "border-rose-500" : "border-slate-205 dark:border-slate-800"
                            } text-slate-850 dark:text-slate-200 focus:outline-none rounded-xl`}
                          >
                            <option value="">Select format</option>
                            <option value="2-4 Hours">2-4 Hours / Week</option>
                            <option value="5-8 Hours">5-8 Hours / Week</option>
                            <option value="9+ Hours">9+ Hours / Week</option>
                            <option value="Flexible (Event-based only)">Flexible (Event-based)</option>
                          </select>
                          {errors.availability && <p className="text-rose-500 text-xs mt-1">{errors.availability}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">
                            State / Region *
                          </label>
                          <input
                            type="text"
                            value={stateRegion}
                            onChange={(e) => setStateRegion(e.target.value)}
                            placeholder="e.g. Delhi, Maharashtra"
                            className={`w-full px-3 py-2 text-sm bg-slate-50 dark:bg-slate-950 border ${
                              errors.stateRegion ? "border-rose-500" : "border-slate-205 dark:border-slate-800"
                            } text-slate-850 dark:text-slate-200 focus:outline-none rounded-xl`}
                          />
                          {errors.stateRegion && <p className="text-rose-500 text-xs mt-1">{errors.stateRegion}</p>}
                        </div>
                      </div>

                      <div className="flex items-center space-x-3 mt-6 pt-2">
                        <button
                          onClick={handlePrevStep}
                          className="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-850 text-slate-700 dark:text-slate-300 font-medium text-sm flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>Back</span>
                        </button>
                        <button
                          onClick={handleNextStep}
                          className="flex-1 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white font-medium text-sm flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                        >
                          <span>Next</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: Motivation block motivation */}
                  {currentStep === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                      <h3 className="text-base font-bold text-slate-800 dark:text-slate-150 flex items-center gap-2 mb-2 font-sans">
                        <Info className="w-4.5 h-4.5 text-indigo-505" />
                        Tell Us Your Intentions
                      </h3>

                      <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 font-mono">
                          Briefly describe why you want to support NayePankh * (Min 15 chars)
                        </label>
                        <textarea
                          value={motivation}
                          onChange={(e) => setMotivation(e.target.value)}
                          rows={4}
                          placeholder="Your reasons, experiences, or social motivations can go here..."
                          className={`w-full px-4 py-3 text-sm rounded-xl bg-slate-50 dark:bg-slate-950 border ${
                            errors.motivation ? "border-rose-500" : "border-slate-205 dark:border-slate-800 focus:border-indigo-500"
                          } text-slate-850 dark:text-white focus:outline-none`}
                        />
                        {errors.motivation && <p className="text-rose-500 text-xs mt-1">{errors.motivation}</p>}
                      </div>

                      <div className="flex items-center space-x-3 mt-6">
                        <button
                          onClick={handlePrevStep}
                          className="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-850 text-slate-700 dark:text-slate-300 font-medium text-sm flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>Back</span>
                        </button>
                        <button
                          onClick={handleSubmit}
                          className="flex-1 py-3 rounded-xl bg-gradient-to-r from-teal-600 to-indigo-600 hover:from-teal-700 hover:to-indigo-700 text-white font-bold text-sm flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                        >
                          <Check className="w-4 h-4" />
                          <span>Agree & Register</span>
                        </button>
                      </div>
                    </motion.div>
                  )}

                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10 animate-bounce" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold font-sans text-slate-900 dark:text-white pb-1">
                      Registration Complete!
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-350 max-w-sm mx-auto">
                      Congratulations <strong>{fullName}</strong>, you have been accepted as an active volunteer under NayePankh Foundation's National changemaker cell.
                    </p>
                  </div>

                  <div className="p-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 max-w-sm mx-auto text-left space-y-3 font-mono text-xs sm:text-sm">
                    <div className="flex justify-between border-b border-slate-100 dark:border-slate-850 pb-2">
                      <span className="text-slate-400">Volunteering ID:</span>
                      <span className="font-bold text-teal-600 dark:text-teal-400">{volunteerId}</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-100 dark:border-slate-850 pb-2">
                      <span className="text-slate-400">Jurisdiction:</span>
                      <span className="font-semibold text-slate-705 dark:text-slate-300">{stateRegion} Region</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block mb-1">Affiliated Teams:</span>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {skillsSelected.map((skill, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded text-[10px] bg-teal-100/50 dark:bg-teal-950 text-teal-700 dark:text-teal-400 font-bold border border-teal-200/20">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
                    Our human resource management leads will dispatch an official onboarding packet, alongside links to localized WhatsApp/Telegram drive channels to your address: <strong>{email}</strong> within 48 hours.
                  </p>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setCurrentStep(1);
                      setSkillsSelected([]);
                      setMotivation("");
                      setStateRegion("");
                    }}
                    className="w-full max-w-sm py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-850 dark:hover:bg-slate-800 text-white font-medium text-sm transition-colors cursor-pointer"
                  >
                    Register Another Volunteer
                  </button>
                </motion.div>
              )}

            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
