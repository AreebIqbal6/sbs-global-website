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
      "Bridging South Asian factory CAP remediation, structural DEAs, and HRDD compliance directly with European retail and International Accord signatory benchmarks.",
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
    float intensity = pow(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
    gl_FragColor = vec4(0.36, 0.72, 0.92, 1.0) * intensity * 0.85;
  }
`;

/**
 * Photorealistic Three.js NASA Blue Marble 3D Earth Globe with topographic relief,
 * specular oceans, atmospheric Fresnel horizon glow, and accurate geographic corridor pins.
 */
export function ThreeComplianceGlobe() {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [activeHubId, setActiveHubId] = useState<string>(CORRIDOR_HUBS[0].id);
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

    const width = host.clientWidth || 540;
    const height = host.clientHeight || 440;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    // Balanced orbital sunlight & sky hemisphere illumination
    const ambientLight = new THREE.AmbientLight(0xdce8f2, 0.78);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xf3f9ff, 0x162b22, 0.55);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff9f0, 2.2);
    sunLight.position.set(6, 4.5, 8);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x6ec5e9, 0.65);
    rimLight.position.set(-7, -2, -5);
    scene.add(rimLight);

    const globeGroup = new THREE.Group();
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
    const earthGeo = new THREE.SphereGeometry(RADIUS, 64, 64);
    const earthMat = new THREE.MeshPhongMaterial({
      map: colorMap,
      bumpMap,
      bumpScale: 0.045,
      specularMap,
      specular: new THREE.Color(0x3a647a),
      shininess: 20,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // 2. Subtle Atmospheric Rim Halo (Fresnel BackSide GLSL shader)
    const atmosGeo = new THREE.SphereGeometry(RADIUS * 1.075, 48, 48);
    const atmosMat = new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX,
      fragmentShader: ATMOSPHERE_FRAGMENT,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    scene.add(atmosMesh);

    // 3. Precise Geographic Corridor Pins + Subtle Grounded Stems
    const hubVectors = new Map<string, THREE.Vector3>();
    const pinMeshes = new Map<string, THREE.Mesh>();
    const pinGeo = new THREE.SphereGeometry(0.044, 18, 18);

    const disposables: Array<{ dispose: () => void }> = [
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
      const tubeGeo = new THREE.TubeGeometry(curve, 48, 0.0085, 8, false);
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

    const renderFrame = () => {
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

      pinMeshes.forEach((mesh, hubId) => {
        const isActive = hubId === activeHubRef.current;
        mesh.scale.setScalar(isActive ? 1.45 : 0.95);
        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.color.setHex(isActive ? 0x34d399 : 0xffffff);
      });

      renderer.render(scene, camera);
    };

    renderFrame();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (prefersReduced || !isVisible || document.hidden) return;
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
  }, []);

  return (
    <div className="rounded-xl bg-[#071A12] text-white border border-emerald-950 overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:h-[580px]">
        {/* Left: Real NASA Blue Marble 3D Earth (Strictly locked dimensions — zero resize across hubs) */}
        <div className="lg:col-span-6 relative h-[480px] sm:h-[530px] lg:h-[580px] flex flex-col justify-between p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#05120D]">
          <div className="relative z-10 flex items-center justify-between gap-3 text-xs shrink-0">
            <span className="font-mono uppercase tracking-[0.14em] text-emerald-300/90">
              Global Export Corridors
            </span>
            <span className="font-mono text-white/55">Drag globe to inspect</span>
          </div>

          <div
            ref={canvasHostRef}
            data-three-globe="true"
            aria-label="Interactive 3D Earth showing SBS Globals offices and export compliance corridors"
            className="relative z-10 w-full h-[310px] sm:h-[350px] lg:h-[380px] shrink-0 cursor-grab active:cursor-grabbing touch-pan-y"
          />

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
                      : "bg-white/[0.04] text-emerald-100/85 border-white/15 hover:bg-white/10"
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
                  Proposal Response SLA
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <Link
                href={`/contact/?mode=advisory&office=${encodeURIComponent(activeHub.id)}`}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-md bg-white hover:bg-emerald-50 text-[#071A12] text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Engage {activeHub.city} desk</span>
                <ArrowUpRight size={15} />
              </Link>
              <Link
                href="/services/#monitoring-auditing"
                className="text-xs sm:text-sm font-medium text-emerald-200 hover:text-white underline underline-offset-4"
              >
                Supply-chain monitoring division
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
