// Builds each card into two halves: the text with its artwork, and a phone
(() => {
  const cards = [...document.querySelectorAll(".stackcards .tile")];
  if (!cards.length) return;
  const shots = PHONE_SCREENSHOTS[document.getElementById("moves") ? "home" : "game"];
  const colors = ["#2563eb", "#b39b3c", "#e11d48", "#4f46e5", "#059669"];

  cards.forEach((card, i) => {
    const body = document.createElement("div");
    body.className = "tile-body";
    const art = card.querySelector(".art");
    body.append(...[...card.children].filter((child) => child !== art), art);

    const title = body.querySelector("h3").textContent;
    const screen = shots[i]
      ? `<img src="${shots[i]}" alt="" />`
      : `<span class="shot-hex">⬢</span><b>${title}</b><small>Screenshot placeholder</small>`;
    const phone = document.createElement("div");
    phone.className = "tile-phone";
    phone.innerHTML = `<div class="phone" aria-hidden="true"><div class="screen"><div class="shot" style="--c: ${colors[i]}">${screen}</div></div></div>`;

    card.append(body, phone);
  });
})();
