"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { ArrowUpRight } from "lucide-react";
import { AnimatedMetric } from "@/components/AnimatedMetric";

interface CorridorHub {
  id: string;
  label: string;
  city: string;
  country: string;
  role: string;
  lat: number;
  lon: number;
  address: string;
  contact: string;
  standards: string[];
  summary: string;
}

const CORRIDOR_HUBS: CorridorHub[] = [
  {
    id: "faisalabad",
    label: "Faisalabad HQ",
    city: "Faisalabad",
    country: "Pakistan",
    role: "Head Office · Textile & Accord Engineering Desk",
    lat: 31.45,
    lon: 73.13,
    address: "Office # 02, 2nd Floor, NBP Plaza, Millat Chowk, Faisalabad",
    contact: "+92-346-6008829 · info@sbsglobals.com",
    standards: ["Pakistan Accord", "HRDD / GRI ESG", "ISO 9001 / 14001 / 45001"],
    summary:
      "Primary engineering dispatch hub covering spinning, weaving, dyeing, stitching, and home-textile facilities across Faisalabad, Lahore, Sialkot, and Multan.",
  },
  {
    id: "riyadh",
    label: "Riyadh Desk",
    city: "Riyadh",
    country: "Saudi Arabia",
    role: "GCC Regional Office · Enterprise & Energy Systems",
    lat: 24.71,
    lon: 46.67,
    address: "Riverwalk, Hussain Ibn Ali Road, Taawun, Riyadh, KSA",
    contact: "+966-558004287 · ahmad@sbsglobals.com",
    standards: ["ISO 50001 Energy", "ISO/IEC 27001", "GRI ESG Governance"],
    summary:
      "Dedicated Saudi Arabian consultancy desk serving GCC industrial groups, enterprise InfoSec, energy optimization, and corporate sustainability alignment.",
  },
  {
    id: "amsterdam",
    label: "EU Accord Corridor",
    city: "Amsterdam & EU",
    country: "European Union",
    role: "International Accord & CSDDD Buyer Alignment",
    lat: 52.37,
    lon: 4.9,
    address: "Alignment desk for European garment & home-textile buyer mandates",
    contact: "info@sbsglobals.com",
    standards: ["International Accord", "HRDD / EU CSDDD", "GRI Sustainability"],
    summary:
      "Helping textile and garment exporters meet European buyer requirements under the International Accord, HRDD, and GRI sustainability standards.",
  },
  {
    id: "karachi",
    label: "Karachi Export Hub",
    city: "Karachi",
    country: "Pakistan",
    role: "Export Mills · FEBS & Boiler Safety Operations",
    lat: 24.86,
    lon: 67.0,
    address: "On-site engineering audits across SITE, Korangi & Landhi industrial zones",
    contact: "+92-301-6008829 · info@sbsglobals.com",
    standards: ["Accord 4-Pillar Safety", "FEBS Readiness", "Boiler Compliance"],
    summary:
      "Rapid-response engineering field teams delivering fire compartmentation, Single Line Diagrams, boiler compliance, and APSCA pre-audit verification for export mills.",
  },
];

const ARC_CONNECTIONS: Array<[string, string]> = [
  ["faisalabad", "amsterdam"],
  ["faisalabad", "riyadh"],
  ["faisalabad", "karachi"],
  ["riyadh", "amsterdam"],
];

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function targetAnglesForLatLon(lat: number, lon: number) {
  const rotY = -((lon + 90) * Math.PI) / 180;
  const rotX = Math.max(-0.55, Math.min(0.62, ((lat - 8) * Math.PI) / 180));
  return { rotX, rotY };
}

const ATMOSPHERE_VERTEX = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ATMOSPHERE_FRAGMENT = `
  varying vec3 vNormal;
  void main() {
    float rim = max(0.0, 0.72 - dot(vNormal, vec3(0.0, 0.0, 1.0)));
    float intensity = pow(rim, 3.0);
    gl_FragColor = vec4(0.32, 0.68, 0.98, 1.0) * intensity * 1.15;
  }
`;

const STAR_VERTEX = `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    float twinkle = 0.78 + 0.22 * sin(uTime * 1.6 + aPhase);
    vAlpha = twinkle;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = max(1.9 * uPixelRatio, aSize * uPixelRatio * (78.0 / max(8.0, -mvPosition.z)));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const STAR_FRAGMENT = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;
    float core = exp(-dist * dist * 14.0);
    float halo = exp(-dist * dist * 4.5) * 0.55;
    float alpha = clamp((core + halo) * vAlpha, 0.0, 1.0);
    gl_FragColor = vec4(vColor, alpha);
  }
`;

function createRadialGlowTexture(innerRgba: string, midRgba: string): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, innerRgba);
    grad.addColorStop(0.38, midRgba);
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function seededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Photorealistic Three.js NASA Blue Marble 3D Earth Globe with topographic relief,
 * specular oceans, atmospheric Fresnel horizon glow, and accurate geographic corridor pins.
 */
export function ThreeComplianceGlobe() {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [activeHubId, setActiveHubId] = useState<string>(CORRIDOR_HUBS[0].id);
  const [shouldBoot, setShouldBoot] = useState(false);
  const targetRotRef = useRef(targetAnglesForLatLon(CORRIDOR_HUBS[0].lat, CORRIDOR_HUBS[0].lon));
  const activeHubRef = useRef<string>(CORRIDOR_HUBS[0].id);
  const isManualRef = useRef(false);

  const activeHub = CORRIDOR_HUBS.find((h) => h.id === activeHubId) ?? CORRIDOR_HUBS[0];

  const handleSelectHub = (hub: CorridorHub) => {
    setActiveHubId(hub.id);
    activeHubRef.current = hub.id;
    isManualRef.current = false;
    targetRotRef.current = targetAnglesForLatLon(hub.lat, hub.lon);
  };

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host || typeof window === "undefined") return;
    if (typeof IntersectionObserver === "undefined") {
      setShouldBoot(true);
      return;
    }
    const bootObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldBoot(true);
          bootObserver.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );
    bootObserver.observe(host);
    return () => bootObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldBoot) return;
    const host = canvasHostRef.current;
    if (!host || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = host.clientWidth || 580;
    const height = host.clientHeight || 580;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 140);
    camera.position.set(0, 0, 9.25);

    // Balanced orbital sunlight & deep-space terminator illumination
    const ambientLight = new THREE.AmbientLight(0xdce8f4, 0.68);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xf3f9ff, 0x0b1520, 0.48);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff9ee, 2.35);
    sunLight.position.set(6.5, 4.2, 7.5);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x5bb8f5, 0.75);
    rimLight.position.set(-7, -2.5, -5);
    scene.add(rimLight);

    // Deep-Space Celestial Environment: 2,400 multi-magnitude stars + inclined Milky Way dust band
    const spaceGroup = new THREE.Group();
    scene.add(spaceGroup);

    const rand = seededRandom(20261207);
    const STAR_COUNT = 1000;
    const starPositions = new Float32Array(STAR_COUNT * 3);
    const starSizes = new Float32Array(STAR_COUNT);
    const starPhases = new Float32Array(STAR_COUNT);
    const starColors = new Float32Array(STAR_COUNT * 3);

    const spectralPalette = [
      new THREE.Color(0xc4ddff), // O/B blue-white
      new THREE.Color(0xf4f8ff), // A/F pure white
      new THREE.Color(0xffffff), // Bright white
      new THREE.Color(0xfff3d6), // G solar warm white
      new THREE.Color(0xffd7a8), // K subtle warm amber
    ];

    const milkyTilt = 0.64; // ~37 deg inclined galactic plane
    const cosTilt = Math.cos(milkyTilt);
    const sinTilt = Math.sin(milkyTilt);

    for (let i = 0; i < STAR_COUNT; i++) {
      const inMilkyWay = i < STAR_COUNT * 0.38;
      const radius = 15 + rand() * 18;
      const theta = rand() * Math.PI * 2;
      let phi: number;
      if (inMilkyWay) {
        // Concentrate softly near galactic equator with Gaussian-like spread
        const spread = (rand() + rand() + rand() - 1.5) * 0.24;
        phi = Math.PI / 2 + spread;
      } else {
        phi = Math.acos(2 * rand() - 1);
      }

      const sx = radius * Math.sin(phi) * Math.cos(theta);
      const syRaw = radius * Math.cos(phi);
      const szRaw = radius * Math.sin(phi) * Math.sin(theta);

      // Tilt galactic plane naturally across the backdrop
      const sy = syRaw * cosTilt - szRaw * sinTilt;
      const sz = syRaw * sinTilt + szRaw * cosTilt;

      starPositions[i * 3] = sx;
      starPositions[i * 3 + 1] = sy;
      starPositions[i * 3 + 2] = sz;

      // Astronomical magnitude distribution: crisp pinpoint background + clearly visible medium & bright stars
      const magRoll = rand();
      starSizes[i] =
        magRoll > 0.97
          ? 2.8 + rand() * 1.6
          : magRoll > 0.84
            ? 1.6 + rand() * 0.9
            : 0.75 + rand() * 0.7;

      starPhases[i] = rand() * Math.PI * 2;

      const c = spectralPalette[Math.floor(rand() * spectralPalette.length)];
      const dim = inMilkyWay ? 0.78 + rand() * 0.22 : 0.82 + rand() * 0.18;
      starColors[i * 3] = c.r * dim;
      starColors[i * 3 + 1] = c.g * dim;
      starColors[i * 3 + 2] = c.b * dim;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute("aSize", new THREE.BufferAttribute(starSizes, 1));
    starGeo.setAttribute("aPhase", new THREE.BufferAttribute(starPhases, 1));
    starGeo.setAttribute("aColor", new THREE.BufferAttribute(starColors, 3));

    const starMat = new THREE.ShaderMaterial({
      vertexShader: STAR_VERTEX,
      fragmentShader: STAR_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    spaceGroup.add(starPoints);

    // Faint Milky Way galactic nebula wisps & distant solar horizon corona
    const nebulaTex = createRadialGlowTexture(
      "rgba(120, 170, 230, 0.14)",
      "rgba(52, 96, 148, 0.06)"
    );
    const sunTex = createRadialGlowTexture(
      "rgba(255, 248, 224, 0.55)",
      "rgba(130, 195, 255, 0.14)"
    );

    const nebulaSprites: THREE.Sprite[] = [];
    const nebulaConfigs = [
      { pos: [-8.5, 5.2, -26], scale: [26, 12, 1] },
      { pos: [6.8, -4.6, -28], scale: [24, 11, 1] },
    ];
    const nebulaMat = new THREE.SpriteMaterial({
      map: nebulaTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.75,
    });
    nebulaConfigs.forEach(({ pos, scale }) => {
      const sp = new THREE.Sprite(nebulaMat);
      sp.position.set(pos[0], pos[1], pos[2]);
      sp.scale.set(scale[0], scale[1], scale[2]);
      spaceGroup.add(sp);
      nebulaSprites.push(sp);
    });

    const sunMat = new THREE.SpriteMaterial({
      map: sunTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.85,
    });
    const sunSprite = new THREE.Sprite(sunMat);
    sunSprite.position.set(7.6, 5.4, -18);
    sunSprite.scale.set(11, 11, 1);
    scene.add(sunSprite);

    const globeGroup = new THREE.Group();
    globeGroup.position.set(0, 0.18, 0);
    globeGroup.rotation.x = targetRotRef.current.rotX;
    globeGroup.rotation.y = targetRotRef.current.rotY;
    scene.add(globeGroup);

    const RADIUS = 2.02;
    const loader = new THREE.TextureLoader();

    const colorMap = loader.load("/textures/earth-blue-marble.jpg");
    colorMap.colorSpace = THREE.SRGBColorSpace;
    colorMap.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const bumpMap = loader.load("/textures/earth-topology.png");
    const specularMap = loader.load("/textures/earth-water.png");

    // 1. Real NASA Blue Marble Earth Sphere
    const earthGeo = new THREE.SphereGeometry(RADIUS, 44, 44);
    const earthMat = new THREE.MeshPhongMaterial({
      map: colorMap,
      bumpMap,
      bumpScale: 0.045,
      specularMap,
      specular: new THREE.Color(0x3a647a),
      shininess: 22,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // 2. Rayleigh Atmospheric Rim Halo (Fresnel BackSide GLSL shader aligned with globe center)
    const atmosGeo = new THREE.SphereGeometry(RADIUS * 1.09, 32, 32);
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX,
      fragmentShader: ATMOSPHERE_FRAGMENT,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    atmosMesh.position.copy(globeGroup.position);
    scene.add(atmosMesh);

    // 3. Precise Geographic Corridor Pins + Subtle Grounded Stems
    const hubVectors = new Map<string, THREE.Vector3>();
    const pinMeshes = new Map<string, THREE.Mesh>();
    const pinGeo = new THREE.SphereGeometry(0.044, 18, 18);

    const disposables: Array<{ dispose: () => void }> = [
      starGeo,
      starMat,
      nebulaTex,
      nebulaMat,
      sunTex,
      sunMat,
      colorMap,
      bumpMap,
      specularMap,
      earthGeo,
      earthMat,
      atmosGeo,
      atmosMat,
      pinGeo,
    ];

    CORRIDOR_HUBS.forEach((hub) => {
      const surfaceVec = latLonToVector3(hub.lat, hub.lon, RADIUS + 0.012);
      const tipVec = latLonToVector3(hub.lat, hub.lon, RADIUS + 0.085);
      hubVectors.set(hub.id, surfaceVec);

      // Fine vertical pin stem
      const stemGeo = new THREE.BufferGeometry().setFromPoints([surfaceVec, tipVec]);
      const stemMat = new THREE.LineBasicMaterial({ color: 0xe6f7ed, transparent: true, opacity: 0.9 });
      globeGroup.add(new THREE.Line(stemGeo, stemMat));

      const pinMat = new THREE.MeshBasicMaterial({
        color: hub.id === activeHubRef.current ? 0x34d399 : 0xffffff,
      });
      const pinMesh = new THREE.Mesh(pinGeo, pinMat);
      pinMesh.position.copy(tipVec);
      globeGroup.add(pinMesh);

      pinMeshes.set(hub.id, pinMesh);
      disposables.push(stemGeo, stemMat, pinMat);
    });

    // 4. Clean Geodesic Trade & Compliance Flight Arcs
    ARC_CONNECTIONS.forEach(([fromId, toId]) => {
      const start = hubVectors.get(fromId);
      const end = hubVectors.get(toId);
      if (!start || !end) return;

      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(RADIUS + 0.24 + dist * 0.16);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const tubeGeo = new THREE.TubeGeometry(curve, 28, 0.0085, 6, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: 0x6ee7b7,
        transparent: true,
        opacity: 0.75,
      });
      globeGroup.add(new THREE.Mesh(tubeGeo, tubeMat));
      disposables.push(tubeGeo, tubeMat);
    });

    // Drag-to-rotate with natural inertia
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0;
    let velY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      isManualRef.current = true;
      prevX = e.clientX;
      prevY = e.clientY;
      host.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.0058;
      velX = dy * 0.0042;
      globeGroup.rotation.y += velY;
      globeGroup.rotation.x = Math.max(-0.72, Math.min(0.72, globeGroup.rotation.x + velX));
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      host.releasePointerCapture?.(e.pointerId);
    };

    host.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });

    let isVisible = true;
    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    visObserver.observe(host);

    const handleResize = () => {
      if (!host) return;
      const w = host.clientWidth || 540;
      const h = host.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(host);

    let rafId = 0;
    const startTime = performance.now();
    let lastRender = startTime;

    const renderFrame = () => {
      const elapsed = (performance.now() - startTime) * 0.001;
      starMat.uniforms.uTime.value = elapsed;

      if (!isDragging) {
        if (isManualRef.current) {
          globeGroup.rotation.y += velY + 0.0009;
          globeGroup.rotation.x = Math.max(
            -0.72,
            Math.min(0.72, globeGroup.rotation.x + velX)
          );
          velX *= 0.92;
          velY *= 0.92;
        } else {
          const target = targetRotRef.current;
          globeGroup.rotation.y += (target.rotY - globeGroup.rotation.y) * 0.055;
          globeGroup.rotation.x += (target.rotX - globeGroup.rotation.x) * 0.055;
        }
      }

      // Authentic 3D orbital starfield parallax tracking globe orientation + slow sidereal drift
      spaceGroup.rotation.y = globeGroup.rotation.y * 0.16 + elapsed * 0.004;
      spaceGroup.rotation.x = globeGroup.rotation.x * 0.14;

      pinMeshes.forEach((mesh, hubId) => {
        const isActive = hubId === activeHubRef.current;
        mesh.scale.setScalar(isActive ? 1.45 : 0.95);
        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.color.setHex(isActive ? 0x34d399 : 0xffffff);
      });

      renderer.render(scene, camera);
    };

    renderFrame();

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      if (prefersReduced || !isVisible || document.hidden) return;
      const isInteracting =
        isDragging ||
        Math.abs(velX) > 0.0008 ||
        Math.abs(velY) > 0.0008 ||
        (!isManualRef.current &&
          (Math.abs(targetRotRef.current.rotY - globeGroup.rotation.y) > 0.006 ||
            Math.abs(targetRotRef.current.rotX - globeGroup.rotation.x) > 0.006));
      if (!isInteracting && now - lastRender < 32) return;
      lastRender = now;
      renderFrame();
    };

    if (!prefersReduced) {
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      host.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      visObserver.disconnect();
      resizeObserver.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [shouldBoot]);

  return (
    <div className="rounded-xl bg-[#071A12] text-white border border-emerald-950 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:h-[580px]">
        {/* Left: Real NASA Blue Marble 3D Earth in Deep Space (Strictly locked dimensions — zero resize across hubs) */}
        <div
          className="lg:col-span-6 relative h-[480px] sm:h-[530px] lg:h-[580px] flex flex-col justify-between p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/10 overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse at 72% 20%, #0b1628 0%, #050a14 48%, #020409 100%)",
          }}
        >
          {/* Full-bleed 3D Deep Space & Earth WebGL Canvas */}
          <div
            ref={canvasHostRef}
            data-three-globe="true"
            aria-label="Interactive 3D Earth in space showing SBS Globals offices and export compliance corridors"
            className="absolute inset-0 w-full h-full z-0 cursor-grab active:cursor-grabbing touch-pan-y"
          />

          <div className="relative z-10 flex items-center justify-between gap-3 text-xs shrink-0 pointer-events-none">
            <span className="font-mono uppercase tracking-[0.14em] text-emerald-300/90">
              Active Offices &amp; Export Markets
            </span>
          </div>

          {/* Clean Architectural Corridor Selector (No Pill Overload) */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
            {CORRIDOR_HUBS.map((hub) => {
              const selected = hub.id === activeHub.id;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => handleSelectHub(hub)}
                  aria-pressed={selected}
                  className={`px-3 py-2.5 rounded-md text-xs font-medium cursor-pointer border transition-colors text-center ${
                    selected
                      ? "bg-white text-[#071A12] border-white font-semibold"
                      : "bg-[#040914]/75 text-emerald-100/90 border-white/20 hover:bg-[#0b1628]/90"
                  }`}
                >
                  {hub.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Focused Regional Corridor Brief + Digit-by-Digit Counters (Fixed-height reserved slots) */}
        <div className="lg:col-span-6 lg:h-[580px] p-7 sm:p-10 lg:p-11 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-mono text-emerald-300 truncate">{activeHub.role}</p>
              <h3 className="text-3xl sm:text-[34px] font-bold tracking-[-0.03em] leading-[1.15] text-white min-h-[44px] lg:min-h-[82px]">
                {activeHub.city}, <span className="text-emerald-300">{activeHub.country}</span>
              </h3>
            </div>

            <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed lg:min-h-[78px]">
              {activeHub.summary}
            </p>

            {/* Clean Typographic Scope Line */}
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono text-emerald-200 border-y border-white/10 py-3.5">
              {activeHub.standards.map((std) => (
                <span key={std}>{std}</span>
              ))}
            </div>

            {/* Grounded Desk Details */}
            <div className="space-y-1.5 text-xs">
              <p className="text-white/70">{activeHub.address}</p>
              <p className="font-mono text-emerald-300 font-medium">{activeHub.contact}</p>
            </div>
          </div>

          {/* Viewport-Gated Slow Digit-by-Digit Counters */}
          <div className="space-y-6 pt-6 border-t border-white/12">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  <AnimatedMetric value={2} />
                </p>
                <p className="text-[11px] sm:text-xs text-white/65 mt-1">
                  Regional Hubs (PK &amp; KSA)
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  <AnimatedMetric value={8} suffix="+" />
                </p>
                <p className="text-[11px] sm:text-xs text-white/65 mt-1">
                  ISO &amp; Buyer Frameworks
                </p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  <AnimatedMetric value={24} suffix="h" />
                </p>
                <p className="text-[11px] sm:text-xs text-white/65 mt-1">
                  Response Time
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href={`/contact/?mode=advisory&office=${encodeURIComponent(activeHub.id)}`}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-white hover:bg-emerald-50 text-[#071A12] text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Contact {activeHub.city} office</span>
                <ArrowUpRight size={15} />
              </Link>
              <Link
                href="/services/#monitoring-auditing"
                className="text-xs sm:text-sm font-medium text-emerald-200 hover:text-white underline underline-offset-4"
              >
                View supplier auditing services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
