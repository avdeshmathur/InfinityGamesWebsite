(() => {
  const c = document.getElementById("hexfx"),
    x = c.getContext("2d"),
    R = 30;
  let W,
    H,
    T = [],
    mx = -999,
    my = -999,
    waves = [],
    on = false;
  function size() {
    const r = c.getBoundingClientRect(),
      d = Math.min(devicePixelRatio, 2);
    W = r.width;
    H = r.height;
    c.width = W * d;
    c.height = H * d;
    x.setTransform(d, 0, 0, d, 0, 0);
    T = [];
    for (let j = 0; j * R * 1.5 < H + R; j++)
      for (let i = 0; i * R * 1.732 < W + R; i++)
        T.push({ x: i * R * 1.732 + (j % 2) * R * 0.866, y: j * R * 1.5, h: 0, c: "59,130,246" });
  }
  function hex(t) {
    x.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (Math.PI / 3) * k + Math.PI / 6;
      x.lineTo(t.x + (R - 2) * Math.cos(a), t.y + (R - 2) * Math.sin(a));
    }
    x.closePath();
  }
  function draw(now) {
    if (!on) return;
    x.clearRect(0, 0, W, H);
    if (Math.random() < 0.08 && T.length) {
      const t = T[(Math.random() * T.length) | 0];
      t.h = 0.7;
      t.c = t.x < W / 2 ? "59,130,246" : "249,115,22";
    }
    waves = waves.filter((w) => now - w.t < 1400);
    for (const t of T) {
      if (Math.hypot(t.x - mx, t.y - my) < R * 2) {
        t.h = Math.max(t.h, 0.8);
        t.c = t.x < W / 2 ? "59,130,246" : "249,115,22";
      }
      for (const w of waves) {
        if (Math.abs(Math.hypot(t.x - w.x, t.y - w.y) - (now - w.t) * 0.6) < R) {
          t.h = 1;
          t.c = w.c;
        }
      }
      hex(t);
      if (t.h > 0.02) {
        x.fillStyle = `rgba(${t.c},${t.h * 0.55})`;
        x.fill();
      }
      x.strokeStyle = `rgba(255,255,255,${0.08 + t.h * 0.35})`;
      x.stroke();
      t.h *= 0.95;
    }
    requestAnimationFrame(draw);
  }
  const at = (e) => {
    const r = c.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  c.addEventListener("pointermove", (e) => ([mx, my] = at(e)));
  c.addEventListener("pointerleave", () => (mx = my = -999));
  c.addEventListener("pointerdown", (e) => {
    const [a, b] = at(e);
    waves.push({ x: a, y: b, t: performance.now(), c: a < W / 2 ? "59,130,246" : "249,115,22" });
  });
  new ResizeObserver(size).observe(c);
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) {
      on = true;
      requestAnimationFrame(draw);
    } else if (!e.isIntersecting) on = false;
  }).observe(c);
})();
