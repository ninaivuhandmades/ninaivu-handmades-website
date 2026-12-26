// ============================================================
// Ninaivu Handmades — simple, easy-to-edit interactions
// ============================================================

// ---------- Mobile menu ----------
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

// Close the menu when a link inside it is tapped
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ---------- Header background on scroll ----------
const header = document.getElementById("siteHeader");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// ---------- Reveal cards & steps as they scroll into view ----------
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document
  .querySelectorAll(".card, .step, .testimonial, .scanning-photos img")
  .forEach((el) => revealObserver.observe(el));

// ---------- AR preview modal ----------
const arModal = document.getElementById("arModal");

function openArModal() {
  arModal.hidden = false;
  document.body.style.overflow = "hidden";
  arModal.querySelector(".modal-close").focus();
}

function closeArModal() {
  arModal.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("arBtnHero").addEventListener("click", (e) => {
  e.preventDefault();
  openArModal();
});

document.getElementById("arDemoBtn").addEventListener("click", openArModal);

arModal.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeArModal);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !arModal.hidden) closeArModal();
});

// ---------- Contact form (demo only — no backend in this version) ----------
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = contactForm.name.value.trim();
  const phone = contactForm.phone.value.trim();
  const message = contactForm.message.value.trim();

  // Reset previous states
  [contactForm.name, contactForm.phone, contactForm.message].forEach((f) =>
    f.classList.remove("error")
  );
  formNote.classList.remove("success", "error");

  // Simple validation
  let valid = true;
  if (!name) {
    contactForm.name.classList.add("error");
    valid = false;
  }
  if (!phone) {
    contactForm.phone.classList.add("error");
    valid = false;
  }
  if (!message) {
    contactForm.message.classList.add("error");
    valid = false;
  }

  if (!valid) {
    formNote.textContent = "Please fill in your name, phone number and message.";
    formNote.classList.add("error");
    return;
  }

  if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {
    contactForm.phone.classList.add("error");
    formNote.textContent = "That phone number doesn't look right — please check it.";
    formNote.classList.add("error");
    return;
  }

  // Demo success message — wire this to email/WhatsApp later if you wish
  formNote.textContent =
    "Thank you, " + name + "! We've received your enquiry and will reply within a day. (Demo — no message was actually sent.)";
  formNote.classList.add("success");
  contactForm.reset();
});
