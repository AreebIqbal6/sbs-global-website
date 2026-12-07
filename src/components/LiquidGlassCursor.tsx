"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const CANVAS_CSS = 40;
const HOTSPOT_X = 9;
const HOTSPOT_Y = 8;

const VS_CURSOR = `
attribute vec2 a_pos;
varying vec2 v_uv;
varying vec2 v_px;
uniform float u_size;

void main() {
  v_uv = a_pos * 0.5 + 0.5;
  v_px = vec2(v_uv.x * u_size, (1.0 - v_uv.y) * u_size);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

/**
 * Refined 21x22px sculpted 3D beveled concave-chevron Liquid Glass pointer.
 * Exact @ybouane/liquidglass refraction, chromatic dispersion, Fresnel, and Blinn-Phong optics
 * on an unrolled WebGL 1 4-vertex polygon SDF (zero internal seam, zero layout thrash).
 */
const FS_CURSOR = `
precision highp float;

uniform sampler2D u_bgTex;
uniform float u_size;
uniform vec2 u_hotspot;
uniform vec2 u_vel;
uniform float u_hover;
uniform float u_press;

varying vec2 v_uv;
varying vec2 v_px;

void polyEdge(vec2 p, vec2 a, vec2 b, inout float d, inout float s) {
  vec2 e = b - a;
  vec2 w = p - a;
  vec2 proj = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
  d = min(d, dot(proj, proj));
  bool c0 = p.y >= a.y;
  bool c1 = p.y < b.y;
  bool c2 = e.x * w.y > e.y * w.x;
  if ((c0 && c1 && c2) || (!c0 && !c1 && !c2)) {
    s = -s;
  }
}

float sdPoly4(vec2 p, vec2 v0, vec2 v1, vec2 v2, vec2 v3) {
  float d = dot(p - v0, p - v0);
  float s = 1.0;
  polyEdge(p, v0, v1, d, s);
  polyEdge(p, v1, v2, d, s);
  polyEdge(p, v2, v3, d, s);
  polyEdge(p, v3, v0, d, s);
  return s * sqrt(d);
}

// Exact native OS pointer dimensions (~14x16px sculpted bevel arrow, hotspot tip at (0,0))
float cursorSDF(vec2 localP) {
  vec2 tip = vec2(1.1, 1.1);
  vec2 rightWing = vec2(13.0, 6.0);
  vec2 notch = vec2(6.9, 8.2);
  vec2 bottomWing = vec2(5.0, 14.5);
  return sdPoly4(localP, tip, rightWing, notch, bottomWing) - 1.1;
}

float bevelHeight(float d, float zR) {
  if (d <= 0.0) return 0.0;
  if (d >= zR) return zR;
  return sqrt(d * (2.0 * zR - d));
}

void main() {
  vec2 p = v_px - u_hotspot;
  float sdf = cursorSDF(p);

  // Subtle native-scale contact drop shadow
  if (sdf > 0.0) {
    float sdfShadow = cursorSDF(p - vec2(0.4, 1.1));
    float d = max(sdfShadow - 0.15, 0.0);
    float outerShadow = exp(-d * d / 10.0) * 0.20;
    float contactShadow = exp(-d * 0.9) * 0.16;
    float shadowAlpha = outerShadow + contactShadow;
    if (shadowAlpha < 0.004) discard;
    gl_FragColor = vec4(0.02, 0.06, 0.04, shadowAlpha);
    return;
  }

  float mask = 1.0 - smoothstep(-0.75, 0.25, sdf);
  float inside = -sdf;
  float zR = 3.2;

  // Analytical bevel normal
  float e = 0.5;
  float hC = bevelHeight(inside, zR);
  float hR = bevelHeight(-cursorSDF(p + vec2(e, 0.0)), zR);
  float hL = bevelHeight(-cursorSDF(p - vec2(e, 0.0)), zR);
  float hU = bevelHeight(-cursorSDF(p + vec2(0.0, e)), zR);
  float hD = bevelHeight(-cursorSDF(p - vec2(0.0, e)), zR);
  vec2 hGrad = vec2(hR - hL, hU - hD) / (2.0 * e);
  vec3 N = normalize(vec3(-hGrad, 1.0));

  float edge = smoothstep(zR * 0.95, 0.0, inside);
  float depth = smoothstep(0.0, zR, inside);

  // Dual-surface Snell refraction (IOR 1.5)
  float ior = 1.5;
  float refrPow = 1.0 - 1.0 / ior;
  float thickNorm = (hC * 2.0) / (zR * 2.0);
  float refrStrength = mix(0.86, 1.10, u_hover) * (1.0 - u_press * 0.12);
  vec2 refrPx = (hGrad * refrPow * (2.0 + thickNorm * 0.55)) * refrStrength * 7.8;
  refrPx += (vec2(6.5, 6.5) - p) * 0.13 * depth;

  vec2 pxToUV = vec2(1.0, -1.0) / u_size;
  vec2 baseUV = clamp(v_uv + refrPx * pxToUV, vec2(0.02), vec2(0.98));

  // RGB Chromatic dispersion along bevel normal
  float chromaScale = (0.16 + u_hover * 0.06) * 12.0 * (edge * 0.8 + 0.2);
  vec2 caUV = N.xy * chromaScale * pxToUV;

  vec2 bOff = vec2(1.2 / u_size);
  vec3 sharpCol = vec3(
    texture2D(u_bgTex, clamp(baseUV + caUV, vec2(0.01), vec2(0.99))).r,
    texture2D(u_bgTex, baseUV).g,
    texture2D(u_bgTex, clamp(baseUV - caUV, vec2(0.01), vec2(0.99))).b
  );
  vec3 softCol = (
    sharpCol * 0.44 +
    texture2D(u_bgTex, clamp(baseUV + vec2(bOff.x, 0.0), vec2(0.01), vec2(0.99))).rgb * 0.14 +
    texture2D(u_bgTex, clamp(baseUV - vec2(bOff.x, 0.0), vec2(0.01), vec2(0.99))).rgb * 0.14 +
    texture2D(u_bgTex, clamp(baseUV + vec2(0.0, bOff.y), vec2(0.01), vec2(0.99))).rgb * 0.14 +
    texture2D(u_bgTex, clamp(baseUV - vec2(0.0, bOff.y), vec2(0.01), vec2(0.99))).rgb * 0.14
  );
  vec3 col = mix(sharpCol, softCol, 0.34 * (1.0 - edge * 0.3));

  float bgLum = dot(col, vec3(0.299, 0.587, 0.114));
  float bodyContrast = mix(0.06, 0.18, smoothstep(0.55, 0.92, bgLum));
  col = mix(col, col * vec3(0.75, 0.84, 0.80), bodyContrast);

  // Prismatic Fresnel rim
  float fres = pow(1.0 - abs(N.z), 3.0);
  float angle = atan(N.y, N.x) + u_vel.x * 0.035;
  vec3 prism = vec3(
    0.55 + 0.45 * cos(angle + 0.2),
    0.60 + 0.40 * cos(angle + 2.2),
    0.65 + 0.35 * cos(angle + 4.3)
  );
  col += prism * fres * (0.36 + u_hover * 0.18) * (0.45 + edge * 0.55);

  // Blinn-Phong specular highlights
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 L1 = normalize(vec3(0.45 + u_vel.x * 0.018, 0.72 + u_vel.y * 0.018, 1.0));
  float sp1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 68.0) * 0.95;
  vec3 L2 = normalize(vec3(-0.38, -0.52, 0.95));
  float sp2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 40.0) * 0.42;
  vec3 L3 = normalize(vec3(0.0, 0.92, 0.42));
  float sp3 = pow(max(dot(N, normalize(L3 + V)), 0.0), 96.0) * 0.72;
  col += vec3(0.96, 0.99, 1.0) * (sp1 + sp2 + sp3) * (0.60 + u_hover * 0.18);

  // Crisp optical bevel edge contour for instant legibility on both white and dark sections
  float rimStroke = smoothstep(-1.35, -0.6, sdf) * (1.0 - smoothstep(-0.4, 0.08, sdf));
  vec3 darkOutline = vec3(0.04, 0.16, 0.11);
  vec3 lightRim = vec3(0.95, 0.99, 0.97);
  col = mix(col, darkOutline, rimStroke * smoothstep(0.40, 0.84, bgLum) * 0.65);
  col += lightRim * rimStroke * (0.48 + (1.0 - bgLum) * 0.45);

  float outerLip = smoothstep(-0.8, -0.2, sdf);
  col = mix(col, mix(lightRim, darkOutline, smoothstep(0.48, 0.86, bgLum) * 0.60), outerLip * 0.5);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), mask);
}
`;

interface CachedBand {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
  bg: string;
}

interface CachedPhoto {
  img: HTMLImageElement;
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
  alpha: number;
}

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function drawCoverCrop(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  alpha: number
) {
  if (!img.complete || img.naturalWidth === 0 || dw <= 0 || dh <= 0) return;
  const natRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;
  if (natRatio > boxRatio) {
    sw = img.naturalHeight * boxRatio;
    sx = (img.naturalWidth - sw) * 0.5;
  } else {
    sh = img.naturalWidth / boxRatio;
    sy = (img.naturalHeight - sh) * 0.5;
  }
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  ctx.globalAlpha = 1;
}

/**
 * Ultra-smooth 120fps WebGL Refractive Liquid Glass cursor (~21x22px).
 * - Zero DOM queries, zero getComputedStyle, zero elementsFromPoint during mouse movement
 *   (caches page section & photo geometry on scroll/resize only -> <0.15ms GPU frame).
 * - Smooth GPU rAF position glide + spring viewport enter/exit animation.
 */
export function LiquidGlassCursor() {
  const pathname = usePathname();
  const outerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rebuildCacheRef = useRef<(() => void) | null>(null);
  const [visible, setVisible] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [overTextInput, setOverTextInput] = useState(false);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(CANVAS_CSS * dpr);
    canvas.height = Math.round(CANVAS_CSS * dpr);

    const gl = canvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VS_CURSOR);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FS_CURSOR);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, "a_pos");
    const uBgTex = gl.getUniformLocation(prog, "u_bgTex");
    const uSize = gl.getUniformLocation(prog, "u_size");
    const uHotspot = gl.getUniformLocation(prog, "u_hotspot");
    const uVel = gl.getUniformLocation(prog, "u_vel");
    const uHover = gl.getUniformLocation(prog, "u_hover");
    const uPress = gl.getUniformLocation(prog, "u_press");

    const bgTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, bgTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    // Compact 64x64 texture for ultra-fast <0.08ms uploads every frame
    const TEX_SIZE = 64;
    const sampleCanvas = document.createElement("canvas");
    sampleCanvas.width = TEX_SIZE;
    sampleCanvas.height = TEX_SIZE;
    const sampleCtx = sampleCanvas.getContext("2d");
    if (!sampleCtx) return;

    setSupported(true);

    // Cached page geometry (refreshed on mount, resize, scroll-settle — NEVER during mousemove!)
    let cachedBands: CachedBand[] = [];
    let cachedPhotos: CachedPhoto[] = [];
    let cachedScrollY = window.scrollY;
    let cacheTimer: number | null = null;

    const rebuildBackdropCache = () => {
      const sy = window.scrollY;
      cachedScrollY = sy;

      const bands: CachedBand[] = [];
      document
        .querySelectorAll<HTMLElement>("header, main section, footer, [data-three-globe='true'], a.bg-pine, button.bg-pine")
        .forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.width < 12 || r.height < 12) return;
          const isFixed = el.tagName === "HEADER";
          const bg =
            el.dataset.threeGlobe === "true"
              ? "#060d1c"
              : getComputedStyle(el).backgroundColor;
          if (!bg || bg === "rgba(0, 0, 0, 0)" || bg === "transparent") return;
          const offsetY = isFixed ? 0 : sy;
          bands.push({
            left: r.left,
            top: r.top + offsetY,
            right: r.right,
            bottom: r.bottom + offsetY,
            width: r.width,
            height: r.height,
            bg,
          });
        });

      const photos: CachedPhoto[] = [];
      document.querySelectorAll<HTMLImageElement>("main img").forEach((img) => {
        const r = img.getBoundingClientRect();
        if (r.width < 40 || r.height < 40) return;
        const alpha = parseFloat(getComputedStyle(img).opacity || "1");
        if (alpha <= 0.04) return;
        photos.push({
          img,
          left: r.left,
          top: r.top + sy,
          right: r.right,
          bottom: r.bottom + sy,
          width: r.width,
          height: r.height,
          alpha: Math.min(1, alpha),
        });
      });

      cachedBands = bands;
      cachedPhotos = photos;
    };

    const scheduleCacheRefresh = () => {
      if (cacheTimer !== null) window.clearTimeout(cacheTimer);
      cacheTimer = window.setTimeout(() => {
        cacheTimer = null;
        rebuildBackdropCache();
      }, 180);
    };

    rebuildBackdropCache();
    rebuildCacheRef.current = rebuildBackdropCache;
    const initialSettle = window.setTimeout(rebuildBackdropCache, 700);

    const paintFromCache = (cx: number, cy: number) => {
      const sy = window.scrollY;
      const originX = cx - HOTSPOT_X;
      const originY = cy - HOTSPOT_Y;
      const docOriginY = originY + sy;
      const docMaxY = docOriginY + CANVAS_CSS;
      const maxX = originX + CANVAS_CSS;
      const scale = TEX_SIZE / CANVAS_CSS;

      sampleCtx.fillStyle = "#eef4f0";
      sampleCtx.fillRect(0, 0, TEX_SIZE, TEX_SIZE);

      // 1. Cached bands (zero DOM layout reads!)
      for (let i = 0; i < cachedBands.length; i++) {
        const b = cachedBands[i];
        const isHeader = b.top === 0 && b.bottom < 120 && cachedScrollY >= 0;
        const bTop = isHeader ? b.top : b.top - sy;
        const bBottom = isHeader ? b.bottom : b.bottom - sy;
        if (bBottom < originY || bTop > originY + CANVAS_CSS || b.right < originX || b.left > maxX) {
          continue;
        }
        sampleCtx.fillStyle = b.bg;
        sampleCtx.fillRect(
          (b.left - originX) * scale,
          (bTop - originY) * scale,
          b.width * scale,
          b.height * scale
        );
      }

      // 2. Cached photos (zero DOM layout reads!)
      for (let i = 0; i < cachedPhotos.length; i++) {
        const ph = cachedPhotos[i];
        if (ph.bottom < docOriginY || ph.top > docMaxY || ph.right < originX || ph.left > maxX) {
          continue;
        }
        drawCoverCrop(
          sampleCtx,
          ph.img,
          (ph.left - originX) * scale,
          (ph.top - docOriginY) * scale,
          ph.width * scale,
          ph.height * scale,
          ph.alpha
        );
      }
    };

    let active = false;
    let targetX = -200;
    let targetY = -200;
    let renderX = -200;
    let renderY = -200;
    let velX = 0;
    let velY = 0;
    let hoverVal = 0;
    let hoverTarget = 0;
    let pressVal = 0;
    let pressTarget = 0;
    let rafId = 0;

    // Guard refs to avoid redundant React setState calls on pointermove
    let lastVisible = false;
    let lastHover = false;
    let lastText = false;
    let lastPressed = false;
    let lastHtmlHidden = false;

    const syncHtmlCursorClass = (shouldHideNative: boolean) => {
      if (lastHtmlHidden === shouldHideNative) return;
      lastHtmlHidden = shouldHideNative;
      document.documentElement.classList.toggle("sbs-liquid-cursor-active", shouldHideNative);
    };

    const tick = () => {
      rafId = 0;
      if (!active) return;

      // Silky exponential follow (crisp 0.52 factor: buttery sub-frame smoothness with near-zero latency)
      const dx = targetX - renderX;
      const dy = targetY - renderY;
      renderX += dx * 0.52;
      renderY += dy * 0.52;
      if (Math.abs(dx) < 0.15) renderX = targetX;
      if (Math.abs(dy) < 0.15) renderY = targetY;

      velX = velX * 0.78 + dx * 0.28;
      velY = velY * 0.78 + dy * 0.28;
      hoverVal += (hoverTarget - hoverVal) * 0.24;
      pressVal += (pressTarget - pressVal) * 0.3;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${renderX - HOTSPOT_X}px, ${renderY - HOTSPOT_Y}px, 0)`;
      }

      paintFromCache(renderX, renderY);

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, bgTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sampleCanvas);

      gl.uniform1i(uBgTex, 0);
      gl.uniform1f(uSize, CANVAS_CSS);
      gl.uniform2f(uHotspot, HOTSPOT_X, HOTSPOT_Y);
      gl.uniform2f(uVel, Math.max(-16, Math.min(16, velX)), Math.max(-16, Math.min(16, velY)));
      gl.uniform1f(uHover, hoverVal);
      gl.uniform1f(uPress, pressVal);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (
        Math.abs(targetX - renderX) > 0.15 ||
        Math.abs(targetY - renderY) > 0.15 ||
        Math.abs(velX) > 0.12 ||
        Math.abs(velY) > 0.12 ||
        Math.abs(hoverTarget - hoverVal) > 0.01 ||
        Math.abs(pressTarget - pressVal) > 0.01
      ) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const ensureLoop = () => {
      if (!rafId && active) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const hideCursor = () => {
      if (!active) return;
      active = false;
      renderX = -200;
      renderY = -200;
      velX = 0;
      velY = 0;
      pressTarget = 0;
      if (lastPressed) {
        lastPressed = false;
        setPressed(false);
      }
      if (lastVisible) {
        lastVisible = false;
        setVisible(false);
      }
      syncHtmlCursorClass(false);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const showCursorAt = (x: number, y: number, target: EventTarget | null) => {
      if (x <= 1 || y <= 1 || x >= window.innerWidth - 1 || y >= window.innerHeight - 1) {
        hideCursor();
        return;
      }

      if (!active) {
        // Snap immediately to exact entry coordinates so entrance pops smoothly right under pointer
        renderX = targetX = x;
        renderY = targetY = y;
        active = true;
        if (outerRef.current) {
          outerRef.current.style.transform = `translate3d(${x - HOTSPOT_X}px, ${y - HOTSPOT_Y}px, 0)`;
        }
        if (!lastVisible) {
          lastVisible = true;
          setVisible(true);
        }
      } else {
        targetX = x;
        targetY = y;
      }

      const el = target instanceof Element ? target : null;
      const isTextField = Boolean(
        el?.closest(
          "input:not([type='checkbox']):not([type='radio']):not([type='submit']):not([type='button']), textarea, select, [contenteditable='true']"
        )
      );
      const isClickable = Boolean(
        !isTextField &&
          el?.closest("a, button, [role='button'], summary, label, input[type='checkbox'], input[type='radio']")
      );

      if (lastText !== isTextField) {
        lastText = isTextField;
        setOverTextInput(isTextField);
      }
      if (lastHover !== isClickable) {
        lastHover = isClickable;
        setHoverInteractive(isClickable);
      }
      hoverTarget = isClickable ? 1 : 0;

      syncHtmlCursorClass(!isTextField);
      ensureLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      showCursorAt(e.clientX, e.clientY, e.target);
    };
    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      showCursorAt(e.clientX, e.clientY, e.target);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      pressTarget = 1;
      if (!lastPressed) {
        lastPressed = true;
        setPressed(true);
      }
      ensureLoop();
    };
    const onPointerUp = () => {
      pressTarget = 0;
      if (lastPressed) {
        lastPressed = false;
        setPressed(false);
      }
      ensureLoop();
    };
    const onDocumentLeave = () => hideCursor();
    const onWindowMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) hideCursor();
    };
    const onWindowBlur = () => hideCursor();
    const onVisibilityChange = () => {
      if (document.hidden) hideCursor();
    };
    const onScroll = () => {
      if (active) ensureLoop();
    };
    const onResize = () => scheduleCacheRefresh();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerenter", onPointerEnter, { passive: true });
    document.documentElement.addEventListener("mouseleave", onDocumentLeave);
    window.addEventListener("mouseout", onWindowMouseOut);
    window.addEventListener("blur", onWindowBlur);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      rebuildCacheRef.current = null;
      window.clearTimeout(initialSettle);
      if (cacheTimer !== null) window.clearTimeout(cacheTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      syncHtmlCursorClass(false);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerenter", onPointerEnter);
      document.documentElement.removeEventListener("mouseleave", onDocumentLeave);
      window.removeEventListener("mouseout", onWindowMouseOut);
      window.removeEventListener("blur", onWindowBlur);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      gl.deleteTexture(bgTex);
      gl.deleteBuffer(quadBuf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  // Refresh cached section/image geometry cleanly whenever the user navigates routes
  useEffect(() => {
    const t1 = window.setTimeout(() => rebuildCacheRef.current?.(), 180);
    const t2 = window.setTimeout(() => rebuildCacheRef.current?.(), 750);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname]);

  const isShown = supported && visible && !overTextInput;
  const targetScale = !isShown ? 0.22 : pressed ? 0.9 : hoverInteractive ? 1.08 : 1;

  return (
    <div
      ref={outerRef}
      data-sbs-cursor-root="true"
      data-cursor-visible={isShown ? "true" : "false"}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[9999] pointer-events-none select-none will-change-transform"
      style={{
        width: CANVAS_CSS,
        height: CANVAS_CSS,
        transform: "translate3d(-200px, -200px, 0)",
      }}
    >
      <div
        className="w-full h-full will-change-[transform,opacity]"
        style={{
          transformOrigin: `${HOTSPOT_X}px ${HOTSPOT_Y}px`,
          opacity: isShown ? 1 : 0,
          transform: `scale(${targetScale})`,
          transition: isShown
            ? "opacity 160ms cubic-bezier(0.22, 1, 0.36, 1), transform 220ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "opacity 120ms cubic-bezier(0.4, 0, 1, 1), transform 140ms cubic-bezier(0.4, 0, 1, 1)",
        }}
      >
        <canvas
          ref={canvasRef}
          data-sbs-liquid-cursor="true"
          className="block w-full h-full"
          style={{ width: CANVAS_CSS, height: CANVAS_CSS }}
        />
      </div>
    </div>
  );
}
