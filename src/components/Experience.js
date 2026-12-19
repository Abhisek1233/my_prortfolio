import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase, CheckCircle2 } from 'lucide-react';
import ScheduleModal from './ScheduleModal';
import {
  sectionReveal,
  staggerGrid,
  staggerCard,
  DEFAULT_VIEWPORT,
} from '../utils/animations';

const EXPERIENCES = [
  {
    id: 'naval',
    title: 'MERN Stack Developer',
    company: 'Naval Solutions Pvt. Ltd.',
    location: 'Bhubaneswar, India',
    period: 'Nov 2026 – Present',
    current: true,
    description:
      'Contributing to the planning and full-stack development of a hospital management product spanning multi-department clinical and operational workflows.',
    achievements: [
      'Contributing to the planning and development of a hospital management product covering modules and workflows across hospital operations.',
      'Preparing product documentation and translating operational requirements into clear technical workflows to guide implementation.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'RBAC'],
  },
  {
    id: 'utkal',
    title: 'Software Trainee – Full Stack Development',
    company: 'Utkal Tech Solution',
    location: 'Bhubaneswar, India',
    period: 'May 2025 – Nov 2025',
    current: false,
    description:
      'Built production web application features and backend services with the MERN stack, collaborating in team Git workflows.',
    achievements: [
      'Developed web application features and REST APIs using React.js, Node.js, Express.js, and MongoDB.',
      'Performed CRUD operations, debugged issues across frontend and backend modules, and used Git/GitHub for version control.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git / GitHub'],
  },
  {
    id: 'silan',
    title: 'Full Stack Web Developer Intern',
    company: 'Silan Software Pvt. Ltd.',
    location: 'India',
    period: 'Feb 2025 – Apr 2025',
    current: false,
    description:
      'Contributed to a web learning platform and company website with focus on Node.js backend services and API integration.',
    achievements: [
      'Worked on a learning platform and company website in an engineering team.',
      'Assisted with backend development and REST API integration using Node.js.',
    ],
    technologies: ['Node.js', 'JavaScript', 'HTML5', 'CSS3', 'API Integration'],
  },
];

const Experience = () => {
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-emerald-400 mb-2">
              Career Timeline
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
              Professional Experience
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
              Progression from full-stack internship and trainee engineering into hospital
              management product development.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsScheduleModalOpen(true)}
            className="liquid-btn-primary px-6 py-3 text-sm sm:text-base self-start md:self-auto"
          >
            <Calendar size={18} />
            <span>Schedule a Call</span>
          </button>
        </motion.div>

        <motion.div
          variants={staggerGrid}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="relative pl-0 md:pl-10 space-y-6"
        >
          {/* Left vertical rail on md+ */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-3.5 top-4 bottom-4 w-0.5 bg-gradient-to-b from-emerald-400 via-sky-400 to-sky-200 dark:from-emerald-400 dark:via-sky-500 dark:to-sky-900 rounded-full"
          />

          {EXPERIENCES.map((exp) => (
            <motion.article
              key={exp.id}
              variants={staggerCard}
              className="relative"
            >
              {/* Timeline node */}
              <div
                aria-hidden="true"
                className={`hidden md:flex absolute -left-[33px] top-8 w-4 h-4 rounded-full border-2 border-white dark:border-ocean-950 shadow-sm items-center justify-center ${
                  exp.current ? 'bg-emerald-500 ring-4 ring-emerald-400/25' : 'bg-sky-500'
                }`}
              />

              <div className="liquid-glass-card p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {exp.title}
                      </h3>
                      {exp.current && (
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100/90 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 border border-emerald-300/60 dark:border-emerald-400/30">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-sky-700 dark:text-sky-300">
                      <Briefcase size={16} />
                      <span>{exp.company}</span>
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Calendar size={14} className="text-sky-600 dark:text-sky-400" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                      <MapPin size={14} className="text-emerald-600 dark:text-emerald-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {exp.description}
                </p>

                <ul className="space-y-2 mb-5">
                  {exp.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0"
                      />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-sky-200/50 dark:border-sky-400/15">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-xl text-xs font-medium bg-white/75 dark:bg-ocean-900/65 text-slate-800 dark:text-sky-100 border border-sky-200/60 dark:border-sky-400/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <ScheduleModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
      />
    </section>
  );
};

export default Experience;
