import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js 3D Atomic Visualization
 * - mode === 'structure': 3D Bohr model (packed red proton / grey neutron nucleus, tilted 3D orbital rings, glowing blue orbiting electrons with trails)
 * - mode === 'orbital': Dark quantum lab with 3 subModes:
 *     - 'cloud': 3D probability density electron cloud + subtle dipole field lines
 *     - 'orbital': 3D spherical harmonic orbital lobes (1s, 2p, 3d, 4f)
 *     - 'shells': Concentric radial shell spheres (translucent or solid cutaway)
 */
export default function Atom3DCanvas({
  element,
  mode = 'structure',
  orbitalSubMode = 'cloud',
  selectedOrbitalType = '3d_z2',
  selectedShellIndex = null,
  shellAppearance = 'translucent',
  isPlaying = true,
  speed = 0.6,
  darkTheme = false,
}) {
  const containerRef = useRef(null);
  const stateRef = useRef({ isPlaying, speed });
  stateRef.current = { isPlaying, speed };

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !element) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();
    const isDarkViewport = mode === 'orbital' || darkTheme;
    scene.background = new THREE.Color(mode === 'orbital' ? 0x05070c : darkTheme ? 0x11131a : 0xfbfbfc);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    camera.position.set(0, 3.2, mode === 'orbital' ? 11.5 : 13.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, isDarkViewport ? 0.65 : 0.85);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
    keyLight.position.set(8, 12, 10);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x818cf8, 0.45);
    rimLight.position.set(-10, -6, -8);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const disposables = [];
    const track = (obj) => {
      disposables.push(obj);
      return obj;
    };

    const electronsAnim = [];

    if (mode === 'structure') {
      // 1. Packed 3D Nucleus (protons red, neutrons grey)
      const nucleusGroup = new THREE.Group();
      const totalNucleons = Math.min(element.protons + element.neutrons, 72);
      const protonRatio = element.protons / Math.max(1, element.protons + element.neutrons);
      const nucleonGeo = track(new THREE.SphereGeometry(0.19, 14, 14));
      const protonMat = track(
        new THREE.MeshStandardMaterial({ color: 0xe63946, roughness: 0.35, metalness: 0.1 })
      );
      const neutronMat = track(
        new THREE.MeshStandardMaterial({ color: 0x8d99ae, roughness: 0.45, metalness: 0.12 })
      );

      // Fibonacci sphere packing inside small cluster
      const clusterRadius = Math.min(1.05, 0.25 + Math.cbrt(totalNucleons) * 0.19);
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < totalNucleons; i++) {
        const y = 1 - (i / Math.max(1, totalNucleons - 1)) * 2;
        const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i;
        const shellScale = totalNucleons === 1 ? 0 : 0.35 + 0.65 * Math.cbrt((i + 1) / totalNucleons);
        const r = clusterRadius * shellScale;
        const isProton = (i * 13) % 100 < protonRatio * 100;
        const mesh = new THREE.Mesh(nucleonGeo, isProton ? protonMat : neutronMat);
        mesh.position.set(Math.cos(theta) * radiusAtY * r, y * r, Math.sin(theta) * radiusAtY * r);
        nucleusGroup.add(mesh);
      }
      rootGroup.add(nucleusGroup);

      // 2. Concentric tilted 3D Electron Shells + Orbiting Electrons + Motion Trails
      const shells = element.shells || [1];
      const maxShells = shells.length;
      const baseRadius = clusterRadius + 1.05;
      const shellStep = Math.min(0.95, 4.6 / Math.max(1, maxShells));

      const electronGeo = track(new THREE.SphereGeometry(0.14, 16, 16));
      const electronMat = track(
        new THREE.MeshStandardMaterial({
          color: 0x1d4ed8,
          emissive: 0x2563eb,
          emissiveIntensity: 0.45,
          roughness: 0.2,
        })
      );

      // Tilt the whole orbital plane slightly like Zperiod's iconic perspective
      const orbitalPlane = new THREE.Group();
      orbitalPlane.rotation.x = 0.22;
      orbitalPlane.rotation.z = -0.14;
      rootGroup.add(orbitalPlane);

      shells.forEach((count, sIdx) => {
        const radius = baseRadius + sIdx * shellStep;
        const ringGeo = track(new THREE.TorusGeometry(radius, 0.015, 8, 96));
        const ringMat = track(
          new THREE.MeshBasicMaterial({
            color: isDarkViewport ? 0x475569 : 0xb8c0cc,
            transparent: true,
            opacity: selectedShellIndex === sIdx ? 0.95 : 0.52,
          })
        );
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2;
        orbitalPlane.add(ringMesh);

        const shellPivot = new THREE.Group();
        // Slight individual inclination for 3D depth while staying clean
        shellPivot.rotation.x = (sIdx % 2 === 0 ? 1 : -1) * 0.04 * sIdx;
        orbitalPlane.add(shellPivot);

        const angularSpeed = (1.35 / (1 + sIdx * 0.45)) * (sIdx % 2 === 0 ? 1 : -1);

        for (let e = 0; e < count; e++) {
          const angle = (e / count) * Math.PI * 2;
          const eMesh = new THREE.Mesh(electronGeo, electronMat);
          eMesh.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
          shellPivot.add(eMesh);

          // Subtle trailing arc behind each electron
          const trailPoints = [];
          const trailDir = angularSpeed >= 0 ? -1 : 1;
          for (let t = 0; t <= 8; t++) {
            const a = angle + trailDir * t * 0.045;
            trailPoints.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
          }
          const trailGeo = track(new THREE.BufferGeometry().setFromPoints(trailPoints));
          const trailMat = track(
            new THREE.LineBasicMaterial({
              color: 0x3b82f6,
              transparent: true,
              opacity: 0.38,
            })
          );
          shellPivot.add(new THREE.Line(trailGeo, trailMat));
        }

        electronsAnim.push({ pivot: shellPivot, angularSpeed });
      });
    } else if (mode === 'orbital') {
      // Dark quantum viewport
      // Glowing nucleus core
      const coreGeo = track(new THREE.SphereGeometry(0.32, 24, 24));
      const coreMat = track(
        new THREE.MeshBasicMaterial({ color: 0xfef08a })
      );
      rootGroup.add(new THREE.Mesh(coreGeo, coreMat));
      const haloGeo = track(new THREE.SphereGeometry(0.58, 24, 24));
      const haloMat = track(
        new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.28 })
      );
      rootGroup.add(new THREE.Mesh(haloGeo, haloMat));

      if (orbitalSubMode === 'cloud') {
        // 3D Probability Density Particle Cloud + Dipole Flux Lines
        const particleCount = 4200;
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const shellCount = element.shells.length;
        const maxR = 2.4 + shellCount * 0.55;

        const cInner = new THREE.Color(0xfbbf24);
        const cMid = new THREE.Color(0x22d3ee);
        const cOuter = new THREE.Color(0x3b82f6);

        for (let i = 0; i < particleCount; i++) {
          const u = Math.random();
          const r = maxR * Math.pow(u, 0.72) * (0.45 + Math.random() * 0.7);
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = r * Math.cos(phi);
          positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

          const t = Math.min(1, r / maxR);
          const col = t < 0.35 ? cInner.clone().lerp(cMid, t / 0.35) : cMid.clone().lerp(cOuter, (t - 0.35) / 0.65);
          colors[i * 3] = col.r;
          colors[i * 3 + 1] = col.g;
          colors[i * 3 + 2] = col.b;
        }

        const cloudGeo = track(new THREE.BufferGeometry());
        cloudGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        cloudGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        const cloudMat = track(
          new THREE.PointsMaterial({
            size: 0.065,
            vertexColors: true,
            transparent: true,
            opacity: 0.82,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        );
        rootGroup.add(new THREE.Points(cloudGeo, cloudMat));

        // Magnetic dipole field curves (iconic Zperiod look!)
        const dipoleMat = track(
          new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22 })
        );
        for (let ring = 0; ring < 14; ring++) {
          const phi = (ring / 14) * Math.PI * 2;
          const pts = [];
          const L = 3.8 + (ring % 2) * 1.1;
          for (let s = 1; s < 40; s++) {
            const theta = (s / 40) * Math.PI;
            const r = L * Math.sin(theta) * Math.sin(theta);
            pts.push(
              new THREE.Vector3(
                r * Math.sin(theta) * Math.cos(phi),
                r * Math.cos(theta),
                r * Math.sin(theta) * Math.sin(phi)
              )
            );
          }
          const lineGeo = track(new THREE.BufferGeometry().setFromPoints(pts));
          rootGroup.add(new THREE.Line(lineGeo, dipoleMat));
        }
      } else if (orbitalSubMode === 'orbital') {
        // 3D Spherical Harmonic Orbital Lobes via Monte Carlo rejection sampling
        const ptsPos = [];
        const ptsNeg = [];
        const target = 5500;
        let attempts = 0;

        const evalPsi = (x, y, z, r) => {
          if (r < 0.001) return 0;
          const nx = x / r, ny = y / r, nz = z / r;
          const decay = Math.exp(-r * 0.62);
          switch (selectedOrbitalType) {
            case '1s': return decay;
            case '2s': return (1 - r * 0.55) * decay;
            case '2p_z': return ny * r * decay;
            case '2p_x': return nx * r * decay;
            case '2p_y': return nz * r * decay;
            case '3d_z2': return (3 * ny * ny - 1) * r * decay * 0.65;
            case '3d_xz': return (nx * ny) * r * decay * 1.4;
            case '3d_xy': return (nx * nz) * r * decay * 1.4;
            case '3d_x2y2': return (nx * nx - nz * nz) * r * decay * 1.1;
            case '4f_z3': return ny * (5 * ny * ny - 3) * r * decay * 0.55;
            default: return (3 * ny * ny - 1) * r * decay * 0.65;
          }
        };

        while ((ptsPos.length + ptsNeg.length) / 3 < target && attempts < 70000) {
          attempts++;
          const x = (Math.random() - 0.5) * 9.5;
          const y = (Math.random() - 0.5) * 9.5;
          const z = (Math.random() - 0.5) * 9.5;
          const r = Math.sqrt(x * x + y * y + z * z);
          const psi = evalPsi(x, y, z, r);
          const prob = psi * psi * 2.2;
          if (Math.random() < prob) {
            if (psi >= 0) ptsPos.push(x, y, z);
            else ptsNeg.push(x, y, z);
          }
        }

        const makeCloud = (arr, colorHex) => {
          const geo = track(new THREE.BufferGeometry());
          geo.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
          const mat = track(
            new THREE.PointsMaterial({
              color: colorHex,
              size: 0.085,
              transparent: true,
              opacity: 0.85,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
            })
          );
          return new THREE.Points(geo, mat);
        };
        if (ptsPos.length) rootGroup.add(makeCloud(ptsPos, 0x38bdf8));
        if (ptsNeg.length) rootGroup.add(makeCloud(ptsNeg, 0xf472b6));
      } else if (orbitalSubMode === 'shells') {
        // Concentric Radial Cutaway Shells
        const shellColors = [0xfef08a, 0x38bdf8, 0x34d399, 0xa78bfa, 0xf472b6, 0xfb923c, 0x60a5fa];
        const shells = element.shells || [1];
        shells.forEach((_, idx) => {
          const r = 1.0 + idx * 0.62;
          const isHighlighted = selectedShellIndex === null || selectedShellIndex === idx;
          const geo = track(
            new THREE.SphereGeometry(r, 36, 28, 0, Math.PI * 1.45, 0, Math.PI)
          );
          const mat = track(
            new THREE.MeshStandardMaterial({
              color: shellColors[idx % shellColors.length],
              transparent: shellAppearance === 'translucent' || !isHighlighted,
              opacity: !isHighlighted ? 0.08 : shellAppearance === 'translucent' ? 0.28 : 0.92,
              roughness: 0.3,
              metalness: 0.15,
              side: THREE.DoubleSide,
              depthWrite: shellAppearance === 'solid' && isHighlighted,
            })
          );
          rootGroup.add(new THREE.Mesh(geo, mat));
        });
      }
    }

    // Drag-to-rotate + scroll-to-zoom controls
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      rootGroup.rotation.y += dx * 0.008;
      rootGroup.rotation.x += dy * 0.008;
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onWheel = (e) => {
      e.preventDefault();
      camera.position.z = Math.max(5.5, Math.min(24, camera.position.z + e.deltaY * 0.01));
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('wheel', onWheel, { passive: false });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let lastTime = performance.now();
    const animate = (now) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const { isPlaying: playing, speed: spd } = stateRef.current;
      if (playing) {
        if (mode === 'structure') {
          electronsAnim.forEach(({ pivot, angularSpeed }) => {
            pivot.rotation.y += angularSpeed * dt * spd * 1.4;
          });
          if (!isDragging) {
            rootGroup.rotation.y += dt * 0.12 * spd;
          }
        } else if (!isDragging) {
          rootGroup.rotation.y += dt * 0.28 * spd;
          rootGroup.rotation.x = Math.sin(now * 0.0003) * 0.18;
        }
      }
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose && d.dispose());
      renderer.dispose();
    };
  }, [element, mode, orbitalSubMode, selectedOrbitalType, selectedShellIndex, shellAppearance, darkTheme]);

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
}
