// Stops the page at the end of the battle until the explosion has played once
(() => {
  const battle = document.getElementById("battle");
  if (!battle || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let previous = window.scrollY;
  let skipUntil = 0;

  // menu links may jump straight past the battle
  document.addEventListener("click", (event) => {
    if (event.target.closest('a[href^="#"]')) skipUntil = performance.now() + 2000;
  });

  window.addEventListener(
    "scroll",
    () => {
      const end = battle.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
      const passing = previous <= end + 1 && window.scrollY > end + 1;
      if (passing && !window.battleFinished && performance.now() > skipUntil) {
        window.scrollTo({ top: end, behavior: "instant" });
      }
      previous = window.scrollY;
    },
    { passive: true },
  );
})();
