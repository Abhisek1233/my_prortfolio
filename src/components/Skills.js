import React from 'react';
import { motion } from 'framer-motion';
import javascriptLogo from '../assets/tech/javascript.svg';
import typescriptLogo from '../assets/tech/typescript.svg';
import pythonLogo from '../assets/tech/python.svg';
import sqlLogo from '../assets/tech/sql.svg';
import reactLogo from '../assets/tech/react.svg';
import nextjsLogo from '../assets/tech/nextjs.svg';
import viteLogo from '../assets/tech/vite.svg';
import tailwindLogo from '../assets/tech/tailwindcss.svg';
import muiLogo from '../assets/tech/mui.svg';
import html5Logo from '../assets/tech/html5.svg';
import css3Logo from '../assets/tech/css3.svg';
import reactQueryLogo from '../assets/tech/reactquery.svg';
import figmaLogo from '../assets/tech/figma.svg';
import leafletLogo from '../assets/tech/leaflet.svg';
import nodejsLogo from '../assets/tech/nodejs.svg';
import expressLogo from '../assets/tech/express.svg';
import nestjsLogo from '../assets/tech/nestjs.svg';
import socketioLogo from '../assets/tech/socketio.svg';
import swaggerLogo from '../assets/tech/swagger.svg';
import zodLogo from '../assets/tech/zod.svg';
import postgresqlLogo from '../assets/tech/postgresql.svg';
import mongodbLogo from '../assets/tech/mongodb.svg';
import prismaLogo from '../assets/tech/prisma.svg';
import redisLogo from '../assets/tech/redis.svg';
import jwtLogo from '../assets/tech/jwt.svg';
import lockLogo from '../assets/tech/lock.svg';
import geminiLogo from '../assets/tech/gemini.svg';
import webrtcLogo from '../assets/tech/webrtc.svg';
import whatsappLogo from '../assets/tech/whatsapp.svg';
import mailLogo from '../assets/tech/mail.svg';
import gitLogo from '../assets/tech/git.svg';
import githubLogo from '../assets/tech/github.svg';
import dockerLogo from '../assets/tech/docker.svg';
import vitestLogo from '../assets/tech/vitest.svg';
import postmanLogo from '../assets/tech/postman.svg';
import vscodeLogo from '../assets/tech/vscode.svg';
import vercelLogo from '../assets/tech/vercel.svg';
import renderLogo from '../assets/tech/render.svg';
import {
  sectionReveal,
  staggerGrid,
  staggerCard,
  DEFAULT_VIEWPORT,
} from '../utils/animations';

const SKILL_GROUPS = [
  {
    title: 'Languages',
    headerLogo: typescriptLogo,
    headerAlt: 'TypeScript and JavaScript languages',
    tone: 'sky',
    items: [
      { name: 'JavaScript (ES6+)', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'SQL', logo: sqlLogo },
    ],
  },
  {
    title: 'Frontend & UI',
    headerLogo: reactLogo,
    headerAlt: 'React frontend technologies',
    tone: 'emerald',
    items: [
      { name: 'React.js', logo: reactLogo },
      { name: 'Next.js', logo: nextjsLogo },
      { name: 'Vite', logo: viteLogo },
      { name: 'Tailwind CSS', logo: tailwindLogo },
      { name: 'MUI', logo: muiLogo },
      { name: 'HTML5', logo: html5Logo },
      { name: 'CSS3', logo: css3Logo },
      { name: 'TanStack Query', logo: reactQueryLogo },
      { name: 'Leaflet', logo: leafletLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
  {
    title: 'Backend & APIs',
    headerLogo: nodejsLogo,
    headerAlt: 'Node.js and NestJS backend stack',
    tone: 'sky',
    items: [
      { name: 'Node.js', logo: nodejsLogo },
      { name: 'Express.js', logo: expressLogo },
      { name: 'NestJS', logo: nestjsLogo },
      { name: 'REST & OpenAPI', logo: swaggerLogo },
      { name: 'Socket.IO / WS', logo: socketioLogo },
      { name: 'Zod Validation', logo: zodLogo },
    ],
  },
  {
    title: 'Databases & Caching',
    headerLogo: postgresqlLogo,
    headerAlt: 'PostgreSQL, MongoDB, and Prisma databases',
    tone: 'emerald',
    items: [
      { name: 'PostgreSQL', logo: postgresqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Prisma ORM', logo: prismaLogo },
      { name: 'Redis / BullMQ', logo: redisLogo },
      { name: 'Database Design', logo: sqlLogo },
    ],
  },
  {
    title: 'Security, AI & APIs',
    headerLogo: geminiLogo,
    headerAlt: 'Security and AI integrations',
    tone: 'sky',
    items: [
      { name: 'JWT Auth', logo: jwtLogo },
      { name: 'RBAC & Bcrypt', logo: lockLogo },
      { name: 'Google Gemini API', logo: geminiLogo },
      { name: 'WebRTC', logo: webrtcLogo },
      { name: 'WhatsApp Cloud API', logo: whatsappLogo },
      { name: 'Web3Forms / Mail', logo: mailLogo },
    ],
  },
  {
    title: 'Tools, Testing & Cloud',
    headerLogo: dockerLogo,
    headerAlt: 'Docker, Git, testing, and cloud tools',
    tone: 'emerald',
    items: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'Docker', logo: dockerLogo },
      { name: 'Vitest / Supertest', logo: vitestLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Render', logo: renderLogo },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="max-w-3xl mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-emerald-400 mb-2">
            Technical Stack
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            Technologies &amp; engineering capabilities
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Production tools across TypeScript/React interfaces, Node.js &amp; NestJS
            APIs, PostgreSQL, MongoDB, Redis caching, AI integrations, and automated testing.
          </p>
        </motion.div>

        <motion.div
          variants={staggerGrid}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SKILL_GROUPS.map((group) => {
            const isSky = group.tone === 'sky';
            return (
              <motion.div
                key={group.title}
                variants={staggerCard}
                className="liquid-glass-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center p-2 border bg-white/90 dark:bg-white/95 shadow-sm ${
                        isSky
                          ? 'border-sky-200/80 dark:border-sky-300/40'
                          : 'border-emerald-200/80 dark:border-emerald-300/40'
                      }`}
                    >
                      <img
                        src={group.headerLogo}
                        alt={group.headerAlt}
                        className="w-6 h-6 object-contain"
                        loading="lazy"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {group.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium bg-white/80 dark:bg-ocean-900/70 text-slate-800 dark:text-sky-100 border border-sky-200/60 dark:border-sky-400/20 hover:border-emerald-400/65 dark:hover:border-emerald-400/45 transition-colors duration-200"
                      >
                        <span className="w-5 h-5 rounded-md bg-white/95 p-0.5 flex items-center justify-center shrink-0 shadow-xs">
                          <img
                            src={skill.logo}
                            alt={`${skill.name} logo`}
                            className="w-4 h-4 object-contain"
                            loading="lazy"
                          />
                        </span>
                        <span>{skill.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
