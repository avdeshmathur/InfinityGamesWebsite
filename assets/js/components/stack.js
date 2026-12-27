// Cards stick on top of each other. Each phone fades in as its card arrives
// and fades out as the next card covers it.
(() => {
  const cards = [...document.querySelectorAll(".stackcards .tile")];
  const clamp = (value) => Math.min(1, Math.max(0, value));

  const update = () => {
    cards.forEach((card, i) => {
      const top = card.getBoundingClientRect().top;
      let depth = 0;
      cards.slice(i + 1).forEach((next) => {
        depth += clamp(1 - (next.getBoundingClientRect().top - top - 14) / card.offsetHeight);
      });
      card.style.scale = String(1 - depth * 0.035);

      const phone = card.querySelector(".tile-phone");
      if (!phone) return;
      const stickTop = parseFloat(getComputedStyle(card).top) || 100;
      const arrival = clamp((window.innerHeight - top) / (window.innerHeight - stickTop));
      const side = i % 2 ? -1 : 1;
      phone.style.opacity = String(arrival * (1 - clamp(depth * 1.4)));
      phone.style.transform = `translateX(${(1 - arrival) * 60 * side}px) rotate(${(3 + (1 - arrival) * 8) * side}deg) scale(0.96)`;
    });
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
