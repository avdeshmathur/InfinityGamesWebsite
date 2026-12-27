// Counts each stat up from zero when it scrolls into view
(() => {
  const format = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
  document.getElementById("stats-note").hidden = !GAME_STATS.isSample;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        const total = GAME_STATS[target.dataset.stat];
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / 1800);
          const value = total * (1 - (1 - t) ** 3);
          target.textContent =
            total < 10
              ? value.toFixed(Number.isInteger(total) ? 0 : 1)
              : format.format(Math.round(value)) + "+";
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    },
    { threshold: 0.4 },
  );
  document.querySelectorAll("[data-stat]").forEach((el) => observer.observe(el));
})();
