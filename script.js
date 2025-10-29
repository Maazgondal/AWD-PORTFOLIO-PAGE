document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const toggleBtn = document.getElementById("theme-toggle");
  const reveals = document.querySelectorAll(".reveal");

  // Theme toggle
  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("light");
  });

  // Scroll reveal
  const revealOnScroll = () => {
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) el.classList.add("active");
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  // Hover glow
  document.querySelectorAll("h2, p, li, a, .logo").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      el.style.textShadow = body.classList.contains("light")
        ? "0 0 15px #1e3a8a, 0 0 25px #1e3a8a"
        : "0 0 15px #f1c40f, 0 0 25px #f1c40f";
    });
    el.addEventListener("mouseleave", () => {
      el.style.textShadow = "none";
    });
  });

  // Button pulse
  setInterval(() => {
    toggleBtn.style.transform = "scale(1.05)";
    setTimeout(() => {
      toggleBtn.style.transform = "scale(1)";
    }, 400);
  }, 3000);
});

