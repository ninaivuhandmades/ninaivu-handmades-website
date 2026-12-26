const floatingBrand = document.querySelector('.floating-brand');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

function updateBrand() {
  if (!floatingBrand) return;
  floatingBrand.classList.toggle('is-scrolled', window.scrollY > 70);
}
updateBrand();
window.addEventListener('scroll', updateBrand, { passive: true });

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
