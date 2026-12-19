import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

const QUICK_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/Abhisek1233',
    icon: Github,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/abhisek-behera-a797b3273/',
    icon: Linkedin,
  },
  {
    name: 'Email',
    href: 'mailto:abhisekbehera506@gmail.com',
    icon: Mail,
  },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-4 sm:px-6 lg:px-8 pb-8 pt-6 relative">
      <div className="max-w-7xl mx-auto liquid-glass-card p-6 sm:p-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-sky-200/50 dark:border-sky-400/15">
          {/* Brand & Summary */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 text-white font-display font-bold text-sm flex items-center justify-center shadow-sm">
                AB
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Abhisek Behera
              </h3>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
              MERN Stack Developer at Naval Solutions Pvt. Ltd. building hospital
              operations software, AI-assisted exam systems, and role-based web
              applications with React, Node.js, MongoDB, and PostgreSQL.
            </p>
            <div className="flex gap-2.5">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target={social.href.startsWith('mailto') ? '_self' : '_blank'}
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="liquid-glass-pill w-10 h-10 rounded-xl flex items-center justify-center text-slate-700 dark:text-sky-100 hover:text-sky-600 dark:hover:text-emerald-300 transition-colors"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-600 dark:text-slate-300 hover:text-sky-700 dark:hover:text-emerald-300 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <a
                  href="mailto:abhisekbehera506@gmail.com"
                  className="hover:text-sky-700 dark:hover:text-emerald-300 transition-colors break-all"
                >
                  abhisekbehera506@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+917846809101"
                  className="hover:text-sky-700 dark:hover:text-emerald-300 transition-colors"
                >
                  +91-7846809101
                </a>
              </li>
              <li>Bhubaneswar, Odisha, India</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          <p>© {currentYear} Abhisek Behera. Crafted with React &amp; Tailwind CSS.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="liquid-btn-secondary px-4 py-2 text-xs sm:text-sm"
          >
            <span>Back to top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
