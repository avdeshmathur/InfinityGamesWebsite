// Three.js scene setup
const canvas = document.getElementById("hero-canvas");
const scene = new THREE.Scene();
scene.background = new THREE.Color("#EEF4FB");
scene.fog = new THREE.Fog("#EEF4FB", 32, 72);

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 140);
// Elevated bird's-eye angle so both bases, the projectile arc, and debris are never clipped
camera.position.set(0, 17.5, 22.5);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputEncoding = THREE.sRGBEncoding;

// Bright casual mobile game lighting
const hemi = new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.0);
scene.add(hemi);

const keyLight = new THREE.DirectionalLight(0xfffdf5, 1.15);
keyLight.position.set(14, 28, 16);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.45);
rimLight.position.set(-16, 12, -10);
scene.add(rimLight);

// Build crisp extruded hexagon tile with clear gap and gold/navy trim
function makeHexTile(topColor, trimColor, height = 0.65) {
  const group = new THREE.Group();
  const radius = 1.14; // slightly smaller than spacing for crisp gaps

  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.97, radius, height, 6),
    new THREE.MeshStandardMaterial({
      color: topColor,
      roughness: 0.28,
      metalness: 0.08,
      flatShading: true,
    }),
  );
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const trim = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 1.01, radius * 0.99, height * 0.36, 6),
    new THREE.MeshStandardMaterial({
      color: trimColor,
      roughness: 0.35,
      metalness: 0.22,
      flatShading: true,
    }),
  );
  trim.position.y = -height * 0.56;
  group.add(trim);

  return group;
}

// Axial hex coordinates (center + 6 neighbors) with clean spacing
const hexCoords = [[0, 0]];
[3, 4, 3, 4].forEach((count, row) => {
  for (let c = 0; c < count; c++) {
    const x = (c - (count - 1) / 2) * 2.03,
      zz = (row - 2) * 1.758;
    if (x !== 0 || zz !== 0) hexCoords.push([x, zz]);
  }
});

// BLUE PLAYER BASE (lower-left / front)
const blueOrigin = new THREE.Vector3(-5.8, 0.2, 3.6);
const blueBase = new THREE.Group();
blueBase.position.copy(blueOrigin);
blueBase.scale.setScalar(0.88);
scene.add(blueBase);

hexCoords.forEach(([x, z], i) => {
  const tile = makeHexTile(i === 0 ? 0x2563eb : 0x3b82f6, 0xc8b976);
  tile.position.set(x, 0, z);
  blueBase.add(tile);
});

const blueCore = new THREE.Mesh(
  new THREE.CylinderGeometry(0.68, 0.82, 1.9, 6),
  new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.25, flatShading: true }),
);
blueCore.position.set(0, 1.25, 0);
blueCore.castShadow = true;
blueBase.add(blueCore);

// Gold turret units on blue base
[
  [-2.03, 0],
  [2.03, 0],
].forEach(([x, z]) => {
  const unit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.5, 0.95, 6),
    new THREE.MeshStandardMaterial({ color: 0xc8b976, roughness: 0.3, metalness: 0.25, flatShading: true }),
  );
  unit.position.set(x, 0.8, z);
  unit.castShadow = true;
  blueBase.add(unit);
});

// RED ENEMY BASE (upper-right / back)
const redOrigin = new THREE.Vector3(5.8, 1.0, -3.8);
const redBase = new THREE.Group();
redBase.position.copy(redOrigin);
redBase.scale.setScalar(0.88);
scene.add(redBase);

const enemyPieces = [];
const enemyMaterials = [];

function trackEnemyPiece(mesh, localPos) {
  enemyPieces.push({
    mesh,
    origin: localPos.clone(),
    vel: new THREE.Vector3(
      (Math.random() - 0.25) * 9.5,
      4.2 + Math.random() * 6.5,
      (Math.random() - 0.5) * 8.5,
    ),
    rot: new THREE.Vector3(
      (Math.random() - 0.5) * 7.5,
      (Math.random() - 0.5) * 7.5,
      (Math.random() - 0.5) * 7.5,
    ),
  });
}

hexCoords.forEach(([x, z], i) => {
  const tile = makeHexTile(i === 0 ? 0xdc2626 : 0xef4444, 0x0f172a);
  tile.position.set(x, 0, z);
  redBase.add(tile);
  trackEnemyPiece(tile, tile.position);
  tile.children.forEach((c) => enemyMaterials.push(c.material));
});

const redCore = new THREE.Mesh(
  new THREE.CylinderGeometry(0.68, 0.82, 1.9, 6),
  new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.25, flatShading: true }),
);
redCore.position.set(0, 1.25, 0);
redCore.castShadow = true;
redBase.add(redCore);
trackEnemyPiece(redCore, redCore.position);
enemyMaterials.push(redCore.material);

[
  [-2.03, 0],
  [2.03, 0],
].forEach(([x, z]) => {
  const unit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.5, 0.95, 6),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, flatShading: true }),
  );
  unit.position.set(x, 0.8, z);
  unit.castShadow = true;
  redBase.add(unit);
  trackEnemyPiece(unit, unit.position);
  enemyMaterials.push(unit.material);
});

// Shockwave ring on impact
const shockRing = new THREE.Mesh(
  new THREE.RingGeometry(0.9, 1.55, 36),
  new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide, transparent: true, opacity: 0 }),
);
shockRing.rotation.x = -Math.PI / 2;
shockRing.position.set(redOrigin.x, redOrigin.y + 0.5, redOrigin.z);
scene.add(shockRing);

// Tumbling debris cubes
const debrisPool = [];
for (let i = 0; i < 24; i++) {
  const mat = new THREE.MeshStandardMaterial({
    color: i % 3 === 0 ? 0xc8b976 : i % 2 === 0 ? 0xef4444 : 0x3b82f6,
    roughness: 0.3,
    flatShading: true,
  });
  const cube = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 0.36), mat);
  cube.position.copy(redOrigin);
  cube.visible = false;
  scene.add(cube);
  debrisPool.push({
    mesh: cube,
    vel: new THREE.Vector3((Math.random() - 0.3) * 12, 4.5 + Math.random() * 7.5, (Math.random() - 0.5) * 12),
    rot: new THREE.Vector3(Math.random() * 10, Math.random() * 10, Math.random() * 10),
  });
}

// Glowing projectile + ribbon/particle trail
const projectile = new THREE.Group();
const coreOrb = new THREE.Mesh(
  new THREE.OctahedronGeometry(0.62, 1),
  new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.9,
    roughness: 0.15,
  }),
);
const halo = new THREE.Mesh(
  new THREE.TorusGeometry(0.95, 0.1, 8, 24),
  new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.9 }),
);
projectile.add(coreOrb, halo);
projectile.visible = false;
scene.add(projectile);

const trailPoints = [];
const trailCount = 24;
for (let i = 0; i < trailCount; i++) {
  const p = new THREE.Mesh(
    new THREE.SphereGeometry(Math.max(0.08, 0.24 - i * 0.007), 8, 8),
    new THREE.MeshBasicMaterial({
      color: i % 2 === 0 ? 0xfacc15 : 0x60a5fa,
      transparent: true,
      opacity: Math.max(0.15, 0.9 - i * 0.032),
    }),
  );
  p.visible = false;
  scene.add(p);
  trailPoints.push(p);
}

// High parabolic arc from Blue core to Red core
const arcStart = new THREE.Vector3(blueOrigin.x, blueOrigin.y + 2.2, blueOrigin.z);
const arcEnd = new THREE.Vector3(redOrigin.x, redOrigin.y + 1.1, redOrigin.z);
function sampleArc(t) {
  const pos = new THREE.Vector3().lerpVectors(arcStart, arcEnd, t);
  pos.y += Math.sin(t * Math.PI) * 6.8;
  return pos;
}

// The islands start far apart (beside the hero text) and close in as the text fades
const far = { blue: new THREE.Vector3(), red: new THREE.Vector3(), scale: 1 };
const near = { blue: new THREE.Vector3(), red: new THREE.Vector3(), scale: 1 };
let closeness = 0;

function placeBases() {
  const tall = camera.aspect < 1;
  const view = camera.clone();
  view.position.set(0, 17.5, 22.5);
  view.lookAt(0, 0.3, 0);
  view.updateMatrixWorld();
  const ray = new THREE.Raycaster();
  // world position that appears at screen point (x, y), at the given height
  const at = (target, x, y, height) => {
    ray.setFromCamera({ x, y }, view);
    ray.ray.at((height - ray.ray.origin.y) / ray.ray.direction.y, target);
    target.y = height;
  };
  at(far.blue, tall ? 0 : -0.7, tall ? -0.7 : -0.55, 0.2);
  at(far.red, tall ? 0 : 0.7, tall ? 0.6 : 0.4, 1.0);
  far.scale = tall ? 0.5 : Math.min(0.72, 0.42 * camera.aspect);
  if (tall) {
    at(near.blue, 0, -0.38, 0.2);
    at(near.red, 0, 0.32, 1.0);
    near.scale = 0.5;
  } else {
    near.blue.set(-5.8, 0.2, 3.6);
    near.red.set(5.8, 1.0, -3.8);
    near.scale = 0.88;
  }
  setCloseness(closeness);
}

// amount: 0 = far apart, 1 = battle distance
function setCloseness(amount) {
  closeness = amount;
  const eased = amount * amount * (3 - 2 * amount);
  blueOrigin.lerpVectors(far.blue, near.blue, eased);
  redOrigin.lerpVectors(far.red, near.red, eased);
  const scale = far.scale + (near.scale - far.scale) * eased;
  [blueBase, redBase].forEach((base) => base.scale.setScalar(scale));
  blueBase.position.copy(blueOrigin);
  redBase.position.copy(redOrigin);
  arcStart.set(blueOrigin.x, blueOrigin.y + 2.2, blueOrigin.z);
  arcEnd.set(redOrigin.x, redOrigin.y + 1.1, redOrigin.z);
  shockRing.position.set(redOrigin.x, redOrigin.y + 0.5, redOrigin.z);
}
placeBases();

// Scroll progress mapping (0..1 across document, with hero runway occupying 0..0.62)
const heroCopy = document.getElementById("hero-copy");
const battleLabel = document.getElementById("battle-label");
const battleDot = document.getElementById("battle-dot");
const scrollProgress = document.getElementById("scroll-progress");

let targetProgress = 0;
let smoothProgress = 0;
let replayOverride = null; // { startTime, duration } when user clicks Fire Shot
const APPROACH_END = 0.26; // the islands finish closing here
const SHOT_START = 0.34; // the shot starts after a short pause
const SHOT_SPEED = 0.012; // most the shot can advance in one frame
let shotT = 0;
const lerp = (a, b, t) => a + (b - a) * t;

function triggerReplayShot() {
  replayOverride = { startTime: performance.now(), duration: 2200 };
}

function updateScroll() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  targetProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  scrollProgress.style.width = `${targetProgress * 100}%`;
}
window.addEventListener("scroll", updateScroll, { passive: true });
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  placeBases();
});

const clock = new THREE.Clock();

function renderLoop() {
  requestAnimationFrame(renderLoop);
  const t = clock.getElapsedTime();
  smoothProgress = lerp(smoothProgress, targetProgress, 0.085);

  // Normalize hero runway progress (0..1 over first ~2400px of scroll)
  const battle = document.getElementById("battle").getBoundingClientRect();
  let battleT = Math.min(1, Math.max(0, -battle.top / Math.max(1, battle.height - window.innerHeight)));

  if (replayOverride) {
    const elapsed = performance.now() - replayOverride.startTime;
    const p = Math.min(1, elapsed / replayOverride.duration);
    battleT = Math.max(battleT, SHOT_START + p * 0.6);
    if (p >= 1) replayOverride = null;
  }

  // Step 1: close the gap. Step 2: fire. The two never run at the same time,
  // and scrolling back rewinds the shot before the islands separate again.
  const closeTarget = shotT > 0 ? 1 : Math.min(1, Math.max(0, (battleT - 0.03) / (APPROACH_END - 0.03)));
  let nextCloseness = lerp(closeness, closeTarget, 0.12);
  if (Math.abs(closeTarget - nextCloseness) < 0.004) nextCloseness = closeTarget;
  setCloseness(nextCloseness);

  const shotTarget = battleT < SHOT_START ? 0 : 0.14 + ((battleT - SHOT_START) / (1 - SHOT_START)) * 0.86;
  if (closeness === 1) {
    shotT += Math.max(-SHOT_SPEED * 2, Math.min(SHOT_SPEED, shotTarget - shotT));
    if (shotTarget === 0 && shotT <= 0.14) shotT = 0;
  }

  if (shotT >= 0.92) window.battleFinished = true;

  // Subtle idle hover
  blueBase.position.y = blueOrigin.y + Math.sin(t * 1.3) * 0.14;
  redBase.position.y = redOrigin.y + Math.sin(t * 1.3 + 1.4) * 0.14;

  // 1. Fade out hero text & buttons smoothly as battle begins
  const textFade = Math.min(1, Math.max(0, (battleT - 0.03) / 0.16));
  heroCopy.style.opacity = String(1 - textFade);
  heroCopy.style.transform = `translateY(${-textFade * 36}px) scale(${1 - textFade * 0.03})`;
  heroCopy.style.pointerEvents = textFade > 0.75 ? "none" : "auto";

  // Status pill text
  if (shotT < 0.14) {
    battleLabel.textContent = "Scroll to fire";
    battleDot.className = "w-2 h-2 rounded-full bg-sky-500";
  } else if (shotT < 0.56) {
    battleLabel.textContent = "Projectile in flight";
    battleDot.className = "w-2 h-2 rounded-full bg-amber-400 animate-ping";
  } else {
    battleLabel.textContent = "Enemy base shattered";
    battleDot.className = "w-2 h-2 rounded-full bg-rose-500";
  }

  // 2. Projectile flight along high arc (0.14 .. 0.56)
  if (shotT >= 0.14 && shotT <= 0.58) {
    const flight = Math.min(1, Math.max(0, (shotT - 0.14) / 0.42));
    projectile.visible = true;
    projectile.position.copy(sampleArc(flight));
    projectile.rotation.x += 0.14;
    projectile.rotation.y += 0.18;

    trailPoints.forEach((pt, i) => {
      const dt = flight - i * 0.024;
      if (dt > 0 && dt < 1) {
        pt.visible = true;
        pt.position.copy(sampleArc(dt));
      } else {
        pt.visible = false;
      }
    });
  } else {
    projectile.visible = false;
    trailPoints.forEach((pt) => (pt.visible = false));
  }

  // 3. Impact flash, shockwave, and persistent tumbling debris (0.56 .. 1.0)
  const shatter = Math.min(1, Math.max(0, (shotT - 0.56) / 0.34));
  const flashPulse = shotT > 0.54 && shotT < 0.65 ? Math.max(0, 1 - Math.abs(shotT - 0.58) / 0.05) : 0;

  enemyMaterials.forEach((mat) => {
    if (mat.emissive) {
      mat.emissive.setHex(0xfef08a);
      mat.emissiveIntensity = flashPulse * 0.85;
    }
  });

  enemyPieces.forEach((piece) => {
    if (shatter > 0) {
      const grav = -10.5 * shatter * shatter;
      piece.mesh.position.set(
        piece.origin.x + piece.vel.x * shatter,
        piece.origin.y + piece.vel.y * shatter + grav,
        piece.origin.z + piece.vel.z * shatter,
      );
      piece.mesh.rotation.set(piece.rot.x * shatter, piece.rot.y * shatter, piece.rot.z * shatter);
    } else {
      piece.mesh.position.copy(piece.origin);
      piece.mesh.rotation.set(0, 0, 0);
    }
  });

  debrisPool.forEach((d) => {
    if (shatter > 0.01) {
      d.mesh.visible = true;
      const grav = -12.5 * shatter * shatter;
      d.mesh.position.set(
        redOrigin.x + d.vel.x * shatter,
        redOrigin.y + 1.0 + d.vel.y * shatter + grav,
        redOrigin.z + d.vel.z * shatter,
      );
      d.mesh.rotation.set(d.rot.x * shatter, d.rot.y * shatter, d.rot.z * shatter);
    } else {
      d.mesh.visible = false;
    }
  });

  if (shatter > 0 && shatter < 0.85) {
    const ringScale = 1 + shatter * 8.5;
    shockRing.scale.set(ringScale, ringScale, 1);
    shockRing.material.opacity = Math.max(0, 0.85 - shatter * 1.1);
  } else {
    shockRing.material.opacity = 0;
  }

  // 4. Camera framing (elevated bird's-eye view, gentle sweep, impact micro-shake)
  const camX = lerp(0, 1.4, battleT);
  const camY = lerp(17.5, 16.0, battleT);
  const camZ = lerp(22.5, 23.8, battleT);
  const shake = flashPulse * 0.25;

  camera.position.x = lerp(camera.position.x, camX + Math.sin(t * 55) * shake, 0.12);
  camera.position.y = lerp(camera.position.y, camY + Math.cos(t * 60) * shake, 0.12);
  camera.position.z = lerp(camera.position.z, camZ, 0.12);
  camera.lookAt(lerp(0, 1.2, battleT), 0.3, lerp(0, -0.8, battleT));

  renderer.render(scene, camera);
}

window.addEventListener("load", () => {
  updateScroll();
  renderLoop();
});
