import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function MechanicalScene({ motionEnabled }: { motionEnabled: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const host = container.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); }
    catch { setFailed(true); return; }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || !motionEnabled;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const tokens = getComputedStyle(document.documentElement);
    const sample = document.createElement('canvas'); sample.width = 1; sample.height = 1;
    const context = sample.getContext('2d');
    const tokenColor = (name: string) => {
      if (!context) return new THREE.Color(0.6, 0.6, 0.6);
      context.fillStyle = tokens.getPropertyValue(name).trim(); context.fillRect(0, 0, 1, 1);
      const pixel = context.getImageData(0, 0, 1, 1).data;
      return new THREE.Color().setRGB((pixel[0] ?? 153) / 255, (pixel[1] ?? 153) / 255, (pixel[2] ?? 153) / 255, THREE.SRGBColorSpace);
    };
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 13.5);
    const assembly = new THREE.Group();
    scene.add(assembly);
    const metal = new THREE.MeshStandardMaterial({ color: tokenColor('--sculpture-metal'), roughness: 0.28, metalness: 0.85 });
    const bright = new THREE.MeshStandardMaterial({ color: tokenColor('--sculpture-highlight'), roughness: 0.23, metalness: 0.72 });
    const dark = new THREE.MeshStandardMaterial({ color: tokenColor('--sculpture-rib'), roughness: 0.38, metalness: 0.8 });
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.8, 0.5, 240, 36, 2, 3), metal);
    assembly.add(knot);
    // Machined ribs follow the continuous three-lobed curve.
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: 241 }, (_, i) => {
      const t = i / 240 * Math.PI * 4;
      const radius = 1.8 * (2 + Math.cos(1.5 * t)) / 2;
      return new THREE.Vector3(radius * Math.cos(t), radius * Math.sin(t), 1.8 * Math.sin(1.5 * t) / 2);
    }), true);
    const ribGeometry = new THREE.TorusGeometry(0.503, 0.018, 6, 32);
    for (let i = 0; i < 140; i++) {
      const rib = new THREE.Mesh(ribGeometry, i % 7 === 0 ? bright : dark);
      rib.position.copy(curve.getPointAt(i / 140));
      rib.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), curve.getTangentAt(i / 140).normalize());
      assembly.add(rib);
    }
    assembly.rotation.set(0.35, -0.4, -0.5);
    const ambient = new THREE.AmbientLight(tokenColor('--sculpture-light'), 0.9);
    scene.add(ambient);
    const key = new THREE.DirectionalLight(tokenColor('--sculpture-light'), 7);
    key.position.set(-3, 6, 5); scene.add(key);
    const rim = new THREE.DirectionalLight(tokenColor('--sculpture-highlight'), 5);
    rim.position.set(4, -1, -2); scene.add(rim);
    const fill = new THREE.DirectionalLight(tokenColor('--sculpture-highlight'), 2);
    fill.position.set(-5, -2, 2); scene.add(fill);
    let targetX = 0, targetY = 0, frame = 0, visible = true;
    const resize = () => {
      const w = host.clientWidth, h = host.clientHeight;
      renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
      assembly.position.x = w > 760 ? 2.35 : 0.25;
      assembly.position.y = w > 760 ? 0.1 : 0;
      assembly.scale.setScalar(w > 760 ? 0.96 : 0.96);
    };
    const observer = new ResizeObserver(resize); observer.observe(host); resize();
    const visibility = new IntersectionObserver(([entry]) => { visible = entry?.isIntersecting ?? true; });
    visibility.observe(host);
    const move = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 0.18;
      targetY = (event.clientY / window.innerHeight - 0.5) * 0.16;
    };
    window.addEventListener('pointermove', move, { passive: true });
    const render = (time: number) => {
      if (visible) {
        if (!reduced) {
          assembly.rotation.y += (targetX - assembly.rotation.y + Math.sin(time * 0.00012) * 0.18 - 0.35) * 0.012;
          assembly.rotation.x += (0.35 + targetY - assembly.rotation.x) * 0.025;
          knot.rotation.z = Math.sin(time * 0.0001) * 0.015;
        }
        renderer.render(scene, camera);
      }
      frame = requestAnimationFrame(render);
    };
    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame); observer.disconnect(); visibility.disconnect(); window.removeEventListener('pointermove', move);
      scene.traverse(object => { if (object instanceof THREE.Mesh) object.geometry.dispose(); });
      metal.dispose(); bright.dispose(); dark.dispose(); renderer.dispose(); renderer.domElement.remove();
    };
  }, [motionEnabled]);
  return <div ref={container} className={`mechanical-scene${failed ? ' scene-fallback' : ''}`} aria-hidden="true">{failed && <div className="fallback-monogram">RU</div>}</div>;
}
