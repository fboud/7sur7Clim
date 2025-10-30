// Navbar scroll shadow
const navbar = document.getElementById('navbar');
const onScroll = () => {
  if (!navbar) return;
  const top = window.scrollY || document.documentElement.scrollTop;
  navbar.classList.toggle('scrolled', top > 10);
};
window.addEventListener('scroll', onScroll);
onScroll();

// Mobile menu toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
  navMenu.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => navMenu.classList.remove('open'))
  );
}

// Smooth anchors (enhanced)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top: y, behavior: 'smooth' });
  });
});

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => io.observe(el));
}

// Testimonials slider
const track = document.getElementById('sliderTrack');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
if (track && prev && next) {
  const getStep = () => track.firstElementChild?.getBoundingClientRect().width || 300;
  prev.addEventListener('click', () => track.scrollBy({ left: -getStep() - 18, behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: getStep() + 18, behavior: 'smooth' }));
}

// Accordion
document.querySelectorAll('.accordion__item').forEach(item => {
  const btn = item.querySelector('.accordion__toggle');
  if (!btn) return;
  btn.addEventListener('click', () => item.classList.toggle('active'));
});

// Contact form (Formspree or mailto fallback)
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');
if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const data = new FormData(form);
    const hasHoney = (data.get('_gotcha') || '').toString().trim().length > 0;
    if (hasHoney) return; // bot
    const name = data.get('nom') || '';
    const tel = data.get('telephone') || '';
    const email = data.get('email') || '';
    const commune = data.get('commune') || '';
    const service = data.get('service') || '';
    const message = data.get('message') || '';
    const payload = {
      nom: String(name),
      telephone: String(tel),
      email: String(email),
      commune: String(commune),
      service: String(service),
      message: String(message)
    };

    const endpoint = (form.getAttribute('data-formspree') || '').trim();
    statusEl && (statusEl.textContent = 'Envoi en cours...');

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: new FormData(form)
        });
        if (res.ok) {
          statusEl && (statusEl.textContent = 'Merci ! Votre message a été envoyé.');
          form.reset();
          return;
        }
        throw new Error('Formspree error');
      }
      // Fallback to mailto
      const subject = encodeURIComponent(`Demande de devis — ${service}`);
      const body = encodeURIComponent(
        `Nom: ${payload.nom}\nTéléphone: ${payload.telephone}\nEmail: ${payload.email}\nCommune: ${payload.commune}\nService: ${payload.service}\n\nMessage:\n${payload.message}`
      );
      window.location.href = `mailto:contact@votre-domaine-guadeloupe.example?subject=${subject}&body=${body}`;
      statusEl && (statusEl.textContent = 'Ouverture de votre client email...');
    } catch (err) {
      statusEl && (statusEl.textContent = "Une erreur est survenue. Réessayez ou appelez-nous.");
    }
  });
}

// Back to top
const backToTop = document.getElementById('backToTop');
const onScrollBtn = () => {
  if (!backToTop) return;
  backToTop.classList.toggle('visible', window.scrollY > 400);
};
window.addEventListener('scroll', onScrollBtn);
onScrollBtn();
backToTop && backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Dynamic year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());


