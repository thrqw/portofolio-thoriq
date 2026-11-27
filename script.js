// Initialize Lucide Icons
lucide.createIcons();

// Initialize AOS Scroll Animations
AOS.init({
  once: true,
  offset: 60,
  duration: 750,
  easing: 'ease-out-cubic'
});

// Mobile Menu Toggle
const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

menuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

document.querySelectorAll('.nav-menu a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});

// Filter Tabs for Case Studies & Projects
const tabButtons = document.querySelectorAll('.tab-btn');
const caseCards = document.querySelectorAll('.case-card');

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    caseCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Copy Email Action
const copyBtn = document.getElementById('copyBtn');
const copyToast = document.getElementById('copyToast');

copyBtn.addEventListener('click', async () => {
  const email = copyBtn.getAttribute('data-email');
  try {
    await navigator.clipboard.writeText(email);
    copyToast.textContent = `Copied to clipboard: ${email}`;
  } catch (e) {
    copyToast.textContent = email;
  }
});