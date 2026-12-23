import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Move3d, Sun, Moon } from 'lucide-react';

const HUBS = [
  {
    id: 'hcmc',
    name: 'Ho Chi Minh City',
    role: 'B3matching Asia HQ',
    lat: 10.8231,
    lng: 106.6297,
    color: '#e4193b',
    size: 0.048,
    detail: 'Dual offices (District 3 & QTSC 1, D12) — Enterprise BD, site visits & B-English.',
  },
  {
    id: 'hanoi',
    name: 'Hanoi',
    role: 'North Vietnam Hub',
    lat: 21.0285,
    lng: 105.8542,
    color: '#ffd93b',
    size: 0.042,
    detail: 'Telecom operators, Government access & World Mobile Broadband Cloud & AI Summit.',
  },
  {
    id: 'india',
    name: 'India',
    role: 'Tech & Cyber Corridor',
    lat: 12.9716,
    lng: 77.5946,
    color: '#43c0dc',
    size: 0.038,
    detail: 'Cross-border business trips, cybersecurity events, SaaS & CPaaS expansion.',
  },
  {
    id: 'singapore',
    name: 'Singapore',
    role: 'APAC HQ & Capital',
    lat: 1.3521,
    lng: 103.8198,
    color: '#ffd93b',
    size: 0.038,
    detail: 'Regional headquarters launching Vietnam market entry, M&A sourcing & partnerships.',
  },
  {
    id: 'taiwan',
    name: 'Taiwan',
    role: 'Deep-Tech & Hardware',
    lat: 25.033,
    lng: 121.5654,
    color: '#43c0dc',
    size: 0.038,
    detail: 'Technology FDI firms seeking enterprise pilots & local commercial representation.',
  },
];

const ARCS = [
  ['india', 'hcmc', 0x43c0dc],
  ['india', 'hanoi', 0xffd93b],
  ['singapore', 'hcmc', 0xe4193b],
  ['taiwan', 'hanoi', 0xffd93b],
  ['taiwan', 'hcmc', 0x43c0dc],
  ['hanoi', 'hcmc', 0xf8f7f4],
];

function createCloudTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 1024, 512);

  // Soft wispy atmospheric cloud bands
  for (let i = 0; i < 160; i++) {
    const x = Math.random() * 1024;
    const y = 36 + Math.random() * 440;
    const rx = 24 + Math.random() * 88;
    const ry = 6 + Math.random() * 18;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
    g.addColorStop(0, 'rgba(255,255,255,0.26)');
    g.addColorStop(0.55, 'rgba(245,250,255,0.11)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

// Matches Three.js SphereGeometry UV mapping for equirectangular maps
function latLngToVec3(lat, lng, radius = 1.45) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export default function Globe3D({ className = '' }) {
  const mountRef = useRef(null);
  const materialRef = useRef(null);
  const dayTexRef = useRef(null);
  const nightTexRef = useRef(null);
  const targetRotRef = useRef({ y: -((105 + 90) * Math.PI) / 180, x: 0.24, active: false });

  const [selectedId, setSelectedId] = useState('hcmc');
  const [mode, setMode] = useState('day'); // 'day' | 'night'
  const [webglError, setWebglError] = useState(false);

  const selected = HUBS.find((h) => h.id === selectedId) || HUBS[0];

  const handleSelectHub = (hub) => {
    setSelectedId(hub.id);
    // Align longitude toward camera (+Z faces lng = -90 in Three.js SphereGeometry)
    const targetY = -((hub.lng + 90) * (Math.PI / 180));
    const targetX = hub.lat * (Math.PI / 180) * 0.72;
    targetRotRef.current = { y: targetY, x: targetX, active: true };
  };

  useEffect(() => {
    if (!materialRef.current) return;
    if (mode === 'night' && nightTexRef.current) {
      materialRef.current.map = nightTexRef.current;
      materialRef.current.emissiveMap = nightTexRef.current;
      materialRef.current.emissive = new THREE.Color(0xffe0a8);
      materialRef.current.emissiveIntensity = 0.52;
      materialRef.current.needsUpdate = true;
    } else if (dayTexRef.current) {
      materialRef.current.map = dayTexRef.current;
      materialRef.current.emissiveMap = null;
      materialRef.current.emissive = new THREE.Color(0x040b14);
      materialRef.current.emissiveIntensity = 0.15;
      materialRef.current.needsUpdate = true;
    }
  }, [mode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 390;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.z = 4.15;

    const globeGroup = new THREE.Group();
    // Initial orientation pointing squarely at Vietnam / Southeast Asia & India
    globeGroup.rotation.y = -((102 + 90) * Math.PI) / 180;
    globeGroup.rotation.x = 0.24;
    scene.add(globeGroup);

    const R = 1.42;

    // Load real NASA Blue Marble satellite textures bundled locally in public/images/earth/
    const loader = new THREE.TextureLoader();
    const dayTex = loader.load('/images/earth/earth-day.jpg');
    dayTex.colorSpace = THREE.SRGBColorSpace;
    dayTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    dayTexRef.current = dayTex;

    const nightTex = loader.load('/images/earth/earth-night.jpg');
    nightTex.colorSpace = THREE.SRGBColorSpace;
    nightTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    nightTexRef.current = nightTex;

    const bumpTex = loader.load('/images/earth/earth-bump.png');

    const earthGeo = new THREE.SphereGeometry(R, 72, 72);
    const earthMat = new THREE.MeshPhongMaterial({
      map: dayTex,
      bumpMap: bumpTex,
      bumpScale: 0.045,
      specular: new THREE.Color(0x284e70),
      shininess: 14,
      emissive: new THREE.Color(0x040b14),
      emissiveIntensity: 0.15,
    });
    materialRef.current = earthMat;
    globeGroup.add(new THREE.Mesh(earthGeo, earthMat));

    // Subtle wispy drifting cloud layer
    const cloudTex = createCloudTexture();
    const cloudMesh = new THREE.Mesh(
      new THREE.SphereGeometry(R + 0.022, 56, 56),
      new THREE.MeshPhongMaterial({
        map: cloudTex,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
      })
    );
    globeGroup.add(cloudMesh);

    // Subtle warm-blue atmospheric Rayleigh rim halo
    const haloGeo = new THREE.SphereGeometry(R * 1.13, 48, 48);
    const haloMat = new THREE.ShaderMaterial({
      uniforms: { glowColor: { value: new THREE.Color(0x7cc8ff) } },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.64 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.1);
          gl_FragColor = vec4(glowColor, intensity * 0.58);
        }
      `,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });
    scene.add(new THREE.Mesh(haloGeo, haloMat));

    // Hub pins + gentle pulsing halos
    const hubMap = {};
    const pulseMeshes = [];
    HUBS.forEach((hub) => {
      const pos = latLngToVec3(hub.lat, hub.lng, R + 0.032);
      hubMap[hub.id] = pos;

      // Pin core
      const marker = new THREE.Mesh(
        new THREE.SphereGeometry(hub.size, 20, 20),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(hub.color) })
      );
      marker.position.copy(pos);
      globeGroup.add(marker);

      // Pin white center specular
      const core = new THREE.Mesh(
        new THREE.SphereGeometry(hub.size * 0.42, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      core.position.copy(pos.clone().multiplyScalar(1.006));
      globeGroup.add(core);

      // Surface ring
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(hub.size * 1.35, hub.size * 1.85, 32),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(hub.color),
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.85,
        })
      );
      ring.position.copy(pos);
      ring.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(ring);
      pulseMeshes.push(ring);
    });

    // 3D Geodesic Corridor Arcs + smooth light travelers
    const travelers = [];
    ARCS.forEach(([fromId, toId, colorHex], idx) => {
      const start = hubMap[fromId];
      const end = hubMap[toId];
      if (!start || !end) return;
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(R + 0.2 + dist * 0.34);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(56));
      const arcMat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.78 });
      globeGroup.add(new THREE.Line(arcGeo, arcMat));

      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.021, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      globeGroup.add(dot);
      travelers.push({ curve, mesh: dot, offset: idx * 0.19, speed: 0.2 + (idx % 3) * 0.045 });
    });

    // Balanced realistic studio-sunlight illumination
    scene.add(new THREE.AmbientLight(0xd9e8f8, 1.05));
    const sunLight = new THREE.DirectionalLight(0xfff4df, 1.65);
    sunLight.position.set(5, 3, 5.5);
    scene.add(sunLight);
    const rimLight = new THREE.DirectionalLight(0x63b3ed, 0.45);
    rimLight.position.set(-5, -1, 2);
    scene.add(rimLight);

    // Drag-to-orbit with smooth inertia
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;

    const onDown = (e) => {
      isDragging = true;
      targetRotRef.current.active = false;
      const pt = e.touches ? e.touches[0] : e;
      prevX = pt.clientX;
      prevY = pt.clientY;
      dom.style.cursor = 'grabbing';
    };
    const onMove = (e) => {
      if (!isDragging) return;
      const pt = e.touches ? e.touches[0] : e;
      velX = (pt.clientX - prevX) * 0.0052;
      velY = (pt.clientY - prevY) * 0.0052;
      globeGroup.rotation.y += velX;
      globeGroup.rotation.x = Math.max(-0.82, Math.min(0.82, globeGroup.rotation.x + velY));
      prevX = pt.clientX;
      prevY = pt.clientY;
    };
    const onUp = () => {
      isDragging = false;
      dom.style.cursor = 'grab';
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.setAttribute('aria-label', 'Interactive 3D Earth globe showing Vietnam and APAC corridors');
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 390;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      cloudMesh.rotation.y = t * 0.014;

      if (!isDragging) {
        if (targetRotRef.current.active) {
          globeGroup.rotation.y += (targetRotRef.current.y - globeGroup.rotation.y) * 0.065;
          globeGroup.rotation.x += (targetRotRef.current.x - globeGroup.rotation.x) * 0.065;
          if (
            Math.abs(targetRotRef.current.y - globeGroup.rotation.y) < 0.008 &&
            Math.abs(targetRotRef.current.x - globeGroup.rotation.x) < 0.008
          ) {
            targetRotRef.current.active = false;
          }
        } else {
          velX *= 0.94;
          velY *= 0.94;
          globeGroup.rotation.y += 0.0014 + velX;
          globeGroup.rotation.x = Math.max(-0.82, Math.min(0.82, globeGroup.rotation.x + velY));
        }
      }

      pulseMeshes.forEach((ring, i) => {
        const s = 1 + 0.42 * Math.sin(t * 2.5 + i);
        ring.scale.set(s, s, 1);
        ring.material.opacity = 0.85 - 0.55 * Math.abs(Math.sin(t * 2.5 + i));
      });

      travelers.forEach(({ curve, mesh, offset, speed }) => {
        mesh.position.copy(curve.getPointAt((t * speed + offset) % 1));
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      dayTex.dispose();
      nightTex.dispose();
      bumpTex.dispose();
      cloudTex.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  return (
    <div
      className={`relative rounded-[28px] bg-[#0a0e16]/72 border border-white/14 p-4 sm:p-5 shadow-2xl overflow-hidden backdrop-blur-xl ${className}`}
    >
      {/* Top editorial control bar */}
      <div className="flex items-center justify-between gap-2 relative z-10 px-1">
        <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-white/80">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ffd93b]" />
          APAC Corridor · 3D Atlas
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode((m) => (m === 'day' ? 'night' : 'day'))}
            className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-white/90 transition cursor-pointer"
            aria-label={`Switch globe to ${mode === 'day' ? 'night lights' : 'daylight'} view`}
          >
            {mode === 'day' ? <Moon className="w-3 h-3 text-[#ffd93b]" /> : <Sun className="w-3 h-3 text-[#ffd93b]" />}
            {mode === 'day' ? 'Night' : 'Day'}
          </button>
          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono text-white/55">
            <Move3d className="w-3 h-3" /> Orbit
          </span>
        </div>
      </div>

      {/* Three.js Canvas */}
      <div ref={mountRef} className="w-full h-[290px] sm:h-[340px] relative z-10">
        {webglError && (
          <div className="h-full flex items-center justify-center text-sm text-white/75">
            WebGL preview unavailable in this browser. Select a hub below.
          </div>
        )}
      </div>

      {/* Hub switcher */}
      <div className="flex flex-wrap gap-1.5 relative z-10 mb-3">
        {HUBS.map((hub) => {
          const active = hub.id === selectedId;
          return (
            <button
              key={hub.id}
              type="button"
              onClick={() => handleSelectHub(hub)}
              className={`px-3 py-1 rounded-full text-[11px] font-medium transition cursor-pointer border ${
                active
                  ? 'bg-[#f8f7f4] text-[#0e0f14] border-[#f8f7f4] font-semibold'
                  : 'bg-white/8 text-white/80 border-white/14 hover:bg-white/18'
              }`}
            >
              {hub.name}
            </button>
          );
        })}
      </div>

      {/* Active hub caption */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="relative z-10 rounded-2xl bg-white/8 border border-white/12 p-3.5 flex items-start gap-2.5"
        >
          <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: selected.color }} />
          <div>
            <div className="text-xs font-semibold text-white">
              {selected.name} <span className="font-normal text-white/55">· {selected.role}</span>
            </div>
            <p className="text-[11px] text-white/75 mt-0.5 leading-relaxed">{selected.detail}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
