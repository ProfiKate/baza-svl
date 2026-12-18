// ===== Burger menu =====
const burger = document.getElementById('burger');
const nav    = document.getElementById('nav');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});

nav.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ===== AOS init =====
try {
  AOS.init({
    duration: 600,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
  });
} catch (e) {}

// ===== Active nav link on scroll =====
const sections = document.querySelectorAll('section[id]');

// ===== Header scroll =====
const header = document.getElementById('header');
const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
  highlightNav();
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

function highlightNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = nav.querySelector(`[href="#${id}"]`);
    if (link) {
      link.classList.toggle('active', scrollY >= top && scrollY < top + height);
    }
  });
}

// ===== Smooth anchor scroll =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = header.offsetHeight + 8;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});

// ===== Infrastructure map =====
(function () {
  const map  = document.getElementById('infraMap');
  const list = document.getElementById('infraList');
  if (!map || !list) return;
  const zones = map.querySelectorAll('.infra-zone');
  const cards = list.querySelectorAll('.infra-card');
  let locked = null;

  function setZone(id) {
    map.classList.toggle('has-active', !!id);
    list.classList.toggle('has-active', !!id);
    map.classList.toggle('is-site', id === 'site');
    zones.forEach(z => z.classList.toggle('is-active', z.dataset.zone === id));
    cards.forEach(c => c.classList.toggle('is-active', c.dataset.zone === id));
  }

  function bind(el, id) {
    el.addEventListener('mouseenter', () => { if (!locked) setZone(id); });
    el.addEventListener('mouseleave', () => { if (!locked) setZone(null); });
    el.addEventListener('click', e => {
      e.stopPropagation();
      locked = locked === id ? null : id;
      setZone(locked);
    });
  }

  zones.forEach(z => bind(z, z.dataset.zone));
  cards.forEach(c => bind(c, c.dataset.zone));
  map.querySelectorAll('.infra-site').forEach(g => bind(g, 'site'));
  document.addEventListener('click', () => { locked = null; setZone(null); });
})();

// ===== Contact form =====
function handleFormSubmit() {
  var form     = document.getElementById('contactForm');
  var formNote = document.getElementById('formNote');
  var name     = form.querySelector('[name="name"]').value.trim();
  var phone    = form.querySelector('[name="phone"]').value.trim();

  if (!name || !phone) {
    formNote.style.color = '#e55';
    formNote.textContent = 'Пожалуйста, заполните имя и телефон.';
    return;
  }

  var message = form.querySelector('[name="message"]').value.trim();
  var text = encodeURIComponent(
    'Заявка с сайта BAZA SVL\nИмя: ' + name + '\nТелефон: ' + phone + (message ? '\nСообщение: ' + message : '')
  );
  var tgUrl = 'https://t.me/+375336654024?text=' + text;

  form.innerHTML =
    '<div class="form__success">' +
      '<div class="form__success-icon">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>' +
          '<polyline points="22 4 12 14.01 9 11.01"/>' +
        '</svg>' +
      '</div>' +
      '<h3>Заявка принята!</h3>' +
      '<p>Спасибо за обращение.<br>Мы свяжемся с вами в ближайшее время.</p>' +
      '<a href="' + tgUrl + '" target="_blank" rel="noopener" class="btn btn--outline form__success-tg">Написать в Telegram</a>' +
    '</div>';
}

// ===== Intersection observer for video autoplay on mobile =====
if ('IntersectionObserver' in window) {
  const videos = document.querySelectorAll('.service-card__video');
  const videoObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.isIntersecting ? entry.target.play() : entry.target.pause();
    });
  }, { threshold: 0.3 });
  videos.forEach(v => videoObserver.observe(v));
}
