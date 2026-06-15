/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Linkedin, Mail, Twitter, Feather, Sparkles, Shield, Heart, Compass } from "lucide-react";
import { teamData } from "../data/ngoData";

export default function About() {
  const objectives = [
    {
      title: "Real-world Project Exposure",
      desc: "Connect classroom syllabus with field workflows by assigning distinct modules of web development, graphics, content copy, or operations.",
      icon: Compass,
      color: "border-teal-500 text-teal-500",
    },
    {
      title: "Grassroots Empathy Building",
      desc: "Promote young-generation community responsibility by integrating material distribution, shelter visits, and teaching camps within student circles.",
      icon: Heart,
      color: "border-indigo-500 text-indigo-500",
    },
    {
      title: "Professional Placement Scaling",
      desc: "Provide verified experience letters, LinkedIn credentials, CV reviews, and soft-skill workshops to bridge industrial hiring standards.",
      icon: Shield,
      color: "border-amber-500 text-amber-500",
    },
  ];

  return (
    <div id="about-page-root" className="pt-24 pb-20 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* 1. Header Banner */}
      <section className="relative py-16 overflow-hidden text-center bg-gradient-to-b from-teal-500/10 via-white to-transparent dark:from-slate-900/40 dark:via-slate-950">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-1 px-3 py-1 bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-400 text-xs font-semibold rounded-lg uppercase tracking-wider mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Discover NayePankh</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5.5xl font-extrabold tracking-tight font-sans text-slate-900 dark:text-white"
          >
            Empowering Youth to Empower Communities
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            Learn about the engine, principles, and leaders driving our non-profit commitment to career development and grassroots community development.
          </motion.p>
        </div>
      </section>

      {/* 2. Organization Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <h2 className="text-3xl font-bold font-sans text-slate-800 dark:text-slate-100">
              Transforming Youth Potential into Social Impact
            </h2>
            <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-sm.5 sm:text-base">
              Founded in 2021 as a collective of college graduates, NayePankh Foundation quickly realized that high-quality career training and mentoring were largely gatekept by costly masterclasses. Conversely, rural state-college students faced severe unemployment despite having immense energy.
            </p>
            <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-sm.5 sm:text-base">
              By designing highly practical 4-to-8 week remote and field internships, NayePankh creates a virtual work platform. Over 15,000 students have completed our courses, and our alumni have went on to clear technical evaluation pipelines at top tech, design, and consultancy circles.
            </p>
            
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 shadow-sm flex items-start space-x-4">
              <div className="p-3 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-teal-400 shrink-0">
                <Feather className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 dark:text-slate-100">Why 'Naye Pankh'?</h4>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  'Naye Pankh' translates literally to 'New Wings' in Hindi. It serves as our driving philosophy: to equip youth with raw technical skills and civic empathy, acting as the winds beneath their wings to let them soar professionally and socially.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Visual card sidebar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white dark:border-slate-900 bg-white">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=500&h=500"
                alt="Leadership meeting"
                referrerPolicy="no-referrer"
                className="w-full object-cover aspect-square"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent flex items-end p-6">
                <div>
                  <span className="text-xs font-bold font-mono text-teal-300 uppercase tracking-widest">
                    Youth Led Engine
                  </span>
                  <p className="text-lg font-bold text-white mt-1">
                    Guided by modern corporate advisors and youth changemakers.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. Deep Mission & Vision */}
      <section className="bg-white dark:bg-slate-900/30 py-16 my-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-xl font-bold font-mono tracking-wider text-teal-600 dark:text-teal-400 uppercase">
                Core Mission
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm.5 sm:text-base">
                Our core mission is to empower career aspirations across underserved schools and colleges by designing cost-free educational, technical, and leadership programs. We provide real operational exposure through structured internships, ensuring every diligent student is equipped to step into commercial roles, whilst driving active civic welfare drives that bridge local food and clothing disparities.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-xl font-bold font-mono tracking-wider text-teal-600 dark:text-teal-400 uppercase">
                Long-Term Vision
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm.5 sm:text-base">
                We envision an equitable ecosystem where career development pathways are thoroughly democratized. NayePankh fights to become the gold standard student-led resource hub, fostering a collaborative generation of skilled technicians and social-impact experts who lead both industry projects and disaster mitigation operations with a shared human conscience.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. Strategic Objectives */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100 font-sans">
            Our Key Objectives
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
            NayePankh drives its active training campaigns and social camps through three core functional pillars:
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {objectives.map((obj, idx) => {
            const Icon = obj.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 shadow-sm flex flex-col items-start"
              >
                <div className={`p-3 rounded-xl border-2 mb-6 ${obj.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">
                  {obj.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-450 leading-relaxed text-sm">
                  {obj.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 5. Team Section */}
      <section className="bg-white dark:bg-slate-900/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-teal-600 dark:text-teal-400 font-mono text-sm tracking-widest uppercase font-semibold">
              The Leadership Cell
            </span>
            <h2 className="text-3xl font-bold font-sans text-slate-800 dark:text-slate-100 mt-2">
              Meet Our Mentors & Founders
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
              The professional dreamers mapping curriculums, checking candidate registrations, and coordinating physical donation campaigns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamData.map((member) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full object-cover aspect-square bg-slate-100 dark:bg-slate-850"
                />
                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base font-sans leading-tight">
                      {member.name}
                    </h3>
                    <p className="text-xs text-teal-600 dark:text-teal-400 font-medium font-mono mt-0.5">
                      {member.role}
                    </p>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {member.bio}
                  </p>
                  
                  <div className="flex items-center space-x-2.5 pt-2 border-t border-slate-100 dark:border-slate-850">
                    {member.socials.linkedin && (
                      <a href={member.socials.linkedin} className="text-slate-400 hover:text-teal-500 transition-colors" aria-label="LinkedIn">
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {member.socials.twitter && (
                      <a href={member.socials.twitter} className="text-slate-400 hover:text-teal-500 transition-colors" aria-label="Twitter">
                        <Twitter className="w-4 h-4" />
                      </a>
                    )}
                    {member.socials.email && (
                      <a href={`mailto:${member.socials.email}`} className="text-slate-400 hover:text-teal-500 transition-colors" aria-label="Email">
                        <Mail className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
