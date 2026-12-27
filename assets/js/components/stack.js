// Cards stick on top of each other; the ones underneath shrink slightly
(() => {
  const cards = [...document.querySelectorAll(".stackcards .tile")];
  const update = () => {
    cards.forEach((card, i) => {
      let depth = 0;
      cards.slice(i + 1).forEach((next) => {
        const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
        depth += Math.min(1, Math.max(0, 1 - (gap - 22) / card.offsetHeight));
      });
      card.style.scale = String(1 - depth * 0.035);
    });
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
})();
