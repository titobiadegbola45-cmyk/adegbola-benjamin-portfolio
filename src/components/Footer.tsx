import React from 'react';
import { Code2, Github, Linkedin, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface FooterProps {
  setActiveSection: (section: string) => void;
}

export default function Footer({ setActiveSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t border-slate-800 bg-slate-950 py-8" id="footer-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Brand/Logo & Copyright */}
          <div className="flex items-center space-x-3 text-center md:text-left">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <Code2 className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white tracking-tight">
                {PERSONAL_INFO.fullName}
              </p>
              <p className="font-mono text-[10px] text-slate-500">
                &copy; {currentYear} &bull; Tech Boy Titobi.
              </p>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono">
            {['home', 'about', 'projects', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => setActiveSection(item)}
                className="text-slate-400 hover:text-blue-400 capitalize transition px-2 py-1"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Socials & Scroll to Top */}
          <div className="flex items-center space-x-4">
            <a 
              href={PERSONAL_INFO.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white transition"
              title="GitHub Profile"
            >
              <Github className="h-4 w-4" />
            </a>

            <a 
              href={PERSONAL_INFO.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white transition"
              title="LinkedIn Profile"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            <button
              onClick={handleScrollToTop}
              className="p-2 rounded-lg border border-slate-800 bg-slate-900/40 text-slate-400 hover:text-white transition"
              title="Scroll to Top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
