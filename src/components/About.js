import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, ShieldCheck, Workflow } from 'lucide-react';
import {
  sectionReveal,
  staggerGrid,
  staggerCard,
  DEFAULT_VIEWPORT,
} from '../utils/animations';

const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'College of Engineering Bhubaneswar',
    period: 'Jul 2025 – Jul 2027 (Expected)',
    location: 'Bhubaneswar, India',
    detail: 'Focused on software engineering, database architecture, and distributed web systems.',
    badge: 'In Progress',
  },
  {
    degree: 'B.Sc. in Information Technology and Management',
    institution: 'Lakshya Institute of Technology',
    period: 'Jul 2022 – Jul 2025',
    location: 'Bhubaneswar, India',
    detail: 'Graduated with strong foundations in programming, databases, and IT management.',
    badge: 'CGPA: 8.00',
  },
];

const CERTIFICATIONS = [
  { title: 'Full Stack Web Development', issuer: 'Apna College' },
  { title: 'JavaScript', issuer: 'HackerRank' },
  { title: 'SQL', issuer: 'HackerRank' },
  { title: 'Node.js', issuer: 'NxtWave' },
];

const About = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="max-w-3xl mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-emerald-400 mb-2">
            About &amp; Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Engineering reliable products from operational requirements to production
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            I am an early-career Full Stack Developer experienced in React.js, Node.js,
            Express.js, JavaScript, MongoDB, and PostgreSQL. Currently contributing as a
            MERN Stack Developer at Naval Solutions Pvt. Ltd. on hospital management
            software, I specialize in REST APIs, relational &amp; NoSQL schema design,
            JWT/Bcrypt authentication, role-based access control, and real-time workflows.
          </p>
        </motion.div>

        <motion.div
          variants={staggerGrid}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          {/* Focus Pillars */}
          <motion.div
            variants={staggerCard}
            className="lg:col-span-5 liquid-glass-card p-6 sm:p-7 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                  <Workflow size={19} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Product &amp; Workflow Translation
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    Preparing product documentation and turning complex hospital and
                    academic operational workflows into clean, maintainable technical
                    modules.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                  <ShieldCheck size={19} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Security, Real-Time &amp; AI Integration
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    Hands-on experience implementing RBAC, JWT &amp; Bcrypt protection,
                    Socket.IO / WebRTC live monitoring, and grounded Google Gemini API
                    workflows.
                  </p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div className="pt-5 border-t border-sky-200/50 dark:border-sky-400/15">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-3">
                <Award size={15} className="text-emerald-600 dark:text-emerald-400" />
                <span>Certifications</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="px-3.5 py-2.5 rounded-xl bg-white/70 dark:bg-ocean-900/55 border border-sky-200/50 dark:border-sky-400/15"
                  >
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      {cert.title}
                    </p>
                    <p className="text-[11px] text-sky-700 dark:text-emerald-300">
                      {cert.issuer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-6">
            {EDUCATION.map((edu) => (
              <motion.div
                key={edu.degree}
                variants={staggerCard}
                className="liquid-glass-card p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-100 to-emerald-100 dark:from-sky-500/20 dark:to-emerald-500/20 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0 border border-sky-200/60 dark:border-sky-400/20">
                    <GraduationCap size={20} />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-semibold text-sky-700 dark:text-sky-300">
                      {edu.institution}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {edu.period} · {edu.location}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 pt-1 leading-relaxed">
                      {edu.detail}
                    </p>
                  </div>
                </div>
                <span className="self-start shrink-0 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100/90 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 border border-emerald-300/50 dark:border-emerald-400/30">
                  {edu.badge}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
