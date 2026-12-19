document.addEventListener("DOMContentLoaded", () => {
  // 1. Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // 2. Theme Toggle (Light / Dark)
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeLabel = document.getElementById("themeLabel");

  const applyTheme = (theme) => {
    const next = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("tw-theme", next);
    } catch (_) {}
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(next === "dark"));
    }
    if (themeLabel) {
      themeLabel.textContent = next === "dark" ? "Terang" : "Gelap";
    }
  };

  const currentTheme = root.getAttribute("data-theme") || "light";
  applyTheme(currentTheme);

  themeToggle?.addEventListener("click", () => {
    const active = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyTheme(active === "dark" ? "light" : "dark");
  });

  // 3. Navbar Border & Mobile Menu
  const navbar = document.getElementById("navbar");
  const menuBtn = document.getElementById("menuBtn");
  const navMenu = document.getElementById("navMenu");

  window.addEventListener("scroll", () => {
    navbar?.classList.toggle("scrolled", window.scrollY > 12);
  }, { passive: true });

  menuBtn?.addEventListener("click", () => {
    navMenu?.classList.toggle("open");
  });

  navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navMenu.classList.remove("open"));
  });

  // 4. Scroll Reveal
  const revealEls = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach((el) => observer.observe(el));

  // 5. Spotlight Hover
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // 6. Subtle Custom Cursor (Desktop)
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

    document.querySelectorAll("a, button, input, textarea, .spotlight-card").forEach((el) => {
      el.addEventListener("mouseenter", () => cursorDot.classList.add("hovering"));
      el.addEventListener("mouseleave", () => cursorDot.classList.remove("hovering"));
    });
  }

  // 7. Experience Filter Tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const timelineItems = document.querySelectorAll(".timeline-item");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      timelineItems.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("hidden", !match);
        if (match) item.classList.add("visible");
      });
    });
  });

  // 8. Copy Email & Toast
  const copyBtn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  let toastTimer;

  const showToast = (msg) => {
    if (!toast || !toastText) return;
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

  // 9. Quick Form via mailto, WhatsApp & Copy Summary
  const quickForm = document.getElementById("quickForm");
  const sendWaBtn = document.getElementById("sendWaBtn");
  const copySummaryBtn = document.getElementById("copySummaryBtn");

  const buildMessage = () => {
    const name = document.getElementById("senderName")?.value.trim() || "";
    const subject = document.getElementById("senderSubject")?.value.trim() || "Peluang Kerja / Diskusi";
    const msg = document.getElementById("senderMsg")?.value.trim() || "";
    const text = `Halo Thoriq, saya ${name}.\nTopik: ${subject}\n\n${msg}`;
    return { name, subject, msg, text };
  };

  const validateForm = ({ name, msg }) => {
    if (!name || !msg) {
      showToast("Lengkapi Nama/Instansi dan Pesan terlebih dahulu");
      return false;
    }
    return true;
  };

  quickForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = buildMessage();
    if (!validateForm(data)) return;
    window.location.href = `mailto:thoriqwijay@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.text)}`;
    showToast("Membuka aplikasi email...");
  });

  sendWaBtn?.addEventListener("click", () => {
    const data = buildMessage();
    if (!validateForm(data)) return;
    const url = `https://wa.me/6281265151704?text=${encodeURIComponent(data.text)}`;
    window.open(url, "_blank", "noopener");
    showToast("Membuka WhatsApp...");
  });

  copySummaryBtn?.addEventListener("click", async () => {
    const data = buildMessage();
    if (!validateForm(data)) return;
    try {
      await navigator.clipboard.writeText(data.text);
      showToast("Ringkasan pesan disalin");
    } catch {
      showToast("Gagal menyalin pesan");
    }
  });
});
