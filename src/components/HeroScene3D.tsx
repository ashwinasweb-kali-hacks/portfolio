import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroScene3DProps {
  theme: 'dark' | 'light';
  activeIdx: number;
}

export function HeroScene3D({ theme, activeIdx }: HeroScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef(theme);
  const pulseRef = useRef(0);

  themeRef.current = theme;

  useEffect(() => {
    pulseRef.current = 0.85;
  }, [activeIdx]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      50
    );
    camera.position.set(0, 0.2, 6.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2.2);
    dirLight.position.set(4, 5, 4);
    scene.add(dirLight);

    const backLight = new THREE.DirectionalLight(0x94a3b8, 1.1);
    backLight.position.set(-4, -3, -2);
    scene.add(backLight);

    const rig = new THREE.Group();
    scene.add(rig);

    // Sleek CNC-style brushed graphite / slate polyhedron core
    const coreGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(theme === 'dark' ? '#1e222b' : '#334155'),
      roughness: 0.32,
      metalness: 0.82,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rig.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(theme === 'dark' ? '#94a3b8' : '#475569'),
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rig.add(wireMesh);

    // Subtle precision orbital bands
    const ringConfigs = [
      { r: 1.92, tube: 0.015, rx: Math.PI * 0.38, ry: 0.22 },
      { r: 2.28, tube: 0.012, rx: -Math.PI * 0.25, ry: -0.4 },
    ];
    const rings: THREE.Mesh[] = [];
    const ringMats: THREE.MeshBasicMaterial[] = [];
    const markerGeo = new THREE.BoxGeometry(0.09, 0.09, 0.09);
    const markers: Array<{ mesh: THREE.Mesh; r: number; speed: number; offset: number }> = [];

    ringConfigs.forEach((cfg, idx) => {
      const rGeo = new THREE.TorusGeometry(cfg.r, cfg.tube, 10, 96);
      const rMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(theme === 'dark' ? '#64748b' : '#64748b'),
        transparent: true,
        opacity: idx === 0 ? 0.55 : 0.32,
      });
      const rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.rotation.set(cfg.rx, cfg.ry, 0);
      rig.add(rMesh);
      rings.push(rMesh);
      ringMats.push(rMat);

      const mMesh = new THREE.Mesh(markerGeo, rMat);
      rMesh.add(mMesh);
      markers.push({ mesh: mMesh, r: cfg.r, speed: 0.65 + idx * 0.3, offset: idx * 1.8 });
    });

    const drag = { active: false, lx: 0, ly: 0, vx: 0, vy: 0, rx: 0.18, ry: 0.3 };
    const el = renderer.domElement;
    el.style.touchAction = 'none';

    const onDown = (e: PointerEvent) => {
      drag.active = true;
      drag.lx = e.clientX;
      drag.ly = e.clientY;
      pulseRef.current = 0.6;
      el.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!drag.active) return;
      const dx = e.clientX - drag.lx;
      const dy = e.clientY - drag.ly;
      drag.lx = e.clientX;
      drag.ly = e.clientY;
      drag.vy = dx * 0.007;
      drag.vx = dy * 0.007;
      drag.ry += drag.vy;
      drag.rx += drag.vx;
    };
    const onUp = () => {
      drag.active = false;
    };

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      const isDark = themeRef.current === 'dark';

      coreMat.color.lerp(new THREE.Color(isDark ? '#1e2430' : '#1e293b'), 0.08);
      wireMat.color.lerp(new THREE.Color(isDark ? '#94a3b8' : '#334155'), 0.08);

      pulseRef.current *= 0.91;
      const s = 1 + pulseRef.current * 0.1;
      coreMesh.scale.setScalar(s);
      wireMesh.scale.setScalar(1 + pulseRef.current * 0.16);

      if (!drag.active && !reducedMotion) {
        drag.ry += 0.0032 + drag.vy * 0.92;
        drag.rx += drag.vx * 0.92;
        drag.vx *= 0.92;
        drag.vy *= 0.92;
      }

      rig.rotation.x = drag.rx + (reducedMotion ? 0 : Math.sin(t * 0.45) * 0.05);
      rig.rotation.y = drag.ry;

      if (!reducedMotion) {
        coreMesh.rotation.y = t * 0.24;
        wireMesh.rotation.y = -t * 0.16;
        rings[0].rotation.z = t * 0.18;
        rings[1].rotation.z = -t * 0.14;
        for (const m of markers) {
          const a = t * m.speed + m.offset;
          m.mesh.position.set(Math.cos(a) * m.r, Math.sin(a) * m.r, 0);
        }
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      markerGeo.dispose();
      rings.forEach((r) => r.geometry.dispose());
      ringMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (el.parentNode === container) container.removeChild(el);
    };
  }, []);

  return (
    <div className="pf-hero-3d-wrap">
      <div
        ref={mountRef}
        className="pf-hero-3d-canvas"
        role="img"
        aria-label="Interactive Three.js systems geometry"
      />
    </div>
  );
}
