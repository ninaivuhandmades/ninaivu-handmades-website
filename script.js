const floatingBrand = document.querySelector('.floating-brand');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

// Dock the large opening logo into the header without allowing it to escape the viewport.
let scrollTicking = false;
function updateBrand() {
  if (!floatingBrand) return;
  floatingBrand.classList.toggle('is-scrolled', window.scrollY > 110);
  scrollTicking = false;
}
window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateBrand);
    scrollTicking = true;
  }
}, { passive: true });
updateBrand();

// Reveal each major section gently as it enters the viewport.
const revealItems = document.querySelectorAll(
  '.collection-card, .process-grid article, .catalogue-art, .catalogue-copy, .magical-copy, .magical-visual, .contact > div'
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
