// Slide-in animations (replay when scrolled back into view)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
      if (isIntersecting) target.classList.add("in");
      else if (boundingClientRect.top > 0) target.classList.remove("in");
    });
  },
  { threshold: 0.15 },
);
document.querySelectorAll("[data-anim]").forEach((el) => observer.observe(el));

// Sections grow into place as they scroll up
const sheets = document.querySelectorAll(".sheet");
function growSheets() {
  sheets.forEach((el) => {
    const p = (window.innerHeight - el.getBoundingClientRect().top) / (window.innerHeight * 0.7);
    el.style.setProperty("--p", Math.min(1, Math.max(0, p)));
  });
}
addEventListener("scroll", growSheets, { passive: true });
growSheets();
