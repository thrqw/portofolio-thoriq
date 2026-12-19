document.addEventListener("DOMContentLoaded", () => {
  // 1. Inisialisasi Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // 2. Navbar Border on Scroll & Mobile Menu
  const navbar = document.getElementById("navbar");
  const menuBtn = document.getElementById("menuBtn");
  const navMenu = document.getElementById("navMenu");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 12);
  }, { passive: true });

  menuBtn?.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  navMenu?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navMenu.classList.remove("open"));
  });

  // 3. Editorial Scroll Reveal (Intersection Observer)
  const revealEls = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));

  // 4. Interactive Spotlight Effect on Cards
  const spotlightCards = document.querySelectorAll(".spotlight-card");
  spotlightCards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });

  // 5. Subtle Custom Cursor (Desktop)
  const cursorDot = document.getElementById("cursorDot");
  if (cursorDot && window.matchMedia("(pointer: fine)").matches) {
    let mouseX = 0, mouseY = 0, dotX = 0, dotY = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.classList.add("active");
    });

    const animateCursor = () => {
      dotX += (mouseX - dotX) * 0.22;
      dotY += (mouseY - dotY) * 0.22;
      cursorDot.style.left = `${dotX}px`;
      cursorDot.style.top = `${dotY}px`;
      requestAnimationFrame(animateCursor);
    };
    animateCursor();

    const interactiveTargets = document.querySelectorAll("a, button, input, textarea, .spotlight-card");
    interactiveTargets.forEach(el => {
      el.addEventListener("mouseenter", () => cursorDot.classList.add("hovering"));
      el.addEventListener("mouseleave", () => cursorDot.classList.remove("hovering"));
    });
  }

  // 6. Filter Kategori Pengalaman
  const tabBtns = document.querySelectorAll(".tab-btn");
  const timelineItems = document.querySelectorAll(".timeline-item");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      timelineItems.forEach(item => {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("hidden", !match);
        if (match) {
          item.classList.add("visible");
        }
      });
    });
  });

  // 7. Copy Email + Toast Notification
  const copyBtn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  let toastTimer;

  const showToast = (msg) => {
    toastText.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  };

  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Email ${email} berhasil disalin`);
    } catch {
      showToast(`Email: ${email}`);
    }
  });

  // 8. Form Kontak Langsung ke Mail Client
  const quickForm = document.getElementById("quickForm");
  quickForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const subject = document.getElementById("senderSubject").value.trim();
    const msg = document.getElementById("senderMsg").value.trim();

    const body = `Halo Thoriq,\n\nPerkenalkan saya ${name}.\n\n${msg}`;
    window.location.href = `mailto:thoriqwijay@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    showToast("Membuka aplikasi email...");
  });
});
