export interface FastLiquidGlassInstance {
  destroy: () => void;
  markChanged: (el?: HTMLElement) => void;
}

interface InternalLiquidGlass extends FastLiquidGlassInstance {
  capture: {
    prefetchFontEmbedCSS: () => Promise<void>;
  };
  _captureGlassContent: () => Promise<void>;
  _prewarmStaticCaptures: () => Promise<void>;
  _start: () => Promise<void>;
}

/**
 * Instant-boot initializer for @ybouane/liquidglass on non-overlapping frosted panels.
 * Because panels do not drag/overlap and sample background <img> directly via ctx.drawImage,
 * bypassing html-to-image font base64 rasterization cuts startup from ~4s to <80ms with zero
 * visual compromise on the real WebGL frosted refraction shader.
 */
export async function initFastLiquidGlass(
  root: HTMLElement,
  glassElements: HTMLElement[]
): Promise<FastLiquidGlassInstance> {
  const { LiquidGlass } = await import("@ybouane/liquidglass");
  const instance = new LiquidGlass({ root, glassElements }) as unknown as InternalLiquidGlass;

  instance.capture.prefetchFontEmbedCSS = async () => {};
  instance._captureGlassContent = async () => {};
  instance._prewarmStaticCaptures = async () => {};

  await instance._start();
  return instance;
}
