import React from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Award, CheckCircle2, Terminal, ShieldAlert } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import profileAvatarImg from '../assets/images/Picture prtfolio.png';

export default function About() {
  // Development core philosophies
  const philosophies = [
    {
      title: "Mobile-First & Responsive",
      desc: "Creating pixel-perfect layouts that look gorgeous and adapt fluidly across any modern device, screen width, or viewport."
    },
    {
      title: "Performance & SEO Ready",
      desc: "Optimizing asset sizes, compiling clean builds, and structure tags properly to ensure fast loading times and perfect indexing."
    },
    {
      title: "Interactive UX Animations",
      desc: "Using state-driven animations with Framer Motion to craft engaging transitions, hover effects, and helpful user state feedback."
    }
  ];

  const quickFacts = [
    { label: "Real Name", value: "Adegbola Benjamin Titobiloluwa" },
    { label: "Primary Role", value: "Front-End Developer" },
    { label: "Location", value: "Ibadan, Nigeria" },
    { label: "Availability", value: "Website Designing" }
  ];

  return (
    <section className="relative py-12 md:py-24 overflow-hidden" id="about-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center md:text-left mb-12 md:mb-16">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3.5 py-1.5 rounded-full">
            Who I Am
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About Benjamin
          </h2>
        </div>

        {/* Core Profile Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

         {/* Avatar side */}
<div className="lg:col-span-5 flex justify-center">
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6 }}
    className="relative group"
    id="about-avatar-container"
  >
    {/* Decorative backgrounds/glows */}
    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 opacity-40 blur-lg group-hover:opacity-60 transition duration-500" />

    <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 p-2.5">
      <img
        src={profileAvatarImg}
        alt="Titobi Adegbola"
        className="w-[320px] h-[400px] rounded-xl object-cover shadow-2xl transition-transform duration-500 group-hover:scale-105"
        referrerPolicy="no-referrer"
        id="about-profile-avatar"
      />
    </div>
  </motion.div>
</div>
          {/* Text/Bio Side */}
          <div className="lg:col-span-7 space-y-6">

            {/* Standard specified prompt text block */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-6 md:p-8"
              id="about-mandated-statement"
            >
              <p className="font-display text-xl sm:text-2xl font-bold text-white leading-relaxed tracking-tight">
                My name is <span className="text-blue-400">ADEGBOLA BENJAMIN TITOBILOLUWA</span>. <br />
                I build responsive and interactive websites with modern technologies.
              </p>
            </motion.div>

            {/* In-depth professional bio */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4 text-slate-300 font-sans leading-relaxed text-base"
              id="about-bio-text"
            >
              <p>
                {PERSONAL_INFO.fullBio}
              </p>
              <p>
                As a developer, I believe in writing readable, performant code and structuring UI layouts that put user experience at the forefront. Every design element should serve a purpose, and every animation should assist in guiding user flow naturally.
              </p>
            </motion.div>

            {/* Fact board */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2"
              id="about-fact-grid"
            >
              {quickFacts.map((fact, idx) => (
                <div key={idx} className="flex items-center space-x-3 rounded-xl bg-slate-900/40 border border-slate-800/60 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20">
                    <Terminal className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-slate-500 tracking-wider">
                      {fact.label}
                    </span>
                    <span className="font-sans text-sm font-semibold text-slate-200">
                      {fact.value}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>

          </div>

        </div>

        {/* Development Philosophy Breakdown */}
        <div className="mt-20 border-t border-slate-800/80 pt-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              My Core Development Values
            </h3>
            <p className="mt-2 font-sans text-sm text-slate-400">
              How I approach translating design layouts and system specifications into production-ready web products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="about-philosophies-grid">
            {philosophies.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl border border-slate-800 bg-slate-900/20 p-6 flex flex-col justify-between hover:border-slate-700/60 transition-all duration-300"
                id={`philosophy-${index}`}
              >
                <div className="space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/10 text-blue-400 border border-blue-500/10">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-white tracking-tight">
                    {item.title}
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
