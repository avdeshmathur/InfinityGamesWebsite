// Press effect and hexagon shockwave for the panel buttons, plus a delay before the game page opens
(() => {
  const BUTTONS = '.dl, .explore, .gicon, a[href="/hex-rivals"]';

  function shockwave(button) {
    const canvas = button.closest(".cbox")?.querySelector("#hexfx");
    if (!canvas) return;
    const box = button.getBoundingClientRect();
    canvas.dispatchEvent(
      new PointerEvent("pointerdown", { clientX: box.x + box.width / 2, clientY: box.y + box.height / 2 }),
    );
  }

  document.querySelectorAll(BUTTONS).forEach((button) => {
    button.addEventListener("pointerenter", () => shockwave(button));
    button.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      button.classList.add("pressed");
      shockwave(button);
      setTimeout(() => button.classList.remove("pressed"), OPEN_DELAY_MS);
      if (button.getAttribute("href") === "/hex-rivals") {
        event.preventDefault();
        setTimeout(() => (window.location.href = button.href), OPEN_DELAY_MS);
      }
    });
  });
})();
