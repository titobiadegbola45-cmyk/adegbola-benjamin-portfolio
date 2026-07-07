import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github, Filter, Terminal, Sparkles, Code2, Cpu, Wrench, ChevronRight } from 'lucide-react';
import { PROJECTS, SKILLS, PERSONAL_INFO } from '../data';
import { Project } from '../types';

export default function Projects() {
  const [filterCategory, setFilterCategory] = useState<'all' | 'frontend' | 'design'>('all');
  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);

  // Group skills by category
  const skillCategories = [
    { id: 'frontend', name: 'Frontend Technologies', icon: <Code2 className="h-4.5 w-4.5 text-blue-400" /> },
    { id: 'languages', name: 'Core Languages', icon: <Cpu className="h-4.5 w-4.5 text-indigo-400" /> },
    { id: 'backend', name: 'Core Tools & APIs', icon: <Terminal className="h-4.5 w-4.5 text-emerald-400" /> },
    { id: 'tools', name: 'Developer Tooling & DevOps', icon: <Wrench className="h-4.5 w-4.5 text-amber-400" /> }
  ];

  const filteredProjects = PROJECTS.filter(project => {
    if (filterCategory === 'all') return true;
    return project.category === filterCategory || (filterCategory === 'design' && project.category === 'fullstack');
  });

  return (
    <section className="py-12 md:py-24" id="projects-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center md:text-left mb-12">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3.5 py-1.5 rounded-full">
            My Craft & Skills
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Projects & Technical Expertise
          </h2>
        </div>

        {/* Professional Bio banner */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 rounded-2xl border border-slate-800 bg-slate-900/30 p-6 md:p-8"
          id="projects-bio-banner"
        >
          <div className="max-w-3xl">
            <h3 className="font-display text-lg font-bold text-white mb-2 tracking-tight">
              Professional Biography
            </h3>
            <p className="font-sans text-sm md:text-base text-slate-300 leading-relaxed font-light">
              {PERSONAL_INFO.fullBio} I specialize in engineering elegant client-side UI systems and premium interface layouts. By focusing on semantic markup, responsive breakpoints, and modern frontend tools, I write reliable software that performs beautifully on all devices.
            </p>
          </div>
        </motion.div>

        {/* Skills Section Grid */}
        <div className="mb-24" id="skills-grid-container">
          <div className="flex items-center space-x-2.5 mb-8">
            <Sparkles className="h-5 w-5 text-amber-400 animate-pulse" />
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Core Technical Skills
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((cat, catIdx) => {
              const categorySkills = SKILLS.filter(skill => skill.category === cat.id);
              return (
                <div 
                  key={cat.id} 
                  className="rounded-2xl border border-slate-800 bg-slate-900/15 p-5 hover:border-slate-800/80 hover:bg-slate-900/30 transition-all duration-300 flex flex-col justify-between"
                  id={`skill-cat-${cat.id}`}
                >
                  <div className="space-y-4">
                    {/* Category Title Header */}
                    <div className="flex items-center space-x-2 border-b border-slate-800/60 pb-3">
                      {cat.icon}
                      <span className="font-display text-sm font-bold text-white tracking-tight">
                        {cat.name}
                      </span>
                    </div>

                    {/* Skill Meters */}
                    <div className="space-y-3">
                      {categorySkills.map((skill, skillIdx) => (
                        <div key={skillIdx} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-sans text-slate-300 font-medium">
                              {skill.name}
                            </span>
                            <span className="font-mono text-slate-500 font-semibold">
                              {skill.level}%
                            </span>
                          </div>
                          
                          {/* Progress Line */}
                          <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{ duration: 1, delay: 0.1 }}
                              className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Projects Section Grid */}
        <div id="projects-showcase">
          
          {/* Header and Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-10">
            <div className="flex items-center space-x-2.5">
              <Filter className="h-5 w-5 text-blue-400" />
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Featured Projects
              </h3>
            </div>

            {/* Category Filter Buttons */}
            <div className="flex flex-wrap gap-2 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800">
              {(['all', 'frontend', 'design'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-display font-medium uppercase tracking-wider transition ${
                    filterCategory === cat
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  {cat === 'all' ? 'All Craft' : cat === 'frontend' ? 'Frontend' : 'Website Design'}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Listing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="projects-grid">
            {filteredProjects.map((project) => {
              const isShinyFox = project.id === "project-1";
              
              return (
                <motion.div
                  key={project.id}
                  id={`project-card-${project.id}`}
                  onMouseEnter={() => setHoveredProjectId(project.id)}
                  onMouseLeave={() => setHoveredProjectId(null)}
                  className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-slate-900/40 transition-all duration-300 ${
                    isShinyFox 
                      ? 'border-blue-500/30 shadow-lg shadow-blue-500/5' 
                      : 'border-slate-800 hover:border-slate-700/60'
                  }`}
                >
                  {/* Glowing background indicator for the main requested project */}
                  {isShinyFox && (
                    <div className="absolute top-0 right-0 rounded-bl-xl bg-blue-600/10 px-3.5 py-1.5 text-[10px] font-mono font-bold text-blue-400 border-l border-b border-blue-500/20 uppercase tracking-wide flex items-center space-x-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
                      <span>Requested Work</span>
                    </div>
                  )}

                  <div className="p-6 space-y-4">
                    {/* Project thumbnail placeholder representation */}
                    <div className="relative aspect-video rounded-xl overflow-hidden border border-slate-800/80 bg-slate-950">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                      
                      {/* Project Link Float overlay */}
                      <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag, tIdx) => (
                          <span key={tIdx} className="font-mono text-[9px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-display text-lg font-bold text-white tracking-tight flex items-center">
                        {project.title}
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Bottom Panel / Buttons */}
                  <div className="border-t border-slate-800/60 p-4 bg-slate-900/20 flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      {project.tags.slice(3).map((tag, tIdx) => (
                        <span key={tIdx} className="font-mono text-[9px] text-slate-500 px-1">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center space-x-2">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg border border-slate-800 bg-slate-950 text-slate-400 hover:text-white hover:border-slate-700 transition"
                          title="View Code Source"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      
                      {project.url !== "#" ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2 font-display text-xs font-semibold text-white shadow-md shadow-blue-500/10 transition"
                        >
                          <span>Live Site</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span className="text-xs font-mono text-slate-600 px-3 py-2 bg-slate-950 rounded-lg border border-slate-800">
                          Demo Sandbox
                        </span>
                      )}
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
