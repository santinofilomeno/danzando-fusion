/* ===================================================
   DANZANDO FUSIÓN — JavaScript
   =================================================== */

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── HAMBURGER MENU ──
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
// close on link click
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ── PARTICLES ──
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];

  const COLORS = [
    'rgba(124,58,237,',   // violet
    'rgba(236,72,153,',   // pink
    'rgba(251,191,36,',   // yellow
    'rgba(167,139,250,',  // violet-light
  ];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(true); }
    reset(random) {
      this.x    = Math.random() * W;
      this.y    = random ? Math.random() * H : H + 10;
      this.r    = Math.random() * 2.5 + .5;
      this.vx   = (Math.random() - .5) * .4;
      this.vy   = -(Math.random() * .6 + .2);
      this.col  = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.a    = Math.random() * .5 + .1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.y < -10) this.reset(false);
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.col + this.a + ')';
      ctx.fill();
    }
  }

  function init() {
    particles = Array.from({ length: 80 }, () => new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }

  resize();
  init();
  animate();
  window.addEventListener('resize', () => { resize(); init(); });
})();

// ── COUNTER ANIMATION ──
function animateCounter(el, target, suffix = '') {
  const duration = 2000;
  const start    = performance.now();
  const from     = 0;
  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 4);
    const val  = Math.round(from + (target - from) * ease);
    el.textContent = val;
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = target;
  }
  requestAnimationFrame(tick);
}

// ── INTERSECTION OBSERVER for counters & reveal ──
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const target = parseInt(el.dataset.target, 10);
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num, .metric-num').forEach(el => counterObserver.observe(el));

// ── SCROLL REVEAL ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

// Add reveal classes dynamically
function addReveal(selector, delay = 0) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    if (delay) el.classList.add(`reveal-delay-${(i % 4) + 1}`);
    revealObserver.observe(el);
  });
}

addReveal('.service-card', true);
addReveal('.gallery-item', true);
addReveal('.testimonial-card', true);
addReveal('.process-step', true);
addReveal('.metric-item', true);
addReveal('.section-header');
addReveal('.metrics-inner');

// ── GALLERY FILTER ──
const filterBtns  = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      const match = filter === 'all' || item.dataset.category === filter;
      item.style.transition = 'opacity .4s ease, transform .4s ease';
      if (match) {
        item.style.opacity   = '1';
        item.style.transform = 'scale(1)';
        item.style.display   = '';
      } else {
        item.style.opacity   = '0';
        item.style.transform = 'scale(.95)';
        setTimeout(() => { if (item.style.opacity === '0') item.style.display = 'none'; }, 400);
      }
    });
  });
});

// ── SMOOTH ACTIVE NAV LINK ──
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === `#${current}`) a.classList.add('active');
  });
}, { passive: true });

// ── HERO PARALLAX ──
const heroBgImg = document.querySelector('.hero-bg-img');
if (heroBgImg) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroBgImg.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
  }, { passive: true });
}

// ── SERVICE CARD MAGNETIC EFFECT ──
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top  - rect.height / 2;
    card.style.transform = `translateY(-6px) perspective(800px) rotateX(${-y / 30}deg) rotateY(${x / 30}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
  });
});

// ── CURSOR GLOW (desktop only) ──
if (window.innerWidth > 768) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 300px; height: 300px; border-radius: 50%;
    background: radial-gradient(circle, rgba(124,58,237,.12) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: opacity .3s ease;
    top: 0; left: 0;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}

// ── ACTIVE NAV LINK STYLE ──
const styleEl = document.createElement('style');
styleEl.textContent = `.nav-link.active { color: var(--violet-light) !important; }`;
document.head.appendChild(styleEl);

console.log('%c✨ Danzando Fusión — Website cargado!', 'color: #7c3aed; font-size: 16px; font-weight: bold;');
