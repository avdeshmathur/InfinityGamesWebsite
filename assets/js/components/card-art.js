// Card drawings that play as you scroll: build a platform, fire a shot, shatter the platform
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const HEX = "0,-24 21,-12 21,12 0,24 -21,12 -21,-12";
  const PLATFORM = [
    [49, 62],
    [92, 62],
    [135, 62],
    [70.5, 99],
    [113.5, 99],
    [92, 136],
  ];
  const SCATTER = [
    [-70, -50, -90],
    [0, -80, 60],
    [75, -45, 120],
    [-80, 40, 75],
    [85, 35, -60],
    [0, 75, 90],
  ];

  function add(svg, name, attributes) {
    const node = document.createElementNS(NS, name);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    return svg.appendChild(node);
  }
  const hex = (svg, fill, opacity = 1) => add(svg, "polygon", { points: HEX, fill, opacity });
  const place = (node, x, y, angle = 0, scale = 1) =>
    node.setAttribute("transform", `translate(${x} ${y}) rotate(${angle}) scale(${scale})`);

  // amount: 0 = connected platform, 1 = fully scattered
  function platform(svg, color) {
    const tiles = PLATFORM.map((_, i) => hex(svg, color, 0.55 + (i % 3) * 0.2));
    return (amount) =>
      tiles.forEach((tile, i) => {
        const [x, y] = PLATFORM[i];
        const [dx, dy, angle] = SCATTER[i];
        place(tile, x + dx * amount, y + dy * amount, angle * amount);
        tile.style.opacity = String(1 - amount * 0.7);
      });
  }

  const builders = {
    build(svg) {
      const draw = platform(svg, "#3b82f6");
      return (p) => draw(1 - p);
    },
    shatter(svg) {
      const draw = platform(svg, "#e11d48");
      return (p) => draw(Math.max(0, (p - 0.35) / 0.65) * 0.6);
    },
    // new weapons and units pop out around the base
    unlock(svg) {
      place(hex(svg, "#e11d48"), 100, 92, 0, 1.25);
      const items = [
        [48, 50],
        [152, 50],
        [48, 134],
        [152, 134],
      ].map(([x, y]) => ({ x, y, node: hex(svg, "#fb7185") }));
      return (p) =>
        items.forEach(({ x, y, node }, i) => {
          const t = Math.min(1, Math.max(0, p * 4 - i));
          place(node, 100 + (x - 100) * t, 92 + (y - 92) * t, 90 * (1 - t), 0.8 * t);
        });
    },
    // trophy steps rise and a gold hexagon lands on top
    ranked(svg) {
      const bars = [40, 70, 105].map((height, i) => ({
        height,
        node: add(svg, "rect", {
          x: 38 + i * 44,
          width: 36,
          rx: 8,
          fill: "#6366f1",
          opacity: 0.5 + i * 0.25,
        }),
      }));
      const prize = hex(svg, "#eab308");
      return (p) => {
        bars.forEach(({ height, node }) => {
          node.setAttribute("height", height * p);
          node.setAttribute("y", 160 - height * p);
        });
        place(prize, 144, 30 * p, 180 * (1 - p), 0.9 * p);
      };
    },
    // daily (top) and weekly (bottom) missions complete one by one
    missions(svg) {
      const tiles = [...Array(12).keys()].map((i) => {
        const node = hex(svg, i < 6 ? "#10b981" : "#047857");
        place(node, 25 + (i % 6) * 30, i < 6 ? 68 : 114, 0, 0.62);
        return node;
      });
      return (p) => tiles.forEach((node, i) => (node.style.opacity = i < p * 12 ? "1" : "0.18"));
    },
    aim(svg) {
      add(svg, "path", {
        d: "M40 122 Q100 -20 160 122",
        fill: "none",
        stroke: "#b39b3c",
        "stroke-width": 3,
        "stroke-linecap": "round",
        "stroke-dasharray": "2 11",
      });
      [18, 61].forEach((x) => place(hex(svg, "#3b82f6"), x, 145));
      const targets = [139, 182].map((x) => hex(svg, "#e11d48"));
      const shot = add(svg, "circle", { r: 9, fill: "#f59e0b" });
      return (p) => {
        const q = 1 - p;
        shot.setAttribute("cx", q * q * 40 + 2 * q * p * 100 + p * p * 160);
        shot.setAttribute("cy", q * q * 122 + 2 * q * p * -20 + p * p * 122);
        const hit = p > 0.95 ? 1.18 : 1;
        targets.forEach((tile, i) => place(tile, [139, 182][i], 145, 0, hit));
      };
    },
  };

  const cards = [...document.querySelectorAll("[data-art]")].map((svg) => ({
    card: svg.closest(".tile"),
    draw: builders[svg.dataset.art](svg),
  }));

  function update() {
    cards.forEach(({ card, draw }) => {
      const stickTop = parseFloat(getComputedStyle(card).top) || 100;
      const start = window.innerHeight * 0.9;
      const p = (start - card.getBoundingClientRect().top) / (start - stickTop);
      draw(Math.min(1, Math.max(0, p)));
    });
  }
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
