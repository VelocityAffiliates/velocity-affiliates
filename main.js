/* ============================================
   VELOCITY AFFILIATES — MAIN JS
   ============================================ */

// ============================================
// NAVIGATION
// ============================================

const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav__toggle');
const navMobile = document.querySelector('.nav__mobile');

function handleScroll() {
  if (window.scrollY > 60) {
    header.classList.add('is-scrolled');
  } else {
    header.classList.remove('is-scrolled');
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

if (navToggle && navMobile) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.classList.toggle('is-open');
    if (isOpen) {
      navMobile.style.display = 'flex';
      requestAnimationFrame(() => navMobile.classList.add('is-open'));
    } else {
      navMobile.classList.remove('is-open');
      setTimeout(() => { navMobile.style.display = ''; }, 400);
    }
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navMobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('is-open');
      navMobile.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(() => { navMobile.style.display = ''; }, 400);
    });
  });
}

// Active nav link
(function setActiveNavLink() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link, .nav__mobile-link').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    const linkPage = href.split('/').pop();
    if (linkPage === currentPath) link.classList.add('is-active');
    else if (currentPath === '' && linkPage === 'index.html') link.classList.add('is-active');
  });
})();

// ============================================
// SCROLL REVEAL
// ============================================

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

// ============================================
// ANIMATED COUNTERS
// ============================================

function animateCounter(el, target, duration, suffix) {
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString() + suffix;
  }
  requestAnimationFrame(update);
}

if ('IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        const target   = parseInt(entry.target.dataset.counter, 10);
        const suffix   = entry.target.dataset.suffix || '';
        const duration = parseInt(entry.target.dataset.duration || '2000', 10);
        animateCounter(entry.target, target, duration, suffix);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));
}

// ============================================
// FORM HANDLING
// ============================================

document.querySelectorAll('[data-form]').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    const originalText = btn ? btn.textContent : '';
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Sending…';
      setTimeout(() => {
        btn.textContent = 'Message Sent';
        btn.style.background = '#2D6A4F';
        btn.style.borderColor = '#2D6A4F';
        setTimeout(() => {
          form.reset();
          btn.disabled = false;
          btn.textContent = originalText;
          btn.style.background = '';
          btn.style.borderColor = '';
        }, 3000);
      }, 1500);
    }
  });
});

// ============================================
// SMOOTH SCROLL
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ============================================
// PAGE TRANSITION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('page-transition');
});
