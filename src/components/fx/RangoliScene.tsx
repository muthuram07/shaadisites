import React, { useEffect, useRef } from 'react';
import type { MotionValue } from 'framer-motion';
import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DoubleSide,
  DynamicDrawUsage,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  InstancedMesh,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PerspectiveCamera,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
} from 'three';

/**
 * A marigold & jasmine flower rangoli, built from instanced petals.
 *
 * - The cursor carries a warm "diya" point light across the petals.
 * - Rings breathe and counter-rotate like a slowly turning kolam.
 * - `bloom` (0 → 1, driven by hero scroll) opens the rings outward, lifts the
 *   petals off the floor and scatters them toward the camera — the hand-off into
 *   the petal shower that runs through the rest of the page.
 */

interface RangoliSceneProps {
  bloom: MotionValue<number>;
  onReady?: () => void;
  onFail?: () => void;
}

interface RingSpec {
  radius: number;
  count: number;
  length: number;
  width: number;
  tilt: number;
  colors: string[];
  speed: number;
}

const RINGS: RingSpec[] = [
  { radius: 0.55, count: 14, length: 0.42, width: 0.2, tilt: 0.95, colors: ['#F5B82E', '#F7C948'], speed: 0.22 },
  { radius: 0.95, count: 22, length: 0.5, width: 0.22, tilt: 0.7, colors: ['#F29A2E', '#E8862A'], speed: -0.16 },
  { radius: 1.45, count: 30, length: 0.55, width: 0.2, tilt: 0.5, colors: ['#FFF6E6', '#FBE7C6'], speed: 0.12 },
  { radius: 1.98, count: 38, length: 0.6, width: 0.24, tilt: 0.34, colors: ['#C8102E', '#9E1B32'], speed: -0.09 },
  { radius: 2.55, count: 48, length: 0.62, width: 0.22, tilt: 0.22, colors: ['#F29A2E', '#F5B82E'], speed: 0.07 },
  { radius: 3.12, count: 60, length: 0.5, width: 0.17, tilt: 0.12, colors: ['#FFF6E6', '#E5C778'], speed: -0.05 },
];

function petalGeometry(length: number, width: number) {
  const s = new Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(width, length * 0.25, width * 0.85, length * 0.85, 0, length);
  s.bezierCurveTo(-width * 0.85, length * 0.85, -width, length * 0.25, 0, 0);
  const g = new ShapeGeometry(s, 10);
  // cup the petal: lift edges and tip so light rakes across it
  const pos = g.attributes.position as BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const cup = (x / width) ** 2 * 0.18 + (y / length) ** 2 * 0.12;
    pos.setZ(i, cup);
  }
  g.computeVertexNormals();
  return g;
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d')!;
  const grd = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,236,190,1)');
  grd.addColorStop(0.35, 'rgba(242,154,46,0.55)');
  grd.addColorStop(1, 'rgba(242,154,46,0)');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, 64, 64);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

const RangoliScene: React.FC<RangoliSceneProps> = ({ bloom, onReady, onFail }) => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 768;

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: !small, alpha: true, powerPreference: small ? 'default' : 'high-performance' });
    } catch {
      onFail?.();
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1 : 2));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 8.2, 5.4);
    camera.lookAt(0, 0, 0);

    scene.add(new HemisphereLight('#ffe9c9', '#2a1219', 0.85));
    const diya = new PointLight('#ffb453', 26, 9, 1.6);
    diya.position.set(0.6, 1.4, 1.2);
    scene.add(diya);
    const rim = new PointLight('#c8102e', 10, 12, 1.8);
    rim.position.set(-3.5, 1.2, -2.5);
    scene.add(rim);

    const root = new Group();
    root.rotation.x = -0.08;
    scene.add(root);

    /* ---------------- petals ---------------- */
    const dummy = new Object3D();
    const tmpColor = new Color();
    type RingRuntime = {
      spec: RingSpec;
      mesh: InstancedMesh;
      group: Group;
      scatter: Float32Array; // per-instance random (dx, dy, dz, spin)
    };
    const rings: RingRuntime[] = [];

    RINGS.forEach((spec, ri) => {
      const count = small ? Math.round(spec.count * 0.75) : spec.count;
      const geo = petalGeometry(spec.length, spec.width);
      const mat = new MeshStandardMaterial({
        roughness: 0.52,
        metalness: 0.05,
        side: DoubleSide,
        emissive: new Color(spec.colors[0]).multiplyScalar(0.08),
      });
      const mesh = new InstancedMesh(geo, mat, count);
      mesh.instanceMatrix.setUsage(DynamicDrawUsage);
      const scatter = new Float32Array(count * 4);
      for (let i = 0; i < count; i++) {
        tmpColor.set(spec.colors[i % spec.colors.length]);
        tmpColor.offsetHSL(0, 0, (Math.random() - 0.5) * 0.06);
        mesh.setColorAt(i, tmpColor);
        scatter[i * 4] = (Math.random() - 0.5) * 2;
        scatter[i * 4 + 1] = 0.6 + Math.random() * 1.6;
        scatter[i * 4 + 2] = Math.random() * 2.2;
        scatter[i * 4 + 3] = (Math.random() - 0.5) * 6;
      }
      const group = new Group();
      group.add(mesh);
      group.position.y = ri * 0.012;
      root.add(group);
      rings.push({ spec: { ...spec, count }, mesh, group, scatter });
    });

    /* ---------------- centre: kalash bead + gold torus rings ---------------- */
    const gold = new MeshStandardMaterial({ color: '#d4a64a', metalness: 0.85, roughness: 0.28 });
    const center = new Mesh(new IcosahedronGeometry(0.32, 3), new MeshStandardMaterial({ color: '#c8102e', roughness: 0.35, metalness: 0.2, emissive: new Color('#5a0a14') }));
    center.position.y = 0.12;
    root.add(center);
    [0.42, 3.55].forEach((r, i) => {
      const t = new Mesh(new TorusGeometry(r, i === 0 ? 0.03 : 0.018, 12, 160), gold);
      t.rotation.x = Math.PI / 2;
      root.add(t);
    });

    // gold beads around the outer rim
    const beadCount = small ? 48 : 72;
    const beads = new InstancedMesh(new IcosahedronGeometry(0.045, 1), gold, beadCount);
    for (let i = 0; i < beadCount; i++) {
      const a = (i / beadCount) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * 3.78, 0.03, Math.sin(a) * 3.78);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(i % 3 === 0 ? 1.5 : 1);
      dummy.updateMatrix();
      beads.setMatrixAt(i, dummy.matrix);
    }
    root.add(beads);

    /* ---------------- golden dust ---------------- */
    const dustCount = small ? 140 : 280;
    const dustPos = new Float32Array(dustCount * 3);
    const dustSeed = new Float32Array(dustCount);
    for (let i = 0; i < dustCount; i++) {
      const r = 1 + Math.random() * 5;
      const a = Math.random() * Math.PI * 2;
      dustPos[i * 3] = Math.cos(a) * r;
      dustPos[i * 3 + 1] = Math.random() * 3.5;
      dustPos[i * 3 + 2] = Math.sin(a) * r;
      dustSeed[i] = Math.random() * 100;
    }
    const dustGeo = new BufferGeometry();
    dustGeo.setAttribute('position', new BufferAttribute(dustPos, 3));
    const glow = glowTexture();
    const dust = new Points(
      dustGeo,
      new PointsMaterial({
        size: 0.12,
        map: glow,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        opacity: 0.85,
      })
    );
    scene.add(dust);

    /* ---------------- sizing ---------------- */
    let lastW = 0;
    let lastH = 0;
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      if (!w || !h) return;
      if (w === lastW && h === lastH) return;
      lastW = w;
      lastH = h;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // keep the whole rangoli in frame on tall phone screens
      const far = w / h < 0.9 ? 1.45 : 1;
      camera.position.set(0, 8.2 * far, 5.4 * far);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    /* ---------------- interaction ---------------- */
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    /* ---------------- render loop ---------------- */
    const v3 = new Vector3();
    let raf = 0;
    let visible = true;
    let t0 = performance.now();
    let elapsed = 0;
    let smoothBloom = bloom.get();

    const layout = (time: number, b: number) => {
      const eased = b * b * (3 - 2 * b);
      rings.forEach(({ spec, mesh, group, scatter }, ri) => {
        group.rotation.y = time * spec.speed * 0.25 + ri * 0.3;
        const breathe = Math.sin(time * 0.9 + ri * 0.7) * 0.04;
        const open = 1 + eased * (0.35 + ri * 0.08);
        for (let i = 0; i < spec.count; i++) {
          const a = (i / spec.count) * Math.PI * 2 + (ri % 2) * (Math.PI / spec.count);
          const sx = scatter[i * 4];
          const sy = scatter[i * 4 + 1];
          const sz = scatter[i * 4 + 2];
          const spin = scatter[i * 4 + 3];
          const lift = eased * eased;
          const r = spec.radius * open + lift * sz * 1.4;
          dummy.position.set(
            Math.cos(a) * r + lift * sx * 1.2,
            lift * sy * 2.2 + Math.sin(time * 1.3 + i) * 0.015 * (1 + lift * 6),
            Math.sin(a) * r
          );
          // lay the petal on the floor pointing outward, then tilt its tip up
          dummy.rotation.set(0, 0, 0);
          dummy.rotateY(-a - Math.PI / 2);
          dummy.rotateX(-Math.PI / 2 + spec.tilt + breathe + lift * spin);
          dummy.rotateZ(lift * spin * 0.6);
          dummy.scale.setScalar(1 - lift * 0.35);
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
        }
        mesh.instanceMatrix.needsUpdate = true;
      });
    };

    // Phones draw at ~30fps: the motion is slow, and it halves GPU and battery load.
    const minFrameMs = small ? 32 : 0;
    const frame = (now: number) => {
      if (minFrameMs && now - t0 < minFrameMs) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const dt = Math.min(0.05, (now - t0) / 1000);
      t0 = now;
      elapsed += dt;

      smoothBloom += (bloom.get() - smoothBloom) * Math.min(1, dt * 6);
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4);

      layout(elapsed, smoothBloom);

      root.rotation.z = pointer.x * 0.06;
      root.rotation.x = -0.08 + pointer.y * 0.08;
      center.rotation.y = elapsed * 0.4;

      // the diya follows the cursor across the rangoli
      v3.set(pointer.x * 3.2, 1.2 + smoothBloom * 1.5, pointer.y * 2.6 + 0.6);
      diya.position.lerp(v3, 0.2);
      diya.intensity = 22 + Math.sin(elapsed * 7) * 1.5 + Math.sin(elapsed * 13) * 1;

      const p = dustGeo.attributes.position as BufferAttribute;
      for (let i = 0; i < dustCount; i++) {
        let y = p.getY(i) + dt * (0.12 + (dustSeed[i] % 1) * 0.2);
        if (y > 4) y = 0;
        p.setY(i, y);
      }
      p.needsUpdate = true;
      dust.rotation.y = elapsed * 0.03;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf || reduced) return;
      t0 = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    if (reduced) {
      layout(0, 0);
      renderer.render(scene, camera);
    } else {
      start();
    }
    onReady?.();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !document.hidden) start();
      else stop();
    });
    io.observe(host);
    const onVis = () => (document.hidden || !visible ? stop() : start());
    document.addEventListener('visibilitychange', onVis);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onPointer);
      scene.traverse((obj) => {
        const mesh = obj as Mesh;
        mesh.geometry?.dispose();
        const mat = mesh.material as MeshStandardMaterial | MeshStandardMaterial[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose();
      });
      glow.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [bloom, onReady, onFail]);

  return <div ref={hostRef} className="absolute inset-0" />;
};

export default RangoliScene;
