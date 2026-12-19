import React from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowUpRight,
  MapPin,
  Briefcase,
  GraduationCap,
  Layers,
} from 'lucide-react';
import pdf from '../resume.pdf';
import { EDITORIAL_EASE } from '../utils/animations';

const CORE_STACK = [
  'React.js',
  'TypeScript',
  'Node.js',
  'NestJS',
  'PostgreSQL',
  'MongoDB',
  'Prisma ORM',
  'Redis',
  'Docker',
  'Gemini API',
];

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = pdf;
    link.download = 'Abhisek_Behera_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const socials = [
    {
      icon: Github,
      href: 'https://github.com/Abhisek1233',
      label: 'GitHub',
    },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/abhisek-behera-a797b3273/',
      label: 'LinkedIn',
    },
    {
      icon: Mail,
      href: 'mailto:abhisekbehera506@gmail.com',
      label: 'Email',
    },
  ];

  return (
    <section
      id="home"
      className="min-h-[92vh] flex items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary Editorial Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full liquid-glass-pill text-xs sm:text-sm font-medium text-slate-700 dark:text-sky-100">
              <span className="w-2 h-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
              <span>MERN Stack Developer · Naval Solutions Pvt. Ltd.</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                Abhisek <span className="gradient-text">Behera</span>
              </h1>
              <p className="text-xl sm:text-2xl font-display font-semibold text-sky-800 dark:text-sky-200">
                Full Stack Developer · TypeScript, React, Node.js, NestJS &amp; PostgreSQL
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Building hospital operations software, AI-assisted examination systems, and
              role-based web applications. Focused on clean REST APIs, relational &amp;
              document database design, JWT/RBAC security, and responsive real-time interfaces.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="liquid-btn-primary px-7 py-3.5 text-base"
              >
                <span>Explore Projects</span>
                <ArrowUpRight size={18} />
              </button>

              <button
                type="button"
                onClick={downloadResume}
                className="liquid-btn-secondary px-7 py-3.5 text-base"
              >
                <Download size={18} className="text-sky-600 dark:text-emerald-400" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="px-4 py-3 text-sm font-semibold text-sky-700 dark:text-sky-300 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
              >
                Contact Me →
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('mailto') ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="liquid-glass-pill w-11 h-11 rounded-2xl flex items-center justify-center text-slate-700 dark:text-sky-100 hover:text-sky-600 dark:hover:text-emerald-300 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
              <span className="ml-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <MapPin size={14} className="text-emerald-600 dark:text-emerald-400" />
                Bhubaneswar, Odisha, India
              </span>
            </div>
          </motion.div>

          {/* Right Column: Liquid Glass Developer Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <div className="liquid-glass-card p-6 sm:p-7 space-y-6 relative overflow-hidden">
              {/* Specular corner highlight */}
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-gradient-to-br from-sky-300/30 to-emerald-300/25 dark:from-sky-400/20 dark:to-emerald-400/15 blur-2xl pointer-events-none"
              />

              <div className="flex items-center justify-between gap-4 relative">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-emerald-500 text-white font-display font-bold text-lg flex items-center justify-center shadow-md">
                    AB
                  </div>
                  <div>
                    <p className="font-display font-bold text-slate-900 dark:text-white">
                      Current Profile
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Production &amp; Product Engineering
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100/90 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 border border-emerald-300/50 dark:border-emerald-400/30">
                  Active
                </span>
              </div>

              {/* Key Status Rows */}
              <div className="space-y-3 relative">
                <div className="p-3.5 rounded-2xl bg-white/65 dark:bg-ocean-900/55 border border-sky-200/50 dark:border-sky-400/15 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                    <Briefcase size={17} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Current Role · Nov 2026 – Present
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      MERN Stack Developer
                    </p>
                    <p className="text-xs text-sky-700 dark:text-sky-300">
                      Naval Solutions Pvt. Ltd. — Hospital Management Product
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/65 dark:bg-ocean-900/55 border border-sky-200/50 dark:border-sky-400/15 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                    <GraduationCap size={17} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Pursuing · Jul 2025 – Jul 2027
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Master of Computer Applications (MCA)
                    </p>
                    <p className="text-xs text-emerald-700 dark:text-emerald-300">
                      College of Engineering Bhubaneswar
                    </p>
                  </div>
                </div>
              </div>

              {/* Core Stack Pills */}
              <div className="relative">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                  <Layers size={14} className="text-sky-600 dark:text-sky-400" />
                  <span>Core Engineering Stack</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {CORE_STACK.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-xl text-xs font-medium bg-white/75 dark:bg-ocean-800/70 text-slate-800 dark:text-sky-100 border border-sky-200/60 dark:border-sky-400/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Compact Metric Strip */}
              <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-sky-200/50 dark:border-sky-400/15 relative text-center">
                <div className="p-2 rounded-xl bg-white/50 dark:bg-ocean-900/40">
                  <p className="font-display font-bold text-lg text-sky-700 dark:text-sky-300">
                    3
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Industry Roles
                  </p>
                </div>
                <div className="p-2 rounded-xl bg-white/50 dark:bg-ocean-900/40">
                  <p className="font-display font-bold text-lg text-emerald-700 dark:text-emerald-300">
                    10+
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Full Stack Apps
                  </p>
                </div>
                <div className="p-2 rounded-xl bg-white/50 dark:bg-ocean-900/40">
                  <p className="font-display font-bold text-lg text-sky-700 dark:text-sky-300">
                    4
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Certifications
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
