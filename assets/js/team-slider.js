(() => {
  const S = [...document.querySelectorAll(".ts")],
    D = [...document.querySelectorAll(".dots button")];
  let n = 0,
    t;
  function show(i) {
    n = (i + S.length) % S.length;
    S.forEach((e, j) => e.classList.toggle("on", j === n));
    D.forEach((e, j) => e.classList.toggle("on", j === n));
    clearInterval(t);
    t = setInterval(() => show(n + 1), 5000);
  }
  document.querySelectorAll(".arr").forEach((b) => (b.onclick = () => show(n + +b.dataset.d)));
  D.forEach((b, i) => (b.onclick = () => show(i)));
  show(0);
})();
