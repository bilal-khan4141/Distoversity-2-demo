// === Fade-in on scroll ===
document.addEventListener("DOMContentLoaded", function () {
  const faders = document.querySelectorAll(".fade-in");
  const options = { threshold: 0.15 };

  const appearOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, options);

  faders.forEach(fader => appearOnScroll.observe(fader));
});

// === Parallax background effect ===
window.addEventListener('scroll', () => {
  const heroBg = document.querySelector('.hero--bg');
  if (heroBg) {
    const scrollPosition = window.scrollY * 0.4;
    heroBg.style.transform = `translateY(${scrollPosition}px)`;
  }
});

// === Chat button click ===
document.addEventListener('DOMContentLoaded', () => {
  const chatBtn = document.querySelector('.chat-btn');
  if (chatBtn) {
    chatBtn.addEventListener('click', () => {
      alert("👋 Hi! Eduveer here — your free AI counsellor is coming soon!");
    });
  }
});
// === Scroll Progress Bar ===
window.addEventListener("scroll", () => {
  const progressBar = document.getElementById("scroll-progress");
  if (!progressBar) return;
  
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  progressBar.style.width = `${scrollPercent}%`;
});
  
