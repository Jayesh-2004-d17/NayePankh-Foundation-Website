/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ArrowRight, 
  Heart, 
  Sparkles, 
  BookOpen, 
  Award, 
  CheckCircle,
  GraduationCap,
  CalendarRange,
  Users,
  Briefcase,
  ChevronDown,
  CheckCircle2
} from "lucide-react";
import { motion } from "motion/react";
import { statsData, internshipsData, testimonialsData, faqData } from "../data/ngoData";

// Type definitions to find the lucide icon dynamically
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCap: GraduationCap,
  CalendarRange: CalendarRange,
  Users: Users,
  Briefcase: Briefcase,
};

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  // Select top 3 internship postings as teasers
  const draftTeasers = internshipsData.slice(0, 3);

  return (
    <div id="home-page-root" className="pt-20 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* 1. HERO SECTION HERO HERO */}
      <section id="home-hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-teal-50/50 via-white to-slate-50 dark:from-slate-900/40 dark:via-slate-950 dark:to-slate-950">
        {/* Ambient Blurred Accents */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-200/40 dark:bg-teal-900/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-200/40 dark:bg-indigo-900/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center relative z-10">
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-teal-50 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400 border border-teal-100 dark:border-teal-800/40 text-xs sm:text-sm font-medium mb-6 uppercase tracking-wider font-mono mx-auto"
          >
            <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
            <span>ISO 9001:2015 Certified Student-led NGO</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-sans leading-tight max-w-4xl mx-auto"
          >
            Empowering Youth. <span className="text-gradient">Giving Flight</span> to Student Dreams.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            Join NayePankh Foundation's industry-aligned internship programs, local volunteering events, and skill-building modules to shape a powerful professional future while serving society.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => onNavigate("internships")}
              id="hero-primary-cta"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-700 hover:to-sky-700 text-white font-medium shadow-lg hover:shadow-teal-600/20 transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2 group"
            >
              <span>Explore Internship programs</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate("volunteer")}
              id="hero-secondary-cta"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium border border-slate-200 dark:border-slate-800 shadow-sm transition-all duration-200 cursor-pointer flex items-center justify-center space-x-2"
            >
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span>Register as Volunteer</span>
            </button>
          </motion.div>

        </div>
      </section>

      {/* 2. ABOUT US TEASER SECTION ABOUT TEASER */}
      <section id="home-about-teaser" className="py-20 bg-white dark:bg-slate-900/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="text-teal-600 dark:text-teal-400 font-mono text-sm tracking-wider uppercase font-semibold">
                About NayePankh Foundation
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-800 dark:text-slate-100 font-sans">
                Providing Wings to the Young Dreamers of Tomorrow
              </h2>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                NayePankh Foundation is a registered national level NGO of youth and students aiming to address critical professional skill deficits among college graduates. We believe standard learning curricula are only the foundation - actual career scaling comes from structural real-life team contribution.
              </p>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-base">
                Besides providing verified virtual internships in Web Development, Management, Design, and Content Writing, we deploy regional charity networks to support orphans, execute local environmental drives, distribute rations, and run child schooling groups.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate("about")}
                  className="inline-flex items-center space-x-1 text-teal-600 dark:text-teal-400 font-semibold hover:text-teal-700 dark:hover:text-teal-300 transition-colors group cursor-pointer"
                >
                  <span>Learn more about our core objective</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="sticky top-0 bg-gradient-to-tr from-teal-500/10 to-indigo-500/10 p-4 rounded-3xl">
                <img
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=600&h=400"
                  alt="Students interacting in a development camp"
                  referrerPolicy="no-referrer"
                  className="rounded-2xl shadow-xl w-full object-cover aspect-[3/2] border border-white/20"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION SECTION MISSION VISION */}
      <section id="home-mission-vision" className="py-20 bg-slate-50 dark:bg-slate-950/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-sans text-slate-800 dark:text-slate-100 mb-4">
              Our Vision and Primary Goals
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base">
              Striving toward an inclusive world where every single student has equal training access and resource wings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Mission Card Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200/40 dark:border-slate-800/40 relative overflow-hidden group hover:shadow-md transition-shadow duration-300"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-teal-500" />
              <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold font-sans text-slate-800 dark:text-slate-100 mb-3">Our Mission</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm.5">
                To identify high-potential students from secondary schools and state colleges, provide them with free intensive technical and management internship roles, and mentor them to clear corporate milestones, while teaching them the duty of volunteer citizenship.
              </p>
            </motion.div>

            {/* Vision Card Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200/40 dark:border-slate-800/40 relative overflow-hidden group hover:shadow-md transition-shadow duration-300"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-indigo-500" />
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold font-sans text-slate-800 dark:text-slate-100 mb-3">Our Vision</h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm.5">
                To eliminate professional disparity. We envision a society where standard tier-3 college degrees do not restrict a student from securing premium consulting, engineering, or design positions due to lacking guidance, resource exposure, or credentials.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. STATISTICS SECTION STATISTICS STATS */}
      <section id="home-statistics" className="py-16 bg-gradient-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {statsData.map((stat, idx) => {
              const IconComp = iconMap[stat.iconName] || GraduationCap;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="text-center space-y-2 p-4"
                >
                  <div className="mx-auto w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white backdrop-blur-sm mb-4">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-sm font-semibold tracking-wide uppercase font-mono text-teal-100">
                    {stat.label}
                  </div>
                  <p className="text-xs text-slate-200 max-w-[200px] mx-auto">
                    {stat.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. INTERNSHIP HIGHLIGHTS INTERNSHIPS HIGHLIGHTS */}
      <section id="home-internship-teasers" className="py-20 bg-white dark:bg-slate-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl">
              <span className="text-teal-600 dark:text-teal-400 font-mono text-sm tracking-widest uppercase font-semibold">
                Gain Hands-on Competence
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-800 dark:text-slate-100 font-sans mt-2">
                Launchpad Internship Positions
              </h2>
            </div>
            <button
              onClick={() => onNavigate("internships")}
              className="mt-4 md:mt-0 px-5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium transition-colors cursor-pointer flex items-center space-x-1"
            >
              <span>See all 6 positions</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {draftTeasers.map((internship) => (
              <motion.div
                key={internship.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-400">
                      {internship.category}
                    </span>
                    <span className="text-xs font-mono text-slate-400 font-medium">
                      {internship.duration}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 font-sans">
                    {internship.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3 mb-4 leading-relaxed">
                    {internship.description}
                  </p>
                  
                  <div className="space-y-1.5 mb-6">
                    {internship.perks.slice(0, 3).map((perk, idx) => (
                      <div key={idx} className="flex items-center space-x-1.5 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{perk}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onNavigate("internships")}
                  className="w-full text-center py-2.5 rounded-xl border border-slate-250 dark:border-slate-700 hover:bg-teal-600 hover:text-white dark:hover:bg-teal-500 text-slate-700 dark:text-slate-300 text-sm font-medium transition-all duration-200 cursor-pointer"
                >
                  More Details & Apply
                </button>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. SUCCESS STORIES / TESTIMONIALS SECTION TESTIMONIALS */}
      <section id="home-testimonials" className="py-20 bg-slate-100 dark:bg-slate-950 relative overflow-hidden">
        {/* Background Grid Accent */}
        <div className="absolute inset-0 map-grid opacity-30 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-teal-600 dark:text-teal-400 font-mono text-sm tracking-widest uppercase font-semibold">
              Inspiring Journeys
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-800 dark:text-slate-100 mt-2 font-display">
              Success Stories of Our Alumni
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonialsData.map((test) => (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-white dark:bg-slate-900 border border-slate-200/30 dark:border-slate-800/30 rounded-2xl p-8 shadow-sm relative hover-glow"
              >
                {/* Visual quote indicator */}
                <div className="text-slate-200 dark:text-slate-800 text-6xl font-serif absolute top-4 right-6 select-none">
                  “
                </div>

                <p className="text-slate-600 dark:text-slate-300 italic text-sm.5 leading-relaxed relative z-10">
                  "{test.quote}"
                </p>

                <div className="flex items-center space-x-3.5 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                  <img
                    src={test.image}
                    alt={test.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                      {test.name}
                    </h4>
                    <p className="text-xs text-teal-600 dark:text-teal-400 font-medium">
                      {test.role}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate max-w-[150px]">
                      {test.college}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. FAQ SECTION FAQ */}
      <section id="home-faq" className="py-20 bg-white dark:bg-slate-900/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-slate-100 font-sans">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
              Have doubts regarding the certificate verification, flexibility, or volunteering circles? We are here to guide you.
            </p>
          </div>

          <div className="space-y-4">
            {faqData.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  id={`faq-item-${faq.id}`}
                  className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/50 dark:border-slate-800/50 overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between text-slate-800 dark:text-slate-100 font-semibold text-sm sm:text-base focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform duration-350 shrink-0 ml-4 ${
                        isOpen ? "rotate-180 text-teal-500" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      isOpen ? "max-h-[500px] border-t border-slate-100 dark:border-slate-800" : "max-h-0"
                    } overflow-hidden`}
                  >
                    <p className="p-5 text-sm leading-relaxed text-slate-600 dark:text-slate-350 bg-slate-50/50 dark:bg-slate-900/30">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 8. CALL TO ACTION SECTION CTA CTA */}
      <section id="home-cta-action" className="py-16 relative bg-slate-950 text-white overflow-hidden">
        {/* Subtle radial light spill */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-sans">
            Ready to Begin Your Impactful Journey?
          </h2>
          <p className="text-slate-300 leading-relaxed max-w-2xl mx-auto text-base">
            Equip yourself with validated industry capabilities, receive letters of reference, and make a tangible difference in the grassroots communities that need immediate support.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => onNavigate("internships")}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-medium shadow-lg transition-colors cursor-pointer flex items-center justify-center space-x-1"
            >
              <span>Apply for Internships</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate("volunteer")}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium border border-slate-700 transition-colors cursor-pointer flex items-center justify-center space-x-1"
            >
              <span>Join as Volunteer</span>
              <Heart className="w-4 h-4 text-rose-400" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
