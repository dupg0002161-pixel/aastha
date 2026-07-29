// ===========================================================
// AASTHA LANDING PAGE — interactions
// ===========================================================
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------------- NAV: shrink on scroll + mobile burger ---------------- */
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

let lastScroll = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  nav.classList.toggle('is-scrolled', y > 20);
  lastScroll = y;
}, { passive: true });

burger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* ---------------- Active nav link on scroll ---------------- */
const sections = ['about','approach','services','checkin','words','faq']
  .map(id => document.getElementById(id))
  .filter(Boolean);
const navAnchors = document.querySelectorAll('[data-nav]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

sections.forEach(sec => navObserver.observe(sec));

/* ---------------- Scroll-reveal for sections ---------------- */
document.querySelectorAll('.section, .note, .card, .sticky').forEach(el => {
  el.setAttribute('data-reveal', '');
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

/* ---------------- Mood check-in widget ---------------- */
const moodMessages = {
  anxious: {
    title: 'That racing feeling is real — let\'s slow it down.',
    body: 'Try box breathing: in for 4, hold for 4, out for 4, hold for 4. Repeat it four times. Your body believes it before your mind does.',
  },
  low: {
    title: 'It\'s okay to just be here right now.',
    body: 'Name one small, doable thing — a glass of water, opening a window, texting one person. Low days don\'t need to be fixed today, just gently moved through.',
  },
  overwhelmed: {
    title: 'One thing at a time. That\'s the whole plan.',
    body: 'Pick the single next physical action — not the whole list. Stand up, stretch, and name 5 things you can see around you right now.',
  },
  okay: {
    title: 'Okay-ish is a perfectly good place to be.',
    body: 'This might be a good moment to jot down one thing that\'s working for you lately, so future-you has it on record.',
  },
  calm: {
    title: 'Let\'s help this feeling stay a little longer.',
    body: 'Notice what\'s around this calm — the light, the sounds, your breathing. Calm is worth remembering on the harder days.',
  },
};

const moodButtons = document.querySelectorAll('.mood__btn');
const moodResult = document.getElementById('moodResult');

moodButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    moodButtons.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    const mood = btn.dataset.mood;
    const color = btn.dataset.color;
    const data = moodMessages[mood];

    moodResult.className = 'mood__result is-' + color;
    moodResult.innerHTML = `
      <h4>${data.title}</h4>
      <p>${data.body}</p>
    `;
  });
});

/* ---------------- Draggable testimonial strip ---------------- */
const strip = document.getElementById('strip');
const track = document.getElementById('stripTrack');
const prevBtn = document.getElementById('stripPrev');
const nextBtn = document.getElementById('stripNext');

let isDown = false;
let startX = 0;
let scrollStart = 0;

const dragStart = (x) => {
  isDown = true;
  strip.classList.add('is-dragging');
  startX = x;
  scrollStart = track.scrollLeft;
};
const dragMove = (x) => {
  if (!isDown) return;
  const delta = x - startX;
  track.scrollLeft = scrollStart - delta;
};
const dragEnd = () => {
  isDown = false;
  strip.classList.remove('is-dragging');
};

strip.addEventListener('mousedown', (e) => dragStart(e.pageX));
window.addEventListener('mousemove', (e) => dragMove(e.pageX));
window.addEventListener('mouseup', dragEnd);

strip.addEventListener('touchstart', (e) => dragStart(e.touches[0].pageX), { passive: true });
strip.addEventListener('touchmove', (e) => dragMove(e.touches[0].pageX), { passive: true });
strip.addEventListener('touchend', dragEnd);

const scrollByCard = (dir) => {
  const card = track.querySelector('.sticky');
  const gap = 22; // matches CSS gap
  const distance = (card ? card.offsetWidth : 280) + gap;
  track.scrollBy({ left: dir * distance, behavior: 'smooth' });
};
prevBtn.addEventListener('click', () => scrollByCard(-1));
nextBtn.addEventListener('click', () => scrollByCard(1));

/* ---------------- Booking form validation ---------------- */
const form = document.getElementById('bookingForm');
const formStatus = document.getElementById('formStatus');

const validators = {
  name: (v) => v.trim().length >= 2 || 'Please share your name.',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'That email doesn\'t look quite right.',
  service: (v) => v !== '' || 'Please pick what brings you here.',
};

function setFieldError(field, message) {
  const row = form.querySelector(`#${field}`).closest('.form__row');
  const errorEl = form.querySelector(`[data-error-for="${field}"]`);
  if (message) {
    row.classList.add('has-error');
    errorEl.textContent = message;
  } else {
    row.classList.remove('has-error');
    errorEl.textContent = '';
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  Object.entries(validators).forEach(([field, check]) => {
    const value = form.elements[field].value;
    const result = check(value);
    if (result !== true) {
      setFieldError(field, result);
      valid = false;
    } else {
      setFieldError(field, null);
    }
  });

  if (!valid) {
    formStatus.style.color = '#c85c5c';
    formStatus.textContent = 'Please check the highlighted fields above.';
    return;
  }

  // NOTE for whoever deploys this: this is a front-end-only demo.
  // Wire this up to a real endpoint (Formspree, Getform, a Calendly
  // embed, or your own backend / email service) before going live.
  formStatus.style.color = '';
  formStatus.textContent = 'Thank you — your message is on its way to Aastha. She\'ll be in touch soon. 🤍';
  form.reset();
  document.querySelectorAll('.form__row').forEach(r => r.classList.remove('has-error'));
});
