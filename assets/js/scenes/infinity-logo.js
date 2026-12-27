// Rotating 3D infinity logo in the studio hero
(() => {
  function initHeroScene() {
    const canvas = document.getElementById("logo-canvas");
    const heroSection = canvas.parentElement;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      heroSection.clientWidth / heroSection.clientHeight,
      0.1,
      100,
    );
    camera.position.set(0, 0.2, 8.8);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(heroSection.clientWidth, heroSection.clientHeight);
    renderer.outputEncoding = THREE.sRGBEncoding;

    // Soft studio lighting
    scene.add(new THREE.HemisphereLight(0xffffff, 0xe0e7ff, 1.0));
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.95);
    keyLight.position.set(6, 10, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x818cf8, 0.55);
    rimLight.position.set(-8, -4, -4);
    scene.add(rimLight);

    // Custom Infinity (Lemniscate) 3D Curve
    class InfinityCurve extends THREE.Curve {
      getPoint(t) {
        const a = t * Math.PI * 2;
        const denom = 1 + Math.sin(a) * Math.sin(a);
        const x = (2.75 * Math.cos(a)) / denom;
        const y = (2.75 * Math.sin(a) * Math.cos(a)) / denom;
        const z = 0.42 * Math.sin(a * 2);
        return new THREE.Vector3(x, y, z);
      }
    }

    const sculptureGroup = new THREE.Group();

    // Main glossy warm gold infinity tube
    const tubeGeo = new THREE.TubeGeometry(new InfinityCurve(), 128, 0.34, 32, true);
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd6c683,
      metalness: 0.62,
      roughness: 0.18,
    });
    const goldMesh = new THREE.Mesh(tubeGeo, goldMat);
    sculptureGroup.add(goldMesh);

    // Subtle inner pearlescent white accent ribbon
    const innerGeo = new THREE.TubeGeometry(new InfinityCurve(), 128, 0.16, 20, true);
    const pearlMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.15,
      roughness: 0.12,
      transparent: true,
      opacity: 0.85,
    });
    const pearlMesh = new THREE.Mesh(innerGeo, pearlMat);
    pearlMesh.position.z = 0.16;
    sculptureGroup.add(pearlMesh);

    sculptureGroup.rotation.x = 0.18;
    sculptureGroup.position.y = 0.15;
    scene.add(sculptureGroup);

    // Gently drifting pastel low-poly hex tiles
    const hexGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.14, 6);
    const pastelColors = [0xbae6fd, 0xc7d2fe, 0xf5d0fe, 0xfde68a, 0xe2e8f0];
    const floatingHexes = [];

    for (let i = 0; i < 16; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: pastelColors[i % pastelColors.length],
        roughness: 0.4,
        metalness: 0.05,
        transparent: true,
        opacity: 0.68,
      });
      const mesh = new THREE.Mesh(hexGeo, mat);
      const angle = (i / 16) * Math.PI * 2;
      const radius = 3.9 + Math.random() * 2.4;
      mesh.position.set(Math.cos(angle) * radius, (Math.random() - 0.5) * 4.4, -1.8 - Math.random() * 3.5);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      const scale = 0.55 + Math.random() * 0.65;
      mesh.scale.setScalar(scale);
      scene.add(mesh);
      floatingHexes.push({
        mesh,
        baseY: mesh.position.y,
        speed: 0.4 + Math.random() * 0.6,
        offset: Math.random() * Math.PI * 2,
        rotX: (Math.random() - 0.5) * 0.25,
        rotY: (Math.random() - 0.5) * 0.25,
      });
    }

    let mx = 0,
      my = 0,
      tmx = 0,
      tmy = 0;
    window.addEventListener("mousemove", (e) => {
      tmx = (e.clientX / window.innerWidth - 0.5) * 2;
      tmy = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    window.addEventListener("resize", () => {
      const w = heroSection.clientWidth;
      const h = heroSection.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      sculptureGroup.scale.setScalar(w < 640 ? 0.68 : 1);
    });
    sculptureGroup.scale.setScalar(heroSection.clientWidth < 640 ? 0.68 : 1);

    const clock = new THREE.Clock();
    function renderHero() {
      requestAnimationFrame(renderHero);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      mx += (tmx - mx) * 0.04;
      my += (tmy - my) * 0.04;

      sculptureGroup.rotation.y = t * 0.22 + mx * 0.35;
      sculptureGroup.rotation.x = 0.18 + Math.sin(t * 0.5) * 0.08 + my * 0.2;
      sculptureGroup.position.y = 0.15 + Math.sin(t * 0.9) * 0.14;

      floatingHexes.forEach((h) => {
        h.mesh.position.y = h.baseY + Math.sin(t * h.speed + h.offset) * 0.28;
        h.mesh.rotation.x += h.rotX * dt;
        h.mesh.rotation.y += h.rotY * dt;
      });

      renderer.render(scene, camera);
    }
    renderHero();
  }

  initHeroScene();
})();
