// Always begin at the Ninaivu logo splash instead of restoring a mid-page scroll position.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (window.scrollY > 0) window.scrollTo(0, 0);

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
// Reveal each major section gently as it enters the viewport.
const revealItems = document.querySelectorAll(
  '.collection-card, .process-grid article, .catalogue-art, .catalogue-copy, .contact > div'
);
revealItems.forEach((item, index) => {
  item.classList.add('reveal');
  item.style.transitionDelay = `${Math.min(index % 4, 3) * 90}ms`;
});
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

if (menuToggle && nav) {
  menuToggle.setAttribute('aria-label', 'Open navigation');
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }));
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menuToggle.contains(event.target)) {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    }
  });
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Logo moves from the centre to the header corner as you scroll.
const header = document.getElementById('siteHeader');
const splash = document.getElementById('splash');
const pairs = [
  [document.querySelector('.fly-logo'), header.querySelector('.brand img'), 0.38],
  [document.querySelector('.fly-name'), header.querySelector('.brand span'), 0.56]
];
function moveBrand() {
  const distance = splash.offsetHeight * 0.7;
  const t = Math.min(Math.max(scrollY / distance, 0), 1);
  const p = t * t * (3 - 2 * t);
  const vw = document.documentElement.clientWidth;
  pairs.forEach(([el, target, y]) => {
    const end = target.getBoundingClientRect();
    const w = el.offsetWidth, h = el.offsetHeight;
    const x0 = (vw - w) / 2, y0 = splash.offsetHeight * y - h / 2;
    const s = 1 + (end.width / w - 1) * p;
    const endTop = end.top - header.getBoundingClientRect().top;
    el.style.transform = `translate(${x0 + (end.left - x0) * p}px, ${y0 + (endTop - y0) * p}px) scale(${s})`;
    el.classList.add('ready');
  });
  header.classList.toggle('solid', t === 1);
}
addEventListener('scroll', () => requestAnimationFrame(moveBrand), { passive: true });
addEventListener('resize', moveBrand);
addEventListener('load', moveBrand);
document.fonts?.ready.then(moveBrand);
moveBrand();

// Text animations when a section comes into view.
const watch = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) e.target.classList.add('in');
}), { threshold: 0.3 });
document.querySelectorAll('.anim').forEach(el => watch.observe(el));

// Magical Frame: phone comes in, scans, then the video plays.
const stage = document.getElementById('mfStage');
const status = document.getElementById('mfStatus');
const video = stage.querySelector('video');
const useVideo = () => stage.classList.add('has-video');
if (video.readyState) useVideo(); else video.addEventListener('loadedmetadata', useVideo);
let timers = [];
const step = (cls, text) => {
  stage.classList.remove('scan', 'play');
  if (cls) stage.classList.add(cls);
  status.textContent = text;
};
function runDemo() {
  timers.forEach(clearTimeout);
  video.pause();
  step('', 'Point your phone at the frame');
  timers = [
    setTimeout(() => step('scan', 'Scanning the frame…'), 800),
    setTimeout(() => { step('play', 'Your memory is playing'); video.play().catch(() => {}); }, 4000),
    setTimeout(runDemo, 11000)
  ];
}
new IntersectionObserver(([e]) => {
  if (e.isIntersecting) runDemo();
  else { timers.forEach(clearTimeout); video.pause(); }
}, { threshold: 0.4 }).observe(stage);
