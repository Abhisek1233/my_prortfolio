import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  Calendar,
  Clock,
  User,
  Mail,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { sendPortfolioEmail, getMailProviderStatus } from '../utils/mailer';

let supportsDisplayTransitionCache;

function canTransitionDisplay() {
  if (supportsDisplayTransitionCache !== undefined) {
    return supportsDisplayTransitionCache;
  }
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  const initialDisplay = getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransitionCache =
    initialDisplay === 'block' && getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransitionCache;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

const TIME_SLOTS = [
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
];

const TOPICS = [
  'Full-Stack / MERN Opportunity',
  'Product Collaboration',
  'Technical Discussion',
  'General Chat',
];

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  duration: '30',
  topic: '',
  message: '',
};

const ScheduleModal = ({ isOpen, onClose }) => {
  const dialogRef = useRef(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const closeAnimated = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) {
      onClose();
      return;
    }

    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 400)),
        ]);
      }
      dialog.removeAttribute('data-closing');
    }

    if (dialog.open) {
      dialog.close();
    }
    onClose();
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (isOpen && !dialog.open) {
      dialog.removeAttribute('data-closing');
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      closeAnimated();
    }
    return undefined;
  }, [isOpen, closeAnimated]);

  // Handle Escape / cancel and light-dismiss fallback for Safari
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleCancel = (event) => {
      event.preventDefault();
      closeAnimated();
    };

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('close', handleClose);

    let cleanupPointer = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) {
          closeAnimated();
        }
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      cleanupPointer = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('close', handleClose);
      cleanupPointer();
    };
  }, [closeAnimated, onClose]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildCalendarMailto = () => {
    const subject = encodeURIComponent(
      `Call Request: ${formData.topic || 'Discussion'} (${formData.date} ${formData.time})`
    );
    const body = encodeURIComponent(
      `Hi Abhisek,\n\nI'd like to schedule a ${formData.duration}-minute call.\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'N/A'}\nDate: ${formData.date}\nTime: ${formData.time}\nTopic: ${formData.topic}\n\nNotes:\n${formData.message}`
    );
    return `mailto:abhisekbehera506@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!getMailProviderStatus().configured) {
      setSubmitStatus('ready');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('');
    try {
      await sendPortfolioEmail({
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: `Call Request: ${formData.topic || 'Discussion'} (${formData.date} ${formData.time} IST)`,
        message: `Call Duration: ${formData.duration} minutes\nPreferred Date: ${formData.date}\nPreferred Time: ${formData.time} IST\nTopic: ${formData.topic}\nPhone: ${formData.phone || 'Not provided'}\n\nNotes:\n${formData.message || 'None'}`,
      });
      setSubmitStatus('sent');
    } catch (error) {
      console.error('Schedule call email error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setFormData(INITIAL_FORM);
    setSubmitStatus('');
    closeAnimated();
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="schedule-dialog-title"
      className="liquid-dialog"
    >
      <div className="liquid-glass rounded-3xl max-h-[88dvh] overflow-y-auto text-slate-900 dark:text-slate-100">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-sky-200/50 dark:border-sky-400/15">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 text-white flex items-center justify-center shadow-sm">
              <Calendar size={19} />
            </div>
            <div>
              <h1
                id="schedule-dialog-title"
                className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
              >
                Schedule a Call
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Pick a preferred slot to discuss roles or projects
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeAnimated}
            aria-label="Close dialog"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-sky-100/70 dark:hover:bg-sky-400/15 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="schedule-name" className="text-sm font-medium">
                  <User size={14} className="inline mr-1.5 text-sky-600 dark:text-sky-400" />
                  Full Name *
                </label>
                <input
                  type="text"
                  id="schedule-name"
                  name="name"
                  autoComplete="name"
                  autoFocus
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="liquid-input"
                  placeholder="Your full name"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="schedule-email" className="text-sm font-medium">
                  <Mail size={14} className="inline mr-1.5 text-sky-600 dark:text-sky-400" />
                  Email Address *
                </label>
                <input
                  type="email"
                  id="schedule-email"
                  name="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="liquid-input"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="schedule-date" className="text-sm font-medium">
                  <Calendar size={14} className="inline mr-1.5 text-sky-600 dark:text-sky-400" />
                  Preferred Date *
                </label>
                <input
                  type="date"
                  id="schedule-date"
                  name="date"
                  min={today}
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="liquid-input"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="schedule-time" className="text-sm font-medium">
                  <Clock size={14} className="inline mr-1.5 text-sky-600 dark:text-sky-400" />
                  Preferred Time (IST) *
                </label>
                <select
                  id="schedule-time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="liquid-input"
                >
                  <option value="">Select time</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot} IST
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="schedule-duration" className="text-sm font-medium">
                  Duration
                </label>
                <select
                  id="schedule-duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className="liquid-input"
                >
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="45">45 minutes</option>
                  <option value="60">1 hour</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="schedule-topic" className="text-sm font-medium">
                  Topic *
                </label>
                <select
                  id="schedule-topic"
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  required
                  className="liquid-input"
                >
                  <option value="">Select topic</option>
                  {TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="schedule-message" className="text-sm font-medium">
                <MessageSquare size={14} className="inline mr-1.5 text-sky-600 dark:text-sky-400" />
                Notes (Optional)
              </label>
              <textarea
                id="schedule-message"
                name="message"
                rows={3}
                value={formData.message}
                onChange={handleChange}
                className="liquid-input resize-y"
                placeholder="Share agenda or meeting link preference..."
              />
            </div>

            <div aria-live="polite" role="status">
              {submitStatus === 'sent' && (
                <div className="p-4 rounded-2xl bg-emerald-100/90 dark:bg-emerald-500/20 border border-emerald-300 dark:border-emerald-400/35 text-emerald-950 dark:text-emerald-100 text-sm space-y-2">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 size={18} className="shrink-0 text-emerald-600 dark:text-emerald-300 mt-0.5" />
                    <span>
                      Call request sent for <strong>{formData.date}</strong> at{' '}
                      <strong>{formData.time} IST</strong>. I&apos;ll reply by email soon!
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="liquid-btn-secondary px-4 py-2 text-xs sm:text-sm"
                  >
                    Done
                  </button>
                </div>
              )}

              {submitStatus === 'ready' && (
                <div className="p-4 rounded-2xl bg-emerald-100/90 dark:bg-emerald-500/20 border border-emerald-300 dark:border-emerald-400/35 text-emerald-950 dark:text-emerald-100 text-sm space-y-2">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 size={18} className="shrink-0 text-emerald-600 dark:text-emerald-300 mt-0.5" />
                    <span>
                      Slot prepared for <strong>{formData.date}</strong> at{' '}
                      <strong>{formData.time} IST</strong>. Confirm via your email client:
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <a
                      href={buildCalendarMailto()}
                      className="liquid-btn-primary px-4 py-2 text-xs sm:text-sm"
                    >
                      <span>Send Invite Email</span>
                      <ExternalLink size={14} />
                    </a>
                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="liquid-btn-secondary px-4 py-2 text-xs sm:text-sm"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 rounded-2xl bg-rose-100/90 dark:bg-rose-500/20 border border-rose-300 dark:border-rose-400/35 text-rose-900 dark:text-rose-100 text-sm space-y-2">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle size={18} className="shrink-0 text-rose-600 dark:text-rose-300 mt-0.5" />
                    <span>Could not send directly right now. Send via your email app instead:</span>
                  </div>
                  <a
                    href={buildCalendarMailto()}
                    className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-2"
                  >
                    <span>Send Invite Email</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              )}
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={closeAnimated}
                className="flex-1 liquid-btn-secondary py-3 px-5 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 liquid-btn-primary py-3 px-5 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Calendar size={17} />
                <span>{isSubmitting ? 'Sending...' : 'Request Call'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </dialog>
  );
};

export default ScheduleModal;
