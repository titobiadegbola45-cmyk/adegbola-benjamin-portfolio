import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, MapPin, Send, CheckCircle2, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    
    // Basic verification
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg('Please populate all required fields.');
      return;
    }

    setIsSubmitting(true);

    // Build the WhatsApp message and URL
    const formattedMessage = `Hello Benjamin!
My name is: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject || 'No Subject'}

Message:
${formData.message}`;

    const encodedMessage = encodeURIComponent(formattedMessage);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=2349041834139&text=${encodedMessage}`;

    // Simulate sending message locally first
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Open WhatsApp chat in a new tab immediately
      window.open(whatsappUrl, '_blank');
      
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <section className="py-12 md:py-24" id="contact-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center md:text-left mb-12 md:mb-16">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3.5 py-1.5 rounded-full">
            Connect
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Get In Touch
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Column 1: Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <h3 className="font-display text-xl font-bold text-white tracking-tight">
                Let's discuss your next digital project
              </h3>
              <p className="font-sans text-sm md:text-base text-slate-400 leading-relaxed font-light">
                Whether you need a sleek static landing page, a highly responsive frontend layout, or a robust full-stack web app, I am here to bring your ideas to life. Drop me a line!
              </p>
            </div>

            {/* Link details list */}
            <div className="space-y-4 pt-4" id="contact-details-list">
              
              {/* Email Card */}
              <a 
                href={`mailto:${PERSONAL_INFO.email}`} 
                className="flex items-center space-x-4 p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-slate-700 hover:bg-slate-900 transition"
                id="contact-card-email"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-400 border border-blue-500/20">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase text-slate-500 tracking-wider">Email Address</span>
                  <span className="font-sans text-sm font-semibold text-slate-200">{PERSONAL_INFO.email}</span>
                </div>
              </a>

              {/* Location Card */}
              <div 
                className="flex items-center space-x-4 p-4 rounded-xl bg-slate-900/40 border border-slate-800"
                id="contact-card-location"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600/10 text-blue-400 border border-blue-500/20">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase text-slate-500 tracking-wider">Location</span>
                  <span className="font-sans text-sm font-semibold text-slate-200">{PERSONAL_INFO.location}</span>
                </div>
              </div>

              {/* Social links bar */}
              <div className="flex items-center space-x-3 pt-4">
                <a 
                  href={PERSONAL_INFO.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition"
                  id="contact-link-github"
                >
                  <Github className="h-4.5 w-4.5" />
                  <span className="font-display text-xs font-semibold">GitHub</span>
                </a>

                <a 
                  href={PERSONAL_INFO.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition"
                  id="contact-link-linkedin"
                >
                  <Linkedin className="h-4.5 w-4.5" />
                  <span className="font-display text-xs font-semibold">LinkedIn</span>
                </a>
              </div>

            </div>
          </div>

          {/* Column 2: Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/15 p-6 md:p-8" id="contact-form-container">
              
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 space-y-4"
                  id="contact-success-view"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-display text-xl font-bold text-white">
                      Message Sent Successfully!
                    </h4>
                    <p className="font-sans text-sm text-slate-400 max-w-sm mx-auto">
                      Thank you for reaching out, Benjamin. Your message has been stored. I will read and respond to your email as soon as possible.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 rounded-lg border border-slate-800 bg-slate-900/60 hover:bg-slate-900 px-4 py-2 text-xs font-mono text-slate-300"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" id="contact-message-form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="block font-mono text-xs text-slate-400 uppercase tracking-wide">
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="block w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                        placeholder="John Doe"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="block font-mono text-xs text-slate-400 uppercase tracking-wide">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="block w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                        placeholder="john@example.com"
                      />
                    </div>

                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="block font-mono text-xs text-slate-400 uppercase tracking-wide">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      id="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="block w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-slate-200 focus:border-blue-500 focus:outline-none"
                      placeholder="Project Partnership / Freelance Opportunity"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="block font-mono text-xs text-slate-400 uppercase tracking-wide">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="block w-full rounded-lg border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-slate-200 focus:border-blue-500 focus:outline-none resize-none"
                      placeholder="Describe your design plans, web requirements, or inquiries..."
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-mono text-red-400 bg-red-500/10 border border-red-500/10 rounded-lg p-3">
                      {errorMsg}
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center space-x-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 py-3 font-display text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-200"
                    id="contact-submit-btn"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
