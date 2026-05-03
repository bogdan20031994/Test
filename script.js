// Mobile burger menu
const burger = document.getElementById('burger');
const mobileNav = document.getElementById('mobileNav');

burger.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
});

// Close mobile nav on link click
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileNav.classList.remove('open'));
});

// Smooth scroll offset for sticky header
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// Form validation & submission
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

function showError(fieldId, message) {
  const el = document.getElementById(fieldId + 'Error');
  const input = document.getElementById(fieldId);
  if (el) el.textContent = message;
  if (input) input.classList.add('error');
}

function clearError(fieldId) {
  const el = document.getElementById(fieldId + 'Error');
  const input = document.getElementById(fieldId);
  if (el) el.textContent = '';
  if (input) input.classList.remove('error');
}

function validateForm() {
  let valid = true;

  const name = document.getElementById('name').value.trim();
  if (!name) {
    showError('name', 'Введите ваше имя');
    valid = false;
  } else {
    clearError('name');
  }

  const contact = document.getElementById('contact').value.trim();
  if (!contact) {
    showError('contact', 'Введите Telegram или Email');
    valid = false;
  } else {
    clearError('contact');
  }

  const service = document.getElementById('service').value;
  if (!service) {
    showError('service', 'Выберите тип проблемы');
    valid = false;
  } else {
    clearError('service');
  }

  const description = document.getElementById('description').value.trim();
  if (!description || description.length < 10) {
    showError('description', 'Опишите ситуацию подробнее (минимум 10 символов)');
    valid = false;
  } else {
    clearError('description');
  }

  const agree = document.getElementById('agree').checked;
  if (!agree) {
    showError('agree', 'Необходимо согласие на обработку данных');
    valid = false;
  } else {
    clearError('agree');
  }

  return valid;
}

// Clear errors on input
['name', 'contact', 'service', 'description'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', () => clearError(id));
});
document.getElementById('agree').addEventListener('change', () => clearError('agree'));

form.addEventListener('submit', function (e) {
  e.preventDefault();
  if (!validateForm()) return;

  submitBtn.disabled = true;
  submitBtn.textContent = 'Отправка...';

  // Simulate async submission (replace with real API call)
  setTimeout(() => {
    form.reset();
    submitBtn.style.display = 'none';
    formSuccess.classList.add('show');
    ['name', 'contact', 'service', 'description', 'agree'].forEach(id => clearError(id));
  }, 1200);
});

// Fade-in animation on scroll
const observerOptions = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.service-card, .advantage, .step').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
