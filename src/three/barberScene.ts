import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Imperative three.js scene for the hero: a brass-and-glass barber pole with
 * spiralling stripes, a pair of opening/closing scissors and drifting gold dust.
 * Framework-agnostic so React only mounts/unmounts it.
 */

const GOLD = 0xc6a46c;
const IVORY = '#F4F1EA';
const OXBLOOD = '#7A2626';
const GOLD_CSS = '#C6A46C';
const INK = '#0B0B0C';

export interface BarberSceneOptions {
  reducedMotion: boolean;
}

export interface BarberSceneHandle {
  setPointer: (x: number, y: number) => void;
  setScroll: (progress: number) => void;
  setActive: (active: boolean) => void;
  resize: () => void;
  dispose: () => void;
}

function makeStripeTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = IVORY;
  ctx.fillRect(0, 0, size, size);

  // Diagonal bands; the texture repeats so they wrap into a helix on the cylinder.
  const bands = [OXBLOOD, IVORY, GOLD_CSS, IVORY];
  const bandW = size / bands.length;
  ctx.save();
  ctx.translate(size / 2, size / 2);
  ctx.rotate(-Math.PI / 4);
  ctx.translate(-size, -size);
  for (let i = -8; i < 16; i++) {
    ctx.fillStyle = bands[((i % bands.length) + bands.length) % bands.length];
    ctx.fillRect(i * bandW * Math.SQRT1_2 * 1.0, 0, bandW * Math.SQRT1_2 + 1, size * 2);
  }
  ctx.restore();

  // Thin ink pinstripe between bands for a printed, premium look.
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeBarberPole(brass: THREE.Material): { group: THREE.Group; stripe: THREE.CanvasTexture } {
  const group = new THREE.Group();
  const height = 3.2;
  const radius = 0.42;

  const stripe = makeStripeTexture();
  const inner = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.86, radius * 0.86, height, 64, 1, true),
    new THREE.MeshStandardMaterial({ map: stripe, roughness: 0.42, metalness: 0.05 }),
  );
  group.add(inner);

  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, height, 64, 1, true),
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.05,
      metalness: 0,
      transparent: true,
      opacity: 0.16,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  group.add(glass);

  const ringGeo = new THREE.TorusGeometry(radius * 1.02, 0.045, 16, 64);
  const collarGeo = new THREE.CylinderGeometry(radius * 1.12, radius * 1.12, 0.22, 64);

  // Top cap: collar, rings, dome and finial.
  const topCollar = new THREE.Mesh(collarGeo, brass);
  topCollar.position.y = height / 2 + 0.11;
  group.add(topCollar);
  for (const y of [height / 2 - 0.02, height / 2 + 0.24]) {
    const ring = new THREE.Mesh(ringGeo, brass);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    group.add(ring);
  }
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.12, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2),
    brass,
  );
  dome.position.y = height / 2 + 0.22;
  group.add(dome);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.12, 32, 16), brass);
  finial.position.y = height / 2 + 0.22 + radius * 1.12 + 0.08;
  group.add(finial);

  // Bottom cap: collar, ring and tapered foot.
  const bottomCollar = new THREE.Mesh(collarGeo, brass);
  bottomCollar.position.y = -height / 2 - 0.11;
  group.add(bottomCollar);
  const bottomRing = new THREE.Mesh(ringGeo, brass);
  bottomRing.rotation.x = Math.PI / 2;
  bottomRing.position.y = -height / 2 + 0.02;
  group.add(bottomRing);
  const foot = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 1.12, radius * 0.35, 0.55, 64),
    brass,
  );
  foot.position.y = -height / 2 - 0.22 - 0.275;
  group.add(foot);
  const footTip = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.36, 32, 16), brass);
  footTip.position.y = -height / 2 - 0.22 - 0.55;
  group.add(footTip);

  return { group, stripe };
}

/** One half of a pair of scissors: blade + shank + finger ring, pivot at origin. */
function makeScissorHalf(steel: THREE.Material, brass: THREE.Material): THREE.Group {
  const half = new THREE.Group();

  const blade = new THREE.Shape();
  blade.moveTo(-0.05, 0.1);
  blade.quadraticCurveTo(1.0, 0.13, 2.05, 0.015);
  blade.lineTo(2.08, 0);
  blade.quadraticCurveTo(1.0, -0.02, -0.05, -0.06);
  blade.lineTo(-0.05, 0.1);

  const bladeGeo = new THREE.ExtrudeGeometry(blade, {
    depth: 0.035,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 24,
  });
  half.add(new THREE.Mesh(bladeGeo, steel));

  const shank = new THREE.Shape();
  shank.moveTo(0, 0.07);
  shank.quadraticCurveTo(-0.45, 0.06, -0.78, -0.2);
  shank.lineTo(-0.72, -0.27);
  shank.quadraticCurveTo(-0.4, -0.05, 0, -0.05);
  shank.lineTo(0, 0.07);
  const shankGeo = new THREE.ExtrudeGeometry(shank, {
    depth: 0.05,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 16,
  });
  half.add(new THREE.Mesh(shankGeo, steel));

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.045, 18, 48), brass);
  ring.position.set(-0.95, -0.38, 0.025);
  ring.scale.set(1, 0.82, 1);
  half.add(ring);

  return half;
}

function makeScissors(steel: THREE.Material, brass: THREE.Material) {
  const group = new THREE.Group();
  const a = makeScissorHalf(steel, brass);
  const b = makeScissorHalf(steel, brass);
  b.scale.y = -1;
  b.position.z = 0.06;
  group.add(a, b);

  const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.16, 24), brass);
  screw.rotation.x = Math.PI / 2;
  screw.position.z = 0.04;
  group.add(screw);

  return { group, a, b };
}

function makeDust(count: number): THREE.Points {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    seeds[i] = Math.random();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('seed', new THREE.BufferAttribute(seeds, 1));

  // Soft round sprite.
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,236,200,1)');
  grad.addColorStop(0.35, 'rgba(198,164,108,0.55)');
  grad.addColorStop(1, 'rgba(198,164,108,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const sprite = new THREE.CanvasTexture(c);

  const mat = new THREE.PointsMaterial({
    size: 0.07,
    map: sprite,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: GOLD,
    opacity: 0.85,
  });
  return new THREE.Points(geo, mat);
}

export function createBarberScene(
  container: HTMLElement,
  { reducedMotion }: BarberSceneOptions,
): BarberSceneHandle {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  scene.fog = new THREE.Fog(INK, 9, 18);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, 10);

  // Lighting: warm key, cool rim, soft fill — brass needs contrast to read.
  scene.add(new THREE.AmbientLight(0xffffff, 0.25));
  const key = new THREE.DirectionalLight(0xffe2b0, 2.4);
  key.position.set(4, 5, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x8fb4ff, 1.4);
  rim.position.set(-6, 2, -4);
  scene.add(rim);
  const glow = new THREE.PointLight(0xc6a46c, 6, 8, 2);
  glow.position.set(0.5, -1, 2);
  scene.add(glow);

  const brass = new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.24 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xe6e4df, metalness: 1, roughness: 0.16 });

  const rig = new THREE.Group();
  scene.add(rig);

  const pole = makeBarberPole(brass);
  pole.group.rotation.z = -0.08;
  rig.add(pole.group);

  const scissors = makeScissors(steel, brass);
  scissors.group.scale.setScalar(0.85);
  rig.add(scissors.group);

  const dust = makeDust(reducedMotion ? 160 : 420);
  scene.add(dust);
  const dustBase = (dust.geometry.getAttribute('position').array as Float32Array).slice();
  const dustSeed = dust.geometry.getAttribute('seed').array as Float32Array;

  // Layout depends on aspect: side-by-side on wide screens, centred above text on narrow ones.
  let narrow = false;
  let scissorsBaseY = 0;
  const layout = () => {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    narrow = camera.aspect < 0.95;
    camera.fov = narrow ? 42 : 32;
    camera.updateProjectionMatrix();
    if (narrow) {
      rig.position.set(0.1, 2.3, 0);
      rig.scale.setScalar(0.46);
      pole.group.position.set(1.0, 0, -0.6);
      scissors.group.position.set(-0.35, 0.1, 0.8);
      scissorsBaseY = 0.1;
    } else {
      rig.position.set(camera.aspect > 1.6 ? 2.35 : 1.7, 0.35, 0);
      rig.scale.setScalar(0.88);
      pole.group.position.set(0.55, 0, -0.4);
      scissors.group.position.set(-1.05, -0.35, 1.1);
      scissorsBaseY = -0.35;
    }
  };
  layout();

  const pointer = new THREE.Vector2(0, 0);
  const eased = new THREE.Vector2(0, 0);
  let scroll = 0;
  let easedScroll = 0;
  let active = true;
  let raf = 0;
  const clock = new THREE.Clock();
  let t = 0;

  const renderFrame = (dt: number) => {
    t += dt;
    eased.lerp(pointer, Math.min(1, dt * 3.5));
    easedScroll += (scroll - easedScroll) * Math.min(1, dt * 5);

    // Stripes travel upward like a real pole.
    pole.stripe.offset.y -= dt * 0.18;
    pole.group.rotation.y = t * 0.25 + easedScroll * 2.2;

    // Scissors: slow float, gentle snip, turn with the pointer.
    const snip = (Math.sin(t * 1.6) * 0.5 + 0.5) ** 2;
    const open = 0.06 + snip * 0.36;
    scissors.a.rotation.z = open;
    scissors.b.rotation.z = -open;
    scissors.group.rotation.set(
      0.35 + Math.sin(t * 0.6) * 0.12 + eased.y * 0.25,
      -0.55 + Math.sin(t * 0.4) * 0.2 + eased.x * 0.4,
      0.5 + Math.sin(t * 0.5) * 0.08 - easedScroll * 1.2,
    );
    scissors.group.position.y = scissorsBaseY + Math.sin(t * 1.1) * 0.08;

    // Whole rig parallax + scroll drift.
    rig.rotation.y = eased.x * 0.28;
    rig.rotation.x = -eased.y * 0.14 + easedScroll * 0.25;
    camera.position.y = -easedScroll * 1.6;
    camera.position.z = 10 + easedScroll * 2;
    camera.lookAt(0, -easedScroll * 1.6, 0);

    // Dust drifts upward and wraps.
    const pos = dust.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    for (let i = 0; i < dustSeed.length; i++) {
      const s = dustSeed[i];
      const y = dustBase[i * 3 + 1] + ((t * (0.08 + s * 0.18)) % 9);
      arr[i * 3] = dustBase[i * 3] + Math.sin(t * 0.3 + s * 20) * 0.25 + eased.x * (0.2 + s * 0.4);
      arr[i * 3 + 1] = ((y + 4.5) % 9) - 4.5;
    }
    pos.needsUpdate = true;

    renderer.render(scene, camera);
  };

  const loop = () => {
    raf = 0;
    if (!active) return;
    renderFrame(Math.min(clock.getDelta(), 0.05));
    raf = requestAnimationFrame(loop);
  };

  if (reducedMotion) {
    // One composed still frame; no continuous animation.
    t = 1.1;
    renderFrame(0);
  } else {
    raf = requestAnimationFrame(loop);
  }

  return {
    setPointer(x, y) {
      pointer.set(x, y);
    },
    setScroll(p) {
      scroll = Math.max(0, Math.min(1, p));
    },
    setActive(next) {
      if (reducedMotion || next === active) return;
      active = next;
      if (active && !raf) {
        clock.getDelta();
        raf = requestAnimationFrame(loop);
      }
    },
    resize() {
      layout();
      if (reducedMotion) renderFrame(0);
    },
    dispose() {
      active = false;
      if (raf) cancelAnimationFrame(raf);
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose();
      });
      pole.stripe.dispose();
      (dust.material as THREE.PointsMaterial).map?.dispose();
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
