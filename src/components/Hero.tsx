import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, FolderGit2, Mail, Terminal, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

const heroBg = '/src/assets/images/hero_background_1783204860511.jpg';

interface HeroProps {
  setActiveSection: (section: string) => void;
}

export default function Hero({ setActiveSection }: HeroProps) {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden py-12 md:py-20" id="hero-section">
      
      {/* Background Image with overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Tech background" 
          className="h-full w-full object-cover opacity-15 mix-blend-luminosity filter blur-[2px]"
          referrerPolicy="no-referrer"
          id="hero-bg-img"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-transparent to-slate-950" />
        <div className="absolute inset-0 bg-radial-gradient from-blue-500/10 via-transparent to-transparent opacity-80" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-center lg:text-left">
            
            {/* Status indicator badge */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex self-center lg:self-start items-center space-x-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-mono font-medium text-blue-300"
              id="hero-availability-badge"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="tracking-wide uppercase">{PERSONAL_INFO.availability}</span>
            </motion.div>

            {/* Name and Designation */}
            <div className="space-y-3">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight"
                id="hero-title"
              >
                Hi, I am <br />
                <span className="bg-gradient-to-r from-blue-400 via-indigo-200 to-blue-600 bg-clip-text text-transparent">
                  {PERSONAL_INFO.fullName}
                </span>
              </motion.h1>
              
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-mono text-lg md:text-xl font-medium text-blue-400 tracking-wide"
                id="hero-subtitle"
              >
                {PERSONAL_INFO.title}
              </motion.h2>
            </div>

            {/* Main short introductory text */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-sans text-base md:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light"
              id="hero-description"
            >
              I build responsive and interactive websites with modern technologies. Crafting delightful, high-performance frontends and beautiful interface layouts.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
              id="hero-ctas"
            >
              <button
                onClick={() => setActiveSection('projects')}
                className="group flex w-full sm:w-auto items-center justify-center space-x-2 rounded-xl bg-blue-600 px-6 py-3.5 font-display text-sm font-medium text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-500 hover:shadow-blue-500/35 hover:-translate-y-0.5"
                id="hero-cta-projects"
              >
                <FolderGit2 className="h-4.5 w-4.5" />
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={() => setActiveSection('contact')}
                className="flex w-full sm:w-auto items-center justify-center space-x-2 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-900 px-6 py-3.5 font-display text-sm font-medium text-slate-300 hover:text-white transition-all hover:-translate-y-0.5"
                id="hero-cta-contact"
              >
                <Mail className="h-4.5 w-4.5 text-slate-400" />
                <span>Get in Touch</span>
              </button>
            </motion.div>

            {/* Key feature callout */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 1 }}
              className="flex items-center justify-center lg:justify-start space-x-2 text-slate-400 text-xs font-mono pt-4"
              id="hero-specialty"
            >
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span>Specialized in high-fidelity modern frontend design architectures</span>
            </motion.div>

          </div>

          {/* Graphical/Creative card with stats */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-sm rounded-3xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur-md shadow-2xl"
              id="hero-stats-card"
            >
              <div className="absolute -top-3 -left-3 h-8 w-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Terminal className="h-4 w-4 text-blue-400" />
              </div>
              
              <div className="space-y-4">
                {/* Visual Window Controls */}
                <div className="flex items-center space-x-1.5 border-b border-slate-800/80 pb-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                  <span className="text-[10px] font-mono text-slate-500 ml-2">benjamin_dev.js</span>
                </div>

                <div className="font-mono text-xs text-slate-300 space-y-2 p-3 bg-slate-950/80 rounded-xl border border-slate-800/50">
                  <p className="text-slate-500">// Personal developer blueprint</p>
                  <p><span className="text-pink-400">const</span> <span className="text-blue-400">developer</span> = &#123;</p>
                  <p className="pl-4"><span className="text-slate-400">name:</span> <span className="text-amber-300">"BENJAMIN"</span>,</p>
                  <p className="pl-4"><span className="text-slate-400">role:</span> <span className="text-amber-300">"FRONT-END DEVELOPER"</span>,</p>
                  <p className="pl-4"><span className="text-slate-400">specialty:</span> <span className="text-amber-300">"WEBSITE DESIGNING"</span>,</p>
                  <p className="pl-4"><span className="text-slate-400">location:</span> <span className="text-amber-300">"IBADAN, NIGERIA"</span>,</p>
                  <p className="pl-4"><span className="text-slate-400">skills:</span> [</p>
                  <p className="pl-8 text-indigo-300">"HTML", "CSS", "Bootstrap",</p>
                  <p className="pl-8 text-indigo-300">"JavaScript", "React", "Github"</p>
                  <p className="pl-4">]</p>
                  <p>&#125;;</p>
                </div>

                {/* Micro tech card decoration */}
                <div className="rounded-xl bg-slate-950/80 p-3 border border-slate-800/50 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                    <span className="font-mono text-[10px] text-slate-400">STATUS</span>
                  </div>
                  <span className="font-mono text-[10px] text-emerald-400 font-semibold">ACTIVE</span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
