const sections = ["home", "services", "cases", "about", "contact"];
const navLinks = sections.map(s => document.getElementById(`nav-${s}`));
window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach(section => {
    const el = document.getElementById(section);
    if (el && window.scrollY >= el.offsetTop - 80) {
      current = section;
    }
  });
  navLinks.forEach(link => link.classList.remove("active"));
  const activeLink = document.getElementById(`nav-${current}`);
  if (activeLink) activeLink.classList.add("active");
});

const contactForm = document.getElementById('contactForm');
const contactAlert = document.getElementById('contact-success');

if (contactForm && contactAlert) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopPropagation();
    if (contactForm.checkValidity()) {
      contactForm.classList.remove('was-validated');
      contactAlert.classList.remove('d-none');
      contactAlert.classList.add('show');
      contactForm.reset();
      setTimeout(() => {
        contactAlert.classList.remove('show');
        setTimeout(() => contactAlert.classList.add('d-none'), 150);
      }, 4000);
    } else {
      contactForm.classList.add('was-validated');
    }
  });
}

function hideContactAlert() {
  if (contactAlert) {
    contactAlert.classList.remove('show');
    setTimeout(() => contactAlert.classList.add('d-none'), 150);
  }
}

const quoteModalEl = document.getElementById("quoteModal");
const openQuoteBtn = document.querySelector('[data-bs-target="#quoteModal"]');
const quoteForm = document.getElementById("quoteForm");

if (openQuoteBtn && quoteModalEl) {
  openQuoteBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const bsModal = new bootstrap.Modal(quoteModalEl);
    bsModal.show();
  });
}

if (quoteForm && quoteModalEl) {
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Your quote request has been sent!");
    const bsModal = bootstrap.Modal.getInstance(quoteModalEl);
    if (bsModal) bsModal.hide();
    quoteForm.reset();
  });
}

const scrollSpy = new bootstrap.ScrollSpy(document.body, {
  target: '#navbarNav',
  offset: 70
});