import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Linkedin,
  Github,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { sendPortfolioEmail, getMailProviderStatus } from '../utils/mailer';
import { sectionReveal, DEFAULT_VIEWPORT } from '../utils/animations';

const Contact = () => {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const validateField = (fieldName, value) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return `Please enter your ${fieldName}.`;
    }
    if (fieldName === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address.';
    }
    if (fieldName === 'message' && trimmed.length < 10) {
      return 'Please write at least 10 characters so I have enough context.';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      const nextErr = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: nextErr }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(formData.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Abhisek,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    return `mailto:abhisekbehera506@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nextErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      subject: validateField('subject', formData.subject),
      message: validateField('message', formData.message),
    };
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    const firstInvalidKey = Object.keys(nextErrors).find((key) => nextErrors[key]);
    if (firstInvalidKey) {
      const el = formRef.current?.querySelector(`[name="${firstInvalidKey}"]`);
      if (el) el.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      if (!getMailProviderStatus().configured) {
        setSubmitStatus('mailto-fallback');
        return;
      }

      await sendPortfolioEmail({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      });
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTouched({});
      setErrors({});
    } catch (error) {
      console.error('Email send error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'abhisekbehera506@gmail.com',
      link: 'mailto:abhisekbehera506@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91-7846809101',
      link: 'tel:+917846809101',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Bhubaneswar, Odisha, India',
      link: null,
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      url: 'https://github.com/Abhisek1233',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/abhisek-behera-a797b3273/',
    },
  ];

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={DEFAULT_VIEWPORT}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-emerald-400 mb-2">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            Let&apos;s build something meaningful
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Open to collaborating on full-stack products, hospital/healthcare workflows,
            and engineering opportunities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details */}
          <motion.div
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={DEFAULT_VIEWPORT}
            className="lg:col-span-5 liquid-glass-card p-6 sm:p-8 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Direct Channels
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Reach out directly via email or phone, or connect on LinkedIn and GitHub.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info) => {
                  const Icon = info.icon;
                  return (
                    <div
                      key={info.label}
                      className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/65 dark:bg-ocean-900/55 border border-sky-200/50 dark:border-sky-400/15"
                    >
                      <div className="w-11 h-11 rounded-xl bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                        <Icon size={19} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {info.label}
                        </p>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white hover:text-sky-700 dark:hover:text-emerald-300 transition-colors break-all"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-sky-200/50 dark:border-sky-400/15">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Profiles
              </p>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-btn-secondary px-4 py-2.5 text-sm"
                    >
                      <Icon size={17} />
                      <span>{social.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={sectionReveal}
            initial="hidden"
            whileInView="visible"
            viewport={DEFAULT_VIEWPORT}
            className="lg:col-span-7 liquid-glass-card p-6 sm:p-8"
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              aria-labelledby="contact-form-heading"
              className="space-y-5"
            >
              <h3 id="contact-form-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
                Send a Message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Full Name <span aria-hidden="true" className="text-sky-600 dark:text-emerald-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    enterKeyHint="next"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    aria-invalid={Boolean(touched.name && errors.name)}
                    aria-describedby={touched.name && errors.name ? 'contact-name-error' : undefined}
                    className="liquid-input"
                    placeholder="Your full name"
                  />
                  {touched.name && errors.name && (
                    <p id="contact-name-error" className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1">
                      <AlertCircle size={13} aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Email Address <span aria-hidden="true" className="text-sky-600 dark:text-emerald-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    aria-invalid={Boolean(touched.email && errors.email)}
                    aria-describedby={touched.email && errors.email ? 'contact-email-error' : undefined}
                    className="liquid-input"
                    placeholder="you@example.com"
                  />
                  {touched.email && errors.email && (
                    <p id="contact-email-error" className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1">
                      <AlertCircle size={13} aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-subject"
                  className="text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Subject <span aria-hidden="true" className="text-sky-600 dark:text-emerald-400">*</span>
                </label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  enterKeyHint="next"
                  value={formData.subject}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  aria-invalid={Boolean(touched.subject && errors.subject)}
                  aria-describedby={touched.subject && errors.subject ? 'contact-subject-error' : undefined}
                  className="liquid-input"
                  placeholder="Project collaboration, role, or inquiry"
                />
                {touched.subject && errors.subject && (
                  <p id="contact-subject-error" className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1">
                    <AlertCircle size={13} aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Message <span aria-hidden="true" className="text-sky-600 dark:text-emerald-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  aria-invalid={Boolean(touched.message && errors.message)}
                  aria-describedby={touched.message && errors.message ? 'contact-message-error' : undefined}
                  className="liquid-input resize-y min-h-[132px]"
                  placeholder="Share details about your project, timeline, or opportunity..."
                />
                {touched.message && errors.message && (
                  <p id="contact-message-error" className="text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1">
                    <AlertCircle size={13} aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full liquid-btn-primary py-3.5 px-6 text-base disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <div aria-live="polite" role="status">
                {submitStatus === 'success' && (
                  <div className="p-4 rounded-2xl bg-emerald-100/90 dark:bg-emerald-500/20 border border-emerald-300 dark:border-emerald-400/35 text-emerald-900 dark:text-emerald-100 text-sm flex items-center gap-2.5">
                    <CheckCircle2 size={18} className="shrink-0 text-emerald-600 dark:text-emerald-300" />
                    <span>Message sent successfully. I&apos;ll get back to you soon.</span>
                  </div>
                )}

                {submitStatus === 'mailto-fallback' && (
                  <div className="p-4 rounded-2xl bg-sky-100/90 dark:bg-sky-500/20 border border-sky-300 dark:border-sky-400/35 text-sky-950 dark:text-sky-100 text-sm space-y-2">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 size={18} className="shrink-0 text-sky-600 dark:text-sky-300 mt-0.5" />
                      <span>
                        Your message is ready. Email service keys aren&apos;t active in this local preview, so you can send it directly via your email client:
                      </span>
                    </div>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 font-semibold text-sky-700 dark:text-emerald-300 underline underline-offset-2"
                    >
                      <span>Open in Email App</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="p-4 rounded-2xl bg-rose-100/90 dark:bg-rose-500/20 border border-rose-300 dark:border-rose-400/35 text-rose-900 dark:text-rose-100 text-sm space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <AlertCircle size={18} className="shrink-0 text-rose-600 dark:text-rose-300" />
                      <span>Unable to submit right now. You can send it directly via email:</span>
                    </div>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-2"
                    >
                      <span>Email abhisekbehera506@gmail.com</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
