// 1. Dark / Light Mode Toggle
const themeToggleBtn = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark-theme', isDark);

  if (themeToggleBtn) {
    themeToggleBtn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    themeToggleBtn.setAttribute(
      'aria-label',
      isDark ? 'Switch to light mode' : 'Switch to dark mode'
    );
  }
}

if (savedTheme === 'dark') {
  applyTheme('dark');
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
  });
}

// 2. Contact Form Validation (Email + Required Fields)
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');
const formStatus = document.getElementById('form-status');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldError(inputEl, errorEl, message) {
  if (!inputEl || !errorEl) return;
  errorEl.textContent = message;
  inputEl.classList.toggle('input-error', Boolean(message));
  inputEl.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function validateEmail() {
  const emailValue = emailInput.value.trim();
  if (!emailValue) {
    setFieldError(emailInput, emailError, 'Please enter your email address.');
    return false;
  }
  if (!EMAIL_PATTERN.test(emailValue)) {
    setFieldError(
      emailInput,
      emailError,
      'Please enter a valid email address (e.g., name@example.com).'
    );
    return false;
  }
  setFieldError(emailInput, emailError, '');
  return true;
}

function validateRequiredField(inputEl, errorEl, label) {
  const value = inputEl.value.trim();
  if (!value) {
    setFieldError(inputEl, errorEl, `Please enter your ${label}.`);
    return false;
  }
  setFieldError(inputEl, errorEl, '');
  return true;
}

if (contactForm) {
  emailInput.addEventListener('input', () => {
    if (emailError.textContent) {
      validateEmail();
    }
  });

  nameInput.addEventListener('input', () => {
    if (nameError.textContent) {
      validateRequiredField(nameInput, nameError, 'name');
    }
  });

  messageInput.addEventListener('input', () => {
    if (messageError.textContent) {
      validateRequiredField(messageInput, messageError, 'message');
    }
  });

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = '';

    const isNameValid = validateRequiredField(nameInput, nameError, 'name');
    const isEmailValid = validateEmail();
    const isMessageValid = validateRequiredField(messageInput, messageError, 'message');

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      if (!isNameValid) {
        nameInput.focus();
      } else if (!isEmailValid) {
        emailInput.focus();
      } else {
        messageInput.focus();
      }
      return;
    }

    formStatus.textContent = 'Thank you! Your message has been validated and is ready to send.';
    contactForm.reset();
  });
}

// 3. Back to Top Button on Scroll
const backToTopBtn = document.getElementById('back-to-top');
const SCROLL_THRESHOLD = 280;

function toggleBackToTop() {
  if (!backToTopBtn) return;
  if (window.scrollY > SCROLL_THRESHOLD) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
}

if (backToTopBtn) {
  window.addEventListener('scroll', toggleBackToTop, { passive: true });
  toggleBackToTop();

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
