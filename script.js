// Ninaivu Handmades — navigation and small page interactions
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const header = document.querySelector('.site-header');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function updateHeader() {
  if (header) header.classList.toggle('scrolled', window.scrollY > 35);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
