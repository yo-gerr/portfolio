import { addDoc, collection, serverTimestamp } from 'https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js';
import { db } from '../firebase.js';

const CONTACT_LIMIT = 5;
const CONTACT_COOLDOWN_MS = 5 * 60 * 1000;
const CONTACT_LIMIT_STORAGE_KEY = 'contact-submission-limits';

const FORM_MESSAGES = {
  success: "Message sent! I'll get back to you within 24 hours.",
  error: 'Something went wrong. Please try again later.',
  cooldown: 'Please wait five minutes before sending another message.',
  dailyLimit: 'You have reached the five-message daily limit. Please try again tomorrow.',
  sending: 'Sending\u2026',
  sent: 'Sent \u2713',
  idle: 'Send Message'
};

const VALIDATION_MESSAGES = {
  nameRequired: 'Please enter your name.',
  emailRequired: 'Please enter your email address.',
  emailInvalid: 'Please enter a valid email address.',
  subjectRequired: 'Please enter a subject.',
  messageRequired: 'Please enter a message (at least 10 characters).'
};

export function initializeContactSection() {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = document.querySelectorAll('.contact-info[data-reveal], .contact-form-cell[data-reveal]');

  if (prefersReduced) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  const form = document.getElementById('contact-form');
  if (!form) return;

  const statusEl = document.getElementById('cf-status');
  const submitBtn = form.querySelector('.btn--accent');
  const submitText = submitBtn && submitBtn.querySelector('.submit-label');
  const honeypot = form.querySelector('[name="website"]');

  function getField(id) {
    return document.getElementById(id);
  }

  function setError(input, message) {
    input.classList.add('form-field--invalid');
    input.setAttribute('aria-invalid', 'true');
    let errEl = input.parentElement.querySelector('.field-msg');
    if (!errEl) {
      errEl = document.createElement('span');
      errEl.className = 'field-msg';
      errEl.setAttribute('role', 'alert');
      input.parentElement.appendChild(errEl);
    }
    errEl.textContent = message;
  }

  function clearError(input) {
    input.classList.remove('form-field--invalid');
    input.removeAttribute('aria-invalid');
    const errEl = input.parentElement.querySelector('.field-msg');
    if (errEl) errEl.textContent = '';
  }

  function validateForm() {
    let valid = true;
    const nameEl = getField('cf-name');
    const emailEl = getField('cf-email');
    const subjectEl = getField('cf-subject');
    const messageEl = getField('cf-message');

    clearError(nameEl);
    clearError(emailEl);
    clearError(subjectEl);
    clearError(messageEl);

    if (!nameEl.value.trim()) {
      setError(nameEl, VALIDATION_MESSAGES.nameRequired);
      valid = false;
    }

    const emailVal = emailEl.value.trim();
    if (!emailVal) {
      setError(emailEl, VALIDATION_MESSAGES.emailRequired);
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      setError(emailEl, VALIDATION_MESSAGES.emailInvalid);
      valid = false;
    }

    if (!subjectEl.value.trim()) {
      setError(subjectEl, VALIDATION_MESSAGES.subjectRequired);
      valid = false;
    }

    if (!messageEl.value.trim() || messageEl.value.trim().length < 10) {
      setError(messageEl, VALIDATION_MESSAGES.messageRequired);
      valid = false;
    }

    return valid;
  }

  ['cf-name', 'cf-email', 'cf-subject', 'cf-message'].forEach((id) => {
    const el = getField(id);
    if (el) el.addEventListener('input', () => clearError(el));
  });

  function setStatus(msg, type) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.className = 'form-status';
    if (type) statusEl.classList.add(`form-status--${type}`);
  }

  function setLoading(loading) {
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    if (submitText) {
      submitText.textContent = loading ? FORM_MESSAGES.sending : FORM_MESSAGES.idle;
    }
  }

  function getSubmissionLimits() {
    try {
      const stored = JSON.parse(localStorage.getItem(CONTACT_LIMIT_STORAGE_KEY) || '{}');
      const today = new Date().toISOString().slice(0, 10);
      const timestamps = Array.isArray(stored.timestamps) ? stored.timestamps.filter(Number.isFinite) : [];
      return {
        timestamps: stored.day === today ? timestamps : [],
        lastSentAt: Number.isFinite(stored.lastSentAt) ? stored.lastSentAt : 0,
        day: today
      };
    } catch {
      return { timestamps: [], lastSentAt: 0, day: new Date().toISOString().slice(0, 10) };
    }
  }

  function getLimitMessage() {
    const limits = getSubmissionLimits();
    const now = Date.now();
    if (limits.timestamps.length >= CONTACT_LIMIT) return FORM_MESSAGES.dailyLimit;
    if (now - limits.lastSentAt < CONTACT_COOLDOWN_MS) return FORM_MESSAGES.cooldown;
    return '';
  }

  function recordSubmission() {
    const limits = getSubmissionLimits();
    const now = Date.now();
    try {
      localStorage.setItem(CONTACT_LIMIT_STORAGE_KEY, JSON.stringify({
        day: limits.day,
        lastSentAt: now,
        timestamps: [...limits.timestamps, now].slice(-CONTACT_LIMIT)
      }));
    } catch {
      // The form still works when browser storage is unavailable.
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setStatus('');

    if (!validateForm()) return;

    const limitMessage = getLimitMessage();
    if (limitMessage) {
      setStatus(limitMessage, 'error');
      return;
    }

    if (honeypot && honeypot.value.trim()) {
      form.reset();
      setStatus(FORM_MESSAGES.success, 'success');
      return;
    }

    setLoading(true);

    try {
      await addDoc(collection(db, 'contactSubmissions'), {
        name: getField('cf-name').value.trim(),
        email: getField('cf-email').value.trim().toLowerCase(),
        subject: getField('cf-subject').value.trim(),
        message: getField('cf-message').value.trim(),
        status: 'new',
        createdAt: serverTimestamp()
      });
      recordSubmission();
      setStatus(FORM_MESSAGES.success, 'success');
      form.reset();
      if (submitText) submitText.textContent = FORM_MESSAGES.sent;
      setTimeout(() => {
        if (submitText) submitText.textContent = FORM_MESSAGES.idle;
      }, 3000);
    } catch {
      setStatus(FORM_MESSAGES.error, 'error');
    } finally {
      setLoading(false);
    }
  });
}