"use client";

import React, { useEffect, useRef, useState } from "react";

const CANVAS_CSS = 84;
const HOTSPOT_X = 18;
const HOTSPOT_Y = 16;

const VS_CURSOR = `
attribute vec2 a_pos;
varying vec2 v_uv;
varying vec2 v_px;
uniform float u_size;

void main() {
  v_uv = a_pos * 0.5 + 0.5;
  // Local DOM-like pixel coords: (0,0) top-left, (u_size, u_size) bottom-right
  v_px = vec2(v_uv.x * u_size, (1.0 - v_uv.y) * u_size);
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

/**
 * Exact @ybouane/liquidglass optical refraction & Fresnel pipeline
 * adapted onto a sculpted 3D beveled concave-chevron arrowhead SDF
 * matching the reference glass pointer silhouette.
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

// Exact arbitrary 4-vertex polygon signed distance (WebGL 1 unrolled — zero internal seam!)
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

// Sculpted sleek rounded concave-chevron delta pointer SDF (hotspot tip at local (0,0), zero interior seam!)
float cursorSDF(vec2 localP) {
  vec2 tip = vec2(2.6, 2.6);
  vec2 rightWing = vec2(30.5, 13.5);
  vec2 notch = vec2(16.2, 18.0);
  vec2 bottomWing = vec2(11.8, 32.0);
  return sdPoly4(localP, tip, rightWing, notch, bottomWing) - 2.4;
}

// Exact ybouane/liquidglass half-circle bevel height field
float bevelHeight(float d, float zR) {
  if (d <= 0.0) return 0.0;
  if (d >= zR) return zR;
  return sqrt(d * (2.0 * zR - d));
}

void main() {
  vec2 p = v_px - u_hotspot;
  float sdf = cursorSDF(p);

  // ── Outer drop shadow (exact ybouane shadow falloff) ──
  if (sdf > 0.0) {
    float sdfShadow = cursorSDF(p - vec2(0.8, 2.2));
    float d = max(sdfShadow - 0.4, 0.0);
    float outerShadow = exp(-d * d / 36.0) * 0.24;
    float contactShadow = exp(-d * 0.48) * 0.16;
    float shadowAlpha = outerShadow + contactShadow;
    if (shadowAlpha < 0.004) discard;
    gl_FragColor = vec4(0.02, 0.06, 0.04, shadowAlpha);
    return;
  }

  // ── Anti-aliased crisp edge mask ──
  float mask = 1.0 - smoothstep(-1.1, 0.35, sdf);
  float inside = -sdf;
  float zR = 6.8;

  // ── Analytical finite-difference bevel normal (exact ybouane normal field) ──
  float e = 0.85;
  float hC = bevelHeight(inside, zR);
  float hR = bevelHeight(-cursorSDF(p + vec2(e, 0.0)), zR);
  float hL = bevelHeight(-cursorSDF(p - vec2(e, 0.0)), zR);
  float hU = bevelHeight(-cursorSDF(p + vec2(0.0, e)), zR);
  float hD = bevelHeight(-cursorSDF(p - vec2(0.0, e)), zR);
  vec2 hGrad = vec2(hR - hL, hU - hD) / (2.0 * e);
  vec3 N = normalize(vec3(-hGrad, 1.0));

  float edge = smoothstep(zR * 0.95, 0.0, inside);
  float depth = smoothstep(0.0, zR, inside);

  // ── Dual-surface biconvex refraction (Snell's Law, IOR 1.5) ──
  float ior = 1.5;
  float refrPow = 1.0 - 1.0 / ior;
  float thickNorm = (hC * 2.0) / (zR * 2.0);
  float refrStrength = mix(0.88, 1.12, u_hover) * (1.0 - u_press * 0.15);
  vec2 exitRefr = hGrad * refrPow;
  vec2 entryRefr = hGrad * refrPow;
  vec2 throughRefr = entryRefr * thickNorm * 0.55;
  vec2 refrPx = (exitRefr + entryRefr + throughRefr) * refrStrength * 14.0;
  // Subtle lens magnification toward center of the glass arrow
  vec2 centerOffset = vec2(15.0, 15.0) - p;
  refrPx += centerOffset * 0.14 * depth;

  vec2 pxToUV = vec2(1.0, -1.0) / u_size;
  vec2 baseUV = clamp(v_uv + refrPx * pxToUV, vec2(0.02), vec2(0.98));

  // ── Prismatic Chromatic Dispersion (RGB split along bevel normal) ──
  float chromaScale = (0.16 + u_hover * 0.06) * 22.0 * (edge * 0.8 + 0.2);
  vec2 caUV = N.xy * chromaScale * pxToUV;

  // Light 5-tap frosted sample blended with crisp refracted core
  vec2 bOff = vec2(1.4 / u_size);
  vec3 sharpCol = vec3(
    texture2D(u_bgTex, clamp(baseUV + caUV, vec2(0.01), vec2(0.99))).r,
    texture2D(u_bgTex, baseUV).g,
    texture2D(u_bgTex, clamp(baseUV - caUV, vec2(0.01), vec2(0.99))).b
  );
  vec3 softCol = (
    sharpCol * 0.4 +
    texture2D(u_bgTex, clamp(baseUV + vec2(bOff.x, 0.0), vec2(0.01), vec2(0.99))).rgb * 0.15 +
    texture2D(u_bgTex, clamp(baseUV - vec2(bOff.x, 0.0), vec2(0.01), vec2(0.99))).rgb * 0.15 +
    texture2D(u_bgTex, clamp(baseUV + vec2(0.0, bOff.y), vec2(0.01), vec2(0.99))).rgb * 0.15 +
    texture2D(u_bgTex, clamp(baseUV - vec2(0.0, bOff.y), vec2(0.01), vec2(0.99))).rgb * 0.15
  );
  vec3 col = mix(sharpCol, softCol, 0.35 * (1.0 - edge * 0.3));

  // Detect backdrop luminance so glass rim remains crisp on both white and dark sections
  float bgLum = dot(col, vec3(0.299, 0.587, 0.114));

  // Subtle smoked optical body contrast on light sections so arrow silhouette is unmistakably legible
  float bodyContrast = mix(0.06, 0.16, smoothstep(0.55, 0.92, bgLum));
  col = mix(col, col * vec3(0.76, 0.85, 0.82), bodyContrast);

  // ── Fresnel + Prismatic Dispersion Rim (matches reference photo bevel edge glow) ──
  float fres = pow(1.0 - abs(N.z), 3.0);
  float angle = atan(N.y, N.x) + u_vel.x * 0.04;
  vec3 prism = vec3(
    0.55 + 0.45 * cos(angle + 0.2),
    0.60 + 0.40 * cos(angle + 2.2),
    0.65 + 0.35 * cos(angle + 4.3)
  );
  // Blend prismatic spectral rim with crisp optical white glass highlight
  col += prism * fres * (0.34 + u_hover * 0.16) * (0.45 + edge * 0.55);

  // ── Multi-light Blinn-Phong Specular Highlights (exact ybouane lighting model) ──
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 L1 = normalize(vec3(0.45 + u_vel.x * 0.02, 0.72 + u_vel.y * 0.02, 1.0));
  vec3 H1 = normalize(L1 + V);
  float sp1 = pow(max(dot(N, H1), 0.0), 72.0) * 0.95;

  vec3 L2 = normalize(vec3(-0.38, -0.52, 0.95));
  vec3 H2 = normalize(L2 + V);
  float sp2 = pow(max(dot(N, H2), 0.0), 42.0) * 0.42;

  vec3 L3 = normalize(vec3(0.0, 0.92, 0.42));
  vec3 H3 = normalize(L3 + V);
  float sp3 = pow(max(dot(N, H3), 0.0), 100.0) * 0.7;

  col += vec3(0.96, 0.99, 1.0) * (sp1 + sp2 + sp3) * (0.58 + u_hover * 0.18);

  // ── Crisp sculpted inner glass edge stroke (dark optical hairline on white, luminous rim on dark) ──
  float rimStroke = smoothstep(-2.1, -1.0, sdf) * (1.0 - smoothstep(-0.7, 0.1, sdf));
  vec3 darkOutline = vec3(0.04, 0.16, 0.11);
  vec3 lightRim = vec3(0.94, 0.99, 0.97);
  col = mix(col, darkOutline, rimStroke * smoothstep(0.42, 0.85, bgLum) * 0.58);
  col += lightRim * rimStroke * (0.42 + (1.0 - bgLum) * 0.45);

  // Outer 1px optical glass contour for instant readability against pure #FFFFFF
  float outerLip = smoothstep(-1.15, -0.35, sdf);
  col = mix(col, mix(lightRim, darkOutline, smoothstep(0.5, 0.88, bgLum) * 0.55), outerLip * 0.45);

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), mask);
}
`;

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
  alpha = 1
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
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  ctx.restore();
}

/**
 * Samples the real live DOM elements (sections, photographs, WebGL canvases, and colored buttons/cards)
 * directly underneath the cursor region so the WebGL shader refracts genuine live page content.
 */
function sampleUnderCursor(
  ctx: CanvasRenderingContext2D,
  texSize: number,
  cursorX: number,
  cursorY: number
) {
  const originX = cursorX - HOTSPOT_X;
  const originY = cursorY - HOTSPOT_Y;
  const scale = texSize / CANVAS_CSS;
  const maxX = originX + CANVAS_CSS;
  const maxY = originY + CANVAS_CSS;

  ctx.save();
  ctx.fillStyle = "#eef4f0";
  ctx.fillRect(0, 0, texSize, texSize);

  // 1. Intersecting page landmarks (header, sections, footer)
  const bands = document.querySelectorAll<HTMLElement>("header, main section, footer");
  bands.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < originY || r.top > maxY || r.right < originX || r.left > maxX) return;
    const bg = getComputedStyle(el).backgroundColor;
    if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
      ctx.fillStyle = bg;
      ctx.fillRect(
        (r.left - originX) * scale,
        (r.top - originY) * scale,
        r.width * scale,
        r.height * scale
      );
    }
  });

  // 2. Intersecting real photographs & live WebGL canvases (Hero, 3D Earth, Accordion, Cards)
  const visuals = document.querySelectorAll<HTMLImageElement | HTMLCanvasElement>(
    "main img, header img, main canvas"
  );
  visuals.forEach((el) => {
    if (el.dataset.sbsLiquidCursor === "true") return;
    const r = el.getBoundingClientRect();
    if (r.width < 20 || r.height < 20) return;
    if (r.bottom < originY || r.top > maxY || r.right < originX || r.left > maxX) return;

    const alpha = parseFloat(getComputedStyle(el).opacity || "1");
    if (alpha <= 0.02) return;

    if (el instanceof HTMLImageElement) {
      drawCoverCrop(
        ctx,
        el,
        (r.left - originX) * scale,
        (r.top - originY) * scale,
        r.width * scale,
        r.height * scale,
        Math.min(1, alpha)
      );
    } else if (el instanceof HTMLCanvasElement && el.width > 0 && el.height > 0) {
      try {
        ctx.save();
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.drawImage(
          el,
          (r.left - originX) * scale,
          (r.top - originY) * scale,
          r.width * scale,
          r.height * scale
        );
        ctx.restore();
      } catch {
        // Ignore cross-origin or busy WebGL canvases
      }
    }
  });

  // 3. Intersecting interactive UI surfaces (buttons, links, cards, dark panels) for rich edge refraction
  const uiTargets = document.elementsFromPoint(cursorX, cursorY);
  for (let i = Math.min(uiTargets.length - 1, 6); i >= 0; i--) {
    const el = uiTargets[i];
    if (!(el instanceof HTMLElement)) continue;
    if (el.dataset.sbsLiquidCursor === "true" || el.closest("[data-sbs-cursor-root='true']")) {
      continue;
    }
    const tag = el.tagName;
    if (tag === "HTML" || tag === "BODY" || tag === "MAIN" || tag === "SECTION") continue;
    const r = el.getBoundingClientRect();
    if (r.width < 8 || r.height < 8 || r.width > window.innerWidth * 0.95) continue;
    const style = getComputedStyle(el);
    const bg = style.backgroundColor;
    if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
      ctx.fillStyle = bg;
      ctx.fillRect(
        (r.left - originX) * scale,
        (r.top - originY) * scale,
        r.width * scale,
        r.height * scale
      );
    }
  }

  ctx.restore();
}

/**
 * Real-time WebGL Refractive Liquid Glass Cursor matching @ybouane/liquidglass optics
 * and the sculpted beveled arrowhead silhouette.
 * - Desktop fine-pointer only; zero interference on mobile/touch.
 * - Smooth spring entrance when entering the site viewport; immediate smooth exit on leaving boundaries.
 * - Yields cleanly to native I-beam cursor over editable text inputs.
 */
export function LiquidGlassCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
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

    const TEX_SIZE = 128;
    const sampleCanvas = document.createElement("canvas");
    sampleCanvas.width = TEX_SIZE;
    sampleCanvas.height = TEX_SIZE;
    const sampleCtx = sampleCanvas.getContext("2d");
    if (!sampleCtx) return;

    setSupported(true);

    let active = false;
    let curX = -200;
    let curY = -200;
    let prevX = -200;
    let prevY = -200;
    let velX = 0;
    let velY = 0;
    let hoverVal = 0;
    let hoverTarget = 0;
    let pressVal = 0;
    let pressTarget = 0;
    let dirty = false;
    let rafId = 0;

    const syncHtmlCursorClass = (shouldHideNative: boolean) => {
      document.documentElement.classList.toggle("sbs-liquid-cursor-active", shouldHideNative);
    };

    const renderGlassFrame = () => {
      rafId = 0;
      if (!active) return;

      velX *= 0.82;
      velY *= 0.82;
      hoverVal += (hoverTarget - hoverVal) * 0.22;
      pressVal += (pressTarget - pressVal) * 0.28;

      sampleUnderCursor(sampleCtx, TEX_SIZE, curX, curY);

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
      gl.uniform2f(uVel, Math.max(-18, Math.min(18, velX)), Math.max(-18, Math.min(18, velY)));
      gl.uniform1f(uHover, hoverVal);
      gl.uniform1f(uPress, pressVal);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (
        dirty ||
        Math.abs(velX) > 0.15 ||
        Math.abs(velY) > 0.15 ||
        Math.abs(hoverTarget - hoverVal) > 0.01 ||
        Math.abs(pressTarget - pressVal) > 0.01
      ) {
        dirty = false;
        rafId = window.requestAnimationFrame(renderGlassFrame);
      }
    };

    const scheduleFrame = () => {
      dirty = true;
      if (!rafId && active) {
        rafId = window.requestAnimationFrame(renderGlassFrame);
      }
    };

    const showCursorAt = (x: number, y: number, target: EventTarget | null) => {
      if (x <= 1 || y <= 1 || x >= window.innerWidth - 1 || y >= window.innerHeight - 1) {
        hideCursor();
        return;
      }

      if (prevX > -100) {
        velX = (x - prevX) * 0.65;
        velY = (y - prevY) * 0.65;
      }
      prevX = curX = x;
      prevY = curY = y;

      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${x - HOTSPOT_X}px, ${y - HOTSPOT_Y}px, 0)`;
      }

      const el = target instanceof Element ? target : null;
      const isTextField = Boolean(
        el?.closest("input:not([type='checkbox']):not([type='radio']):not([type='submit']):not([type='button']), textarea, select, [contenteditable='true']")
      );
      const isClickable = Boolean(
        !isTextField &&
          el?.closest("a, button, [role='button'], summary, label, input[type='checkbox'], input[type='radio']")
      );

      setOverTextInput(isTextField);
      setHoverInteractive(isClickable);
      hoverTarget = isClickable ? 1 : 0;

      if (!active) {
        active = true;
        setVisible(true);
      }
      syncHtmlCursorClass(!isTextField);
      scheduleFrame();
    };

    const hideCursor = () => {
      if (!active) return;
      active = false;
      prevX = -200;
      prevY = -200;
      velX = 0;
      velY = 0;
      pressTarget = 0;
      setPressed(false);
      setVisible(false);
      syncHtmlCursorClass(false);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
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
      setPressed(true);
      scheduleFrame();
    };

    const onPointerUp = () => {
      pressTarget = 0;
      setPressed(false);
      scheduleFrame();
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
      if (active) scheduleFrame();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerenter", onPointerEnter, { passive: true });
    document.documentElement.addEventListener("mouseleave", onDocumentLeave);
    window.addEventListener("mouseout", onWindowMouseOut);
    window.addEventListener("blur", onWindowBlur);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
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
      gl.deleteTexture(bgTex);
      gl.deleteBuffer(quadBuf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  const isShown = supported && visible && !overTextInput;
  const targetScale = !isShown ? 0.22 : pressed ? 0.86 : hoverInteractive ? 1.15 : 1;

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
            ? "opacity 180ms cubic-bezier(0.22, 1, 0.36, 1), transform 240ms cubic-bezier(0.22, 1, 0.36, 1)"
            : "opacity 140ms cubic-bezier(0.4, 0, 1, 1), transform 160ms cubic-bezier(0.4, 0, 1, 1)",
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
