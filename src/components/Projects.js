import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Sparkles,
  Shield,
  Stethoscope,
  Activity,
  Truck,
} from 'lucide-react';
import OmmHospital from '../asstes/omm-hospital.png';
import FocusBoard from '../asstes/focusboard.png';
import CMS from '../asstes/Doctor_banner_login.png';
import Compiler from '../asstes/LPP.png';
import Note from '../asstes/noteApp.png';
import Logo from '../asstes/image2.png';
import Weather from '../asstes/weather.png';
import {
  sectionReveal,
  EDITORIAL_EASE,
  DEFAULT_VIEWPORT,
} from '../utils/animations';

const CATEGORIES = ['All', 'Flagship', 'AI & Real-Time', 'Full Stack', 'Frontend'];

const PROJECTS = [
  {
    id: 'naval-omm-hms',
    title: 'Naval HMS & Omm Hospital Platform',
    category: ['Flagship', 'Full Stack', 'AI & Real-Time'],
    featured: true,
    activeNow: true,
    description:
      'Multi-tenant Enterprise Hospital Management Platform (NestJS, TypeScript, Prisma, PostgreSQL, Redis, BullMQ, Docker, i18next) paired with the Omm Hospital Liquid Glass frontend featuring a 30-partner cashless insurance desk, 4-step booking wizard, and 22-screen Figma clinical prototype.',
    image: OmmHospital,
    imageAlt: 'Omm Hospital and Naval Enterprise HMS platform preview',
    technologies: ['NestJS', 'TypeScript', 'PostgreSQL', 'Prisma ORM', 'Redis', 'React 18', 'Docker'],
    githubUrl: 'https://github.com/Abhisek1233?tab=repositories',
    liveUrl: 'https://www.figma.com/design/hqDdJvBea8q2RyHCqTieLQ',
    liveLabel: 'Figma Prototype',
  },
  {
    id: 'mediez',
    title: 'MediEz – Clinic Management System',
    category: ['Flagship', 'Full Stack', 'AI & Real-Time'],
    featured: true,
    description:
      'Multi-role clinic management platform for admins, doctors, receptionists, and lab technicians with RBAC. Built REST APIs and schemas for appointments, patient records, prescriptions, and lab reports with JWT auth, Bcrypt hashing, and Socket.IO updates.',
    image: CMS,
    imageAlt: 'MediEz Clinic Management System preview',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'JWT'],
    githubUrl: 'https://github.com/Abhisek1233/MediEz_Clinic_Management_System',
    liveUrl: 'https://cms-frontend-blue.vercel.app/',
  },
  {
    id: 'neet-cbt',
    title: 'NEET CBT Platform – AI-Powered Exams',
    category: ['Flagship', 'AI & Real-Time', 'Full Stack'],
    featured: true,
    description:
      'Full-stack exam platform featuring timed CBT tests, auto-submission, scoring, and real-time workflows. Integrated Google Gemini API for NCERT-grounded topic questions and AI-assisted proctoring with WebRTC camera/mic telemetry, tab-switch detection, and live teacher monitoring.',
    blueprint: {
      icon: Sparkles,
      badge: 'Gemini AI + WebRTC Proctoring',
      highlights: ['NCERT-Grounded Generation', 'Live Telemetry & Tab Detection', 'Redis + PostgreSQL Engine'],
    },
    technologies: ['React.js', 'Node.js', 'PostgreSQL', 'Redis', 'Gemini API', 'Socket.IO', 'WebRTC'],
    githubUrl: 'https://github.com/Abhisek1233/neet-cbt-platform',
    liveUrl: null,
  },
  {
    id: 'flock-urja-ops',
    title: 'Urja Meter Ops – API Wrapper & Dashboard',
    category: ['Flagship', 'Full Stack'],
    featured: true,
    description:
      'Production REST API gateway and operational telemetry dashboard around a utility meter portal. Features automated cookie-jar session renewal, HMAC-SHA256 bulk ingestion (403 meters), OpenAPI 3.0 Swagger docs, Leaflet spatial map, and 27 Vitest/Supertest tests.',
    blueprint: {
      icon: Activity,
      badge: 'OpenAPI 3.0 + Spatial Telemetry',
      highlights: ['HMAC-SHA256 Ingestion', '7-Tier Distribution Tree', '27 Automated Vitest Specs'],
    },
    technologies: ['React 18', 'Vite', 'Express.js', 'OpenAPI', 'Leaflet', 'Zod', 'Vitest'],
    githubUrl: 'https://github.com/Abhisek1233/flock-urja-ops',
    liveUrl: 'https://flock-urja-ops.vercel.app',
  },
  {
    id: 'urbanpro-portal',
    title: 'UrbanPro – Logistics & Quotation Portal',
    category: ['Flagship', 'Full Stack', 'AI & Real-Time'],
    featured: true,
    description:
      'End-to-end packers & movers operations portal with Neon PostgreSQL persistence, Google Gemini AI workflows, automated customer quotation/bilty/receipt PDF generation, Web3Forms email delivery, and Meta WhatsApp Cloud API enquiry notifications.',
    blueprint: {
      icon: Truck,
      badge: 'Neon PostgreSQL + WhatsApp Cloud',
      highlights: ['AI-Assisted Workflows', 'Automated Bilty & PDFs', 'Meta WhatsApp + Web3Forms'],
    },
    technologies: ['React', 'TypeScript', 'Vite', 'Express.js', 'Neon PostgreSQL', 'Gemini AI', 'jsPDF'],
    githubUrl: 'https://github.com/rakeshbrahma700/UrbanPro',
    liveUrl: null,
  },
  {
    id: 'military-asset',
    title: 'Military Asset Management Command System',
    category: ['Flagship', 'Full Stack'],
    featured: true,
    description:
      'Command-grade inventory management application supporting purchases, transfers, assignments, expenditures, and closing stock workflows. Implemented PostgreSQL-based calculations, CRUD operations, JWT authentication, role-based access control, and strict data scoping.',
    blueprint: {
      icon: Shield,
      badge: 'RBAC + PostgreSQL Ledger',
      highlights: ['Closing Stock SQL Ledger', 'Base-Scoped Access Control', 'Transfer & Audit Trails'],
    },
    technologies: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'RBAC'],
    githubUrl: 'https://github.com/Abhisek1233?tab=repositories',
    liveUrl: null,
  },
  {
    id: 'focusboard',
    title: 'FocusBoard – Productivity Task Dashboard',
    category: ['Frontend'],
    featured: false,
    description:
      'Modular React + TypeScript + Vite productivity dashboard featuring live KPI recalculation, interactive Focus Notes carousel, coordinated search/status/priority filtering, accessible delete dialogs, and resilient localStorage persistence.',
    image: FocusBoard,
    imageAlt: 'FocusBoard productivity dashboard preview',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Abhisek1233?tab=repositories',
    liveUrl: null,
  },
  {
    id: 'compiler',
    title: 'Online Compiler & Mini IDE',
    category: ['Full Stack', 'AI & Real-Time'],
    featured: false,
    description:
      'Interactive browser code runner and mini workspace supporting multi-language execution, structured I/O panels, saved sessions, keyboard shortcuts, and rate-limited sandboxed execution over REST and WebSockets.',
    image: Compiler,
    imageAlt: 'Online Compiler App preview',
    technologies: ['React.js', 'Node.js', 'Express.js', 'WebSockets', 'WebAssembly'],
    githubUrl: 'https://github.com/Abhisek1233/frontend',
    liveUrl: 'https://frontend-rouge-two-42.vercel.app/',
  },
  {
    id: 'note-app',
    title: 'Simple Note App (AI Collaborative Notes)',
    category: ['AI & Real-Time', 'Full Stack'],
    featured: false,
    description:
      'Real-time collaborative note-taking app powered by Next.js, Firebase, and Google Gemini AI. Includes AI-generated tags, rich text editing, secure sharing, offline persistence, and serverless cloud functions.',
    image: Note,
    imageAlt: 'Simple Note App preview',
    technologies: ['TypeScript', 'Next.js', 'Firebase', 'Gemini AI', 'Node.js'],
    githubUrl: 'https://github.com/Abhisek1233/Simple_Note_App',
    liveUrl: 'https://simple-note-app-beta.vercel.app/',
  },
  {
    id: 'learnly',
    title: 'Learnly – School Management System',
    category: ['Full Stack'],
    featured: false,
    description:
      'Role-based school administration platform supporting Admin, Teacher, Parent, and Student portals with JWT authentication, attendance and marks management, and dynamic PDF reporting.',
    image: Logo,
    imageAlt: 'Learnly School Management System preview',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Dynamic PDF'],
    githubUrl: 'https://github.com/Abhisek1233/School_Management_System_Frontend',
    liveUrl: 'https://school-management-system-frontend-zeta.vercel.app/',
  },
  {
    id: 'weather',
    title: 'Weather Forecast Explorer',
    category: ['Frontend'],
    featured: false,
    description:
      'Responsive weather dashboard fetching live forecasts via the OpenWeatherMap API with city lookup, temperature, humidity, wind metrics, and clean atmospheric states.',
    image: Weather,
    imageAlt: 'Weather App preview',
    technologies: ['React.js', 'JavaScript', 'CSS3', 'Weather API'],
    githubUrl: 'https://github.com/Abhisek1233/weather-app',
    liveUrl: 'https://weather-app-khaki-sigma-72.vercel.app/',
  },
];

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category.includes(selectedCategory));

  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-emerald-400 mb-2">
              Selected &amp; Active Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
              Featured systems &amp; full-stack builds
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
              Enterprise hospital platforms, AI-proctored CBT exams, API gateways,
              logistics portals, and command ledgers built for real workflows.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="liquid-glass-pill p-1.5 rounded-2xl inline-flex flex-wrap gap-1 self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-700 dark:text-slate-300 hover:text-sky-700 dark:hover:text-sky-200'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-600 to-emerald-500 shadow-sm -z-10"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => {
            const BlueprintIcon = project.blueprint?.icon || Stethoscope;
            return (
              <motion.article
                key={`${selectedCategory}-${project.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="liquid-glass-card flex flex-col overflow-hidden group"
              >
                {/* Visual Preview Frame */}
                <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-ocean-900 dark:via-ocean-850 dark:to-emerald-900/30 border-b border-sky-200/50 dark:border-sky-400/15">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full p-5 flex flex-col justify-between relative">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-white/85 dark:bg-ocean-900/80 text-sky-800 dark:text-sky-200 border border-sky-200/70 dark:border-sky-400/25">
                          <BlueprintIcon size={13} className="text-emerald-600 dark:text-emerald-400" />
                          {project.blueprint?.badge}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 gap-1.5 mt-3">
                        {project.blueprint?.highlights.map((hl) => (
                          <div
                            key={hl}
                            className="px-3 py-1.5 rounded-xl text-xs font-medium bg-white/75 dark:bg-ocean-900/65 text-slate-700 dark:text-sky-100 border border-sky-200/50 dark:border-sky-400/15 flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {project.activeNow ? (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500 text-white shadow-sm">
                      Active Build
                    </span>
                  ) : (
                    project.featured && (
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 dark:bg-ocean-900/85 text-emerald-700 dark:text-emerald-300 border border-emerald-300/60 dark:border-emerald-400/30 shadow-sm">
                        Flagship
                      </span>
                    )
                  )}
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2.5 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-sky-50/90 dark:bg-ocean-900/70 text-sky-800 dark:text-sky-200 border border-sky-200/60 dark:border-sky-400/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-sky-200/50 dark:border-sky-400/15">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 liquid-btn-secondary py-2.5 px-3 text-xs sm:text-sm"
                      >
                        <Github size={15} />
                        <span>{project.liveUrl ? 'Source' : 'GitHub'}</span>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 liquid-btn-primary py-2.5 px-3 text-xs sm:text-sm"
                        >
                          <span>{project.liveLabel || 'Live Demo'}</span>
                          <ExternalLink size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://github.com/Abhisek1233?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-btn-secondary px-7 py-3.5 text-sm sm:text-base"
          >
            <Github size={18} />
            <span>Explore All Repositories on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
