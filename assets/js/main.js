/* ─────────────────────────────────────────────────────────────
   Rhofin — main.js
   ───────────────────────────────────────────────────────────── */

/* ── 1. NAV SCROLL EFFECT ─────────────────────────────────── */
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });
}


/* ── 2. REVEAL ON SCROLL ──────────────────────────────────── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


/* ── 3. MODAL OPEN / CLOSE ────────────────────────────────── */
const modal = document.getElementById('modal');

function openModal() {
  if (!modal) return;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// Trigger buttons
['nav-cta-btn', 'hero-briefing-btn', 'footer-access-btn'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', e => { e.preventDefault(); openModal(); });
});

// Close button
const modalCloseBtn = document.getElementById('modal-close-btn');
if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

// Click outside modal content
if (modal) {
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });
}

// Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal && modal.classList.contains('open')) closeModal();
});


/* ── 4. MODAL FORM SUBMISSION ─────────────────────────────── */
const modalForm    = document.getElementById('modal-form');
const modalSuccess = document.getElementById('modal-success');
const mName        = document.getElementById('m-name');
const mOrg         = document.getElementById('m-org');
const mEmail       = document.getElementById('m-email');
const mType        = document.getElementById('m-type');
const mNote        = document.getElementById('m-note');

function resetModalForm() {
  [mName, mOrg, mEmail, mNote].forEach(f => {
    if (!f) return;
    f.value = '';
    f.classList.remove('error');
  });
  if (mType) mType.selectedIndex = 0;
}

const modalSubmitBtn = document.getElementById('modal-submit-btn');
if (modalSubmitBtn) {
  modalSubmitBtn.addEventListener('click', () => {
    let valid = true;
    [mName, mEmail].forEach(field => {
      if (!field) return;
      field.classList.remove('error');
      if (!field.value.trim()) {
        field.classList.add('error');
        valid = false;
      }
    });

    if (!valid) return;

    if (modalForm)    modalForm.style.display    = 'none';
    if (modalSuccess) modalSuccess.style.display = 'block';

    setTimeout(() => {
      closeModal();
      setTimeout(() => {
        if (modalSuccess) modalSuccess.style.display = 'none';
        if (modalForm)    modalForm.style.display    = 'flex';
        resetModalForm();
      }, 300);
    }, 2500);
  });
}


/* ── 5. EOI FORM ──────────────────────────────────────────── */
const eoiName  = document.getElementById('eoi-name');
const eoiEmail = document.getElementById('eoi-email');
const eoiRole  = document.getElementById('eoi-role');
const eoiBtn   = document.getElementById('eoi-submit-btn');

if (eoiBtn) {
  eoiBtn.addEventListener('click', () => {
    let valid = true;
    [eoiName, eoiEmail].forEach(field => {
      if (!field) return;
      field.style.borderColor = '';
      if (!field.value.trim()) {
        field.style.borderColor = 'rgba(220, 50, 50, 0.5)';
        valid = false;
      }
    });

    if (!valid) return;

    const originalText = eoiBtn.textContent;
    eoiBtn.textContent = 'Message sent ✓';
    eoiBtn.style.background = 'var(--teal-dim)';
    eoiBtn.disabled = true;

    setTimeout(() => {
      eoiBtn.textContent   = originalText;
      eoiBtn.style.background = '';
      eoiBtn.disabled      = false;
      if (eoiName)  eoiName.value  = '';
      if (eoiEmail) eoiEmail.value = '';
      if (eoiRole)  eoiRole.value  = '';
    }, 3000);
  });
}


/* ── 6. SMOOTH ANCHOR SCROLL ──────────────────────────────── */
const NAV_HEIGHT = 68;

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ── 7. ACTIVE NAV LINK HIGHLIGHTING ─────────────────────── */
const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

function setActiveLink(id) {
  navLinks.forEach(link => {
    const isActive = link.getAttribute('href') === `#${id}`;
    link.style.color = isActive ? 'var(--white)' : '';
  });
}

const sectionIds = ['problem', 'technology', 'traction', 'leadership', 'milestones', 'careers'];

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) setActiveLink(entry.target.id);
  });
}, { threshold: 0.3 });

sectionIds.forEach(id => {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
});
