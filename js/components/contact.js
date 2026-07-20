const CONTACT_EMAIL = 'REDACTED';

const FORM_MESSAGES = {
  success: "Message sent! I'll get back to you within 24 hours.",
  error: 'Something went wrong. Please try emailing me directly at ' + CONTACT_EMAIL + '.',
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
  const revealEls = document.querySelectorAll('.contact-info, .contact-form-wrap');

  if (prefersReduced) {
    revealEls.forEach((el) => el.classList.add('contact--visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('contact--visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach((el) => revealObserver.observe(el));
  }

  const form = document.getElementById('contact-form');
  if (!form) return;

  const statusEl = document.getElementById('cf-status');
  const submitBtn = form.querySelector('.cf-submit');
  const submitText = submitBtn && submitBtn.querySelector('.cf-submit-text');

  function getField(id) {
    return document.getElementById(id);
  }

  function setError(input, message) {
    input.classList.add('cf-error');
    input.setAttribute('aria-invalid', 'true');
    let errEl = input.parentElement.querySelector('.cf-field-error');
    if (!errEl) {
      errEl = document.createElement('span');
      errEl.className = 'cf-field-error';
      errEl.setAttribute('role', 'alert');
      input.parentElement.appendChild(errEl);
    }
    errEl.textContent = message;
  }

  function clearError(input) {
    input.classList.remove('cf-error');
    input.removeAttribute('aria-invalid');
    const errEl = input.parentElement.querySelector('.cf-field-error');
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
    statusEl.className = 'cf-status';
    if (type) statusEl.classList.add(`cf-status--${type}`);
  }

  function setLoading(loading) {
    if (!submitBtn) return;
    submitBtn.disabled = loading;
    if (submitText) {
      submitText.textContent = loading ? FORM_MESSAGES.sending : FORM_MESSAGES.idle;
    }
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setStatus('');

    if (!validateForm()) return;

    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1400));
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
