// ============================================
// E CAMP-1 2026 — Main Script
// ============================================

// --- Navbar scroll effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// --- Mobile nav toggle ---
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
});

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// --- Smooth-scroll active link highlight ---
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function highlightNav() {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 80) {
      current = section.getAttribute('id');
    }
  });
  navAnchors.forEach(a => {
    a.style.color = '';
    a.style.background = '';
    if (a.getAttribute('href') === `#${current}`) {
      a.style.color = 'var(--green)';
      a.style.background = 'var(--green-pale)';
    }
  });
}
window.addEventListener('scroll', highlightNav, { passive: true });

// --- Intersection Observer: scroll-reveal ---
const revealEls = document.querySelectorAll(
  '.pillar-card, .leader-card, .contact-card, .about-text, .cta-block, .pricing-card'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// --- Program cards staggered animation ---
const programCards = document.querySelectorAll('.program-card');
const programObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.getAttribute('data-delay') || '0');
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      programObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
programCards.forEach(card => programObserver.observe(card));

// --- Animated number counter for pricing ---
function animateCount(el, target, duration = 800) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start).toLocaleString('en-IN');
    if (start >= target) clearInterval(timer);
  }, 16);
}

const pricingObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.amount').forEach(el => {
        const val = parseInt(el.textContent.replace(/,/g, ''), 10);
        animateCount(el, val);
      });
      pricingObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.pricing-grid').forEach(el => pricingObserver.observe(el));
