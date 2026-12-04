import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js 3D Molecule / Ion Viewer
 * Supports Ball-and-Stick ('ball-stick') and Space-Filling ('space-fill') modes,
 * drag-to-rotate, scroll-to-zoom, and optional lone-pair lobes for VSEPR explorer.
 */
export default function Molecule3DCanvas({
  atoms = [],
  bonds = [],
  lonePairs = [],
  viewStyle = 'ball-stick',
  isPlaying = true,
  darkTheme = false,
}) {
  const containerRef = useRef(null);
  const playingRef = useRef(isPlaying);
  playingRef.current = isPlaying;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(darkTheme ? 0x11131a : 0xfafbfc);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 6.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.72));
    const dir1 = new THREE.DirectionalLight(0xffffff, 1.1);
    dir1.position.set(6, 10, 8);
    scene.add(dir1);
    const dir2 = new THREE.DirectionalLight(0x93c5fd, 0.45);
    dir2.position.set(-8, -5, -6);
    scene.add(dir2);

    const group = new THREE.Group();
    scene.add(group);

    const disposables = [];
    const track = (d) => {
      disposables.push(d);
      return d;
    };

    const radiusScale = viewStyle === 'space-fill' ? 1.85 : 1.0;

    // Atoms
    atoms.forEach((a) => {
      const geo = track(new THREE.SphereGeometry((a.r || 0.48) * radiusScale, 28, 28));
      const mat = track(
        new THREE.MeshStandardMaterial({
          color: a.color || '#6366f1',
          roughness: 0.25,
          metalness: 0.12,
        })
      );
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(a.pos[0], a.pos[1], a.pos[2]);
      group.add(mesh);
    });

    // Bonds (in ball-and-stick mode)
    if (viewStyle === 'ball-stick') {
      const bondMat = track(
        new THREE.MeshStandardMaterial({ color: darkTheme ? 0x94a3b8 : 0x64748b, roughness: 0.4 })
      );
      bonds.forEach(([i, j, order = 1]) => {
        const a1 = atoms[i];
        const a2 = atoms[j];
        if (!a1 || !a2) return;
        const p1 = new THREE.Vector3(...a1.pos);
        const p2 = new THREE.Vector3(...a2.pos);
        const dir = new THREE.Vector3().subVectors(p2, p1);
        const len = dir.length();
        const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
        const quat = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          dir.clone().normalize()
        );

        // Perpendicular offset for double/triple bonds
        const perp = new THREE.Vector3(1, 0, 0).cross(dir.clone().normalize());
        if (perp.lengthSq() < 0.001) perp.set(0, 0, 1);
        perp.normalize();

        const offsets = order === 1 ? [0] : order === 2 ? [-0.09, 0.09] : [-0.12, 0, 0.12];
        offsets.forEach((off) => {
          const cylGeo = track(new THREE.CylinderGeometry(0.065, 0.065, len, 14));
          const cyl = new THREE.Mesh(cylGeo, bondMat);
          cyl.position.copy(mid).addScaledVector(perp, off);
          cyl.quaternion.copy(quat);
          group.add(cyl);
        });
      });
    }

    // Optional VSEPR Lone Pair lobes
    lonePairs.forEach((dirArr) => {
      const v = new THREE.Vector3(...dirArr).normalize();
      const lobeGeo = track(new THREE.SphereGeometry(0.45, 20, 20));
      lobeGeo.scale(0.68, 1.35, 0.68);
      const lobeMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.34,
          roughness: 0.2,
        })
      );
      const lobe = new THREE.Mesh(lobeGeo, lobeMat);
      lobe.position.copy(v.clone().multiplyScalar(0.95));
      lobe.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v);
      group.add(lobe);
    });

    // Interaction
    let dragging = false;
    let px = 0, py = 0;
    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    const onDown = (e) => { dragging = true; px = e.clientX; py = e.clientY; };
    const onMove = (e) => {
      if (!dragging) return;
      group.rotation.y += (e.clientX - px) * 0.01;
      group.rotation.x += (e.clientY - py) * 0.01;
      px = e.clientX; py = e.clientY;
    };
    const onUp = () => { dragging = false; };
    const onWheel = (e) => {
      e.preventDefault();
      camera.position.z = Math.max(3, Math.min(14, camera.position.z + e.deltaY * 0.008));
    };

    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (playingRef.current && !dragging) {
        group.rotation.y += 0.007;
      }
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      dom.removeEventListener('wheel', onWheel);
      disposables.forEach((d) => d.dispose && d.dispose());
      renderer.dispose();
    };
  }, [atoms, bonds, lonePairs, viewStyle, darkTheme]);

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
}
