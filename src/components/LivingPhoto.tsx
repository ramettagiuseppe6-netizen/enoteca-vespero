import React, { useEffect, useRef } from 'react';

interface LivingPhotoProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  fetchPriority?: 'high' | 'low' | 'auto';
  loading?: 'eager' | 'lazy';
  variant: 'hero' | 'evening';
  sectionRef: React.RefObject<HTMLElement | null>;
}

const smoothstep = (t: number) => {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
};

export const LivingPhoto: React.FC<LivingPhotoProps> = ({
  src,
  alt,
  width,
  height,
  className,
  fetchPriority,
  loading,
  variant,
  sectionRef,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const containerEl = containerRef.current;
    const parallaxEl = parallaxRef.current;
    const canvasEl = canvasRef.current;
    if (!sectionEl || !containerEl || !parallaxEl || !canvasEl) return;

    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reducedMotionQuery.matches;

    const restX = variant === 'hero' ? 0.66 : 0.36;
    const restY = variant === 'hero' ? 0.52 : 0.54;
    const restGlow = 0.24;

    const state = {
      x: restX,
      y: restY,
      glow: restGlow,
      hour: variant === 'hero' ? 0 : 0.25,
      targetX: restX,
      targetY: restY,
      targetGlow: restGlow,
      targetHour: variant === 'hero' ? 0 : 0.25,
    };

    let cssWidth = 0;
    let cssHeight = 0;
    let isVisible = true;
    let rafId: number | null = null;

    const computeScrollHour = () => {
      if (prefersReduced) return variant === 'hero' ? 0 : 0.25;
      const rect = sectionEl.getBoundingClientRect();
      if (variant === 'hero') {
        const raw = -rect.top / Math.max(1, rect.height * 0.9);
        return smoothstep(raw) * 0.78;
      }
      const vh = window.innerHeight || 900;
      const raw = (vh * 0.9 - rect.top) / Math.max(1, vh * 0.9 + rect.height * 0.6);
      return 0.25 + smoothstep(raw) * 0.75;
    };

    const drawFrame = () => {
      if (cssWidth <= 0 || cssHeight <= 0) return;

      ctx.clearRect(0, 0, cssWidth, cssHeight);

      // Scroll-driven atmospheric time-of-day grading (golden hour -> dusk)
      const h = state.hour;
      if (variant === 'hero' && h > 0.01) {
        ctx.save();
        ctx.globalCompositeOperation = 'multiply';
        const goldenAmt = smoothstep(h / 0.6) * 0.18;
        const duskAmt = smoothstep((h - 0.28) / 0.72) * 0.24;
        if (goldenAmt > 0.005) {
          ctx.fillStyle = `rgba(242, 206, 152, ${goldenAmt.toFixed(3)})`;
          ctx.fillRect(0, 0, cssWidth, cssHeight);
        }
        if (duskAmt > 0.005) {
          ctx.fillStyle = `rgba(116, 72, 102, ${duskAmt.toFixed(3)})`;
          ctx.fillRect(0, 0, cssWidth, cssHeight);
        }
        ctx.restore();
      } else if (variant === 'evening') {
        ctx.save();
        ctx.globalCompositeOperation = 'multiply';
        const duskDepth = Math.max(0, 1 - h) * 0.16;
        if (duskDepth > 0.005) {
          ctx.fillStyle = `rgba(76, 35, 64, ${duskDepth.toFixed(3)})`;
          ctx.fillRect(0, 0, cssWidth, cssHeight);
        }
        ctx.restore();
      }

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      const px = state.x * cssWidth;
      const py = state.y * cssHeight;
      const intensity = state.glow * (variant === 'evening' ? 0.9 + h * 0.18 : 1);

      const mainRadius = Math.max(cssWidth, cssHeight) * (variant === 'hero' ? 0.42 : 0.46);
      const primaryGrad = ctx.createRadialGradient(px, py, 0, px, py, mainRadius);

      if (variant === 'hero') {
        primaryGrad.addColorStop(0, `rgba(255, 244, 224, ${(0.34 * intensity).toFixed(3)})`);
        primaryGrad.addColorStop(0.28, `rgba(235, 174, 102, ${(0.22 * intensity).toFixed(3)})`);
        primaryGrad.addColorStop(0.62, `rgba(217, 138, 61, ${(0.09 * intensity).toFixed(3)})`);
        primaryGrad.addColorStop(1, 'rgba(217, 138, 61, 0)');
      } else {
        primaryGrad.addColorStop(0, `rgba(255, 228, 182, ${(0.38 * intensity).toFixed(3)})`);
        primaryGrad.addColorStop(0.26, `rgba(217, 138, 61, ${(0.24 * intensity).toFixed(3)})`);
        primaryGrad.addColorStop(0.6, `rgba(128, 42, 68, ${(0.12 * intensity).toFixed(3)})`);
        primaryGrad.addColorStop(1, 'rgba(20, 10, 16, 0)');
      }

      ctx.fillStyle = primaryGrad;
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      // Subtle refractive caustic streak offset opposite the cursor
      const dx = state.x - restX;
      const dy = state.y - restY;
      const causticX = (state.x - dx * 0.42) * cssWidth;
      const causticY = Math.min(cssHeight * 0.88, (state.y + 0.14 - dy * 0.25) * cssHeight);
      const causticRadius = mainRadius * 0.44;
      const causticGrad = ctx.createRadialGradient(
        causticX,
        causticY,
        0,
        causticX,
        causticY,
        causticRadius
      );

      if (variant === 'hero') {
        causticGrad.addColorStop(0, `rgba(217, 138, 61, ${(0.24 * intensity).toFixed(3)})`);
        causticGrad.addColorStop(0.45, `rgba(176, 62, 54, ${(0.12 * intensity).toFixed(3)})`);
        causticGrad.addColorStop(1, 'rgba(176, 62, 54, 0)');
      } else {
        causticGrad.addColorStop(0, `rgba(196, 68, 72, ${(0.22 * intensity).toFixed(3)})`);
        causticGrad.addColorStop(0.5, `rgba(217, 138, 61, ${(0.10 * intensity).toFixed(3)})`);
        causticGrad.addColorStop(1, 'rgba(20, 10, 16, 0)');
      }

      ctx.fillStyle = causticGrad;
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      // Crisp optical specular pinpoint
      const specRadius = Math.max(48, mainRadius * 0.18);
      const specGrad = ctx.createRadialGradient(px, py, 0, px, py, specRadius);
      specGrad.addColorStop(0, `rgba(255, 252, 244, ${(0.32 * intensity).toFixed(3)})`);
      specGrad.addColorStop(1, 'rgba(255, 252, 244, 0)');
      ctx.fillStyle = specGrad;
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      ctx.restore();

      if (!prefersReduced) {
        const shiftX = (0.5 - state.x) * 14 * (state.glow > 0.3 ? 1 : 0.35);
        const shiftY = (0.5 - state.y) * 10 * (state.glow > 0.3 ? 1 : 0.35);
        parallaxEl.style.transform = `translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) scale(1.03)`;
        if (variant === 'hero') {
          const brightness = 1 - h * 0.14;
          const sepia = h * 0.14;
          parallaxEl.style.filter = `brightness(${brightness.toFixed(3)}) sepia(${sepia.toFixed(3)})`;
        } else {
          const brightness = 0.94 + h * 0.08;
          parallaxEl.style.filter = `brightness(${brightness.toFixed(3)})`;
        }
      } else {
        parallaxEl.style.transform = 'none';
        parallaxEl.style.filter = 'none';
      }
    };

    const tick = () => {
      rafId = null;
      if (!isVisible) return;

      const ease = prefersReduced ? 1 : 0.14;
      state.x += (state.targetX - state.x) * ease;
      state.y += (state.targetY - state.y) * ease;
      state.glow += (state.targetGlow - state.glow) * ease;
      state.hour += (state.targetHour - state.hour) * ease;

      drawFrame();

      const remaining =
        Math.abs(state.targetX - state.x) +
        Math.abs(state.targetY - state.y) +
        Math.abs(state.targetGlow - state.glow) +
        Math.abs(state.targetHour - state.hour);

      if (!prefersReduced && remaining > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        state.x = state.targetX;
        state.y = state.targetY;
        state.glow = state.targetGlow;
        state.hour = state.targetHour;
        drawFrame();
      }
    };

    const scheduleFrame = () => {
      if (rafId !== null || !isVisible) return;
      if (prefersReduced) {
        state.x = state.targetX;
        state.y = state.targetY;
        state.glow = state.targetGlow;
        state.hour = state.targetHour;
        drawFrame();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const resizeCanvas = () => {
      const rect = containerEl.getBoundingClientRect();
      cssWidth = rect.width;
      cssHeight = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasEl.width = Math.max(1, Math.round(cssWidth * dpr));
      canvasEl.height = Math.max(1, Math.round(cssHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.targetHour = computeScrollHour();
      state.hour = state.targetHour;
      drawFrame();
    };

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(containerEl);
    resizeCanvas();

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) scheduleFrame();
      },
      { rootMargin: '120px 0px' }
    );
    intersectionObserver.observe(sectionEl);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || prefersReduced) return;
      const rect = containerEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = Math.max(0.05, Math.min(0.95, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0.05, Math.min(0.95, (e.clientY - rect.top) / rect.height));
      state.targetX = nx;
      state.targetY = ny;
      state.targetGlow = 0.96;
      scheduleFrame();
    };

    const onPointerLeave = () => {
      state.targetX = restX;
      state.targetY = restY;
      state.targetGlow = restGlow;
      scheduleFrame();
    };

    const onScroll = () => {
      if (!isVisible || prefersReduced) return;
      state.targetHour = computeScrollHour();
      scheduleFrame();
    };

    const onMotionPrefChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (prefersReduced) {
        state.targetX = restX;
        state.targetY = restY;
        state.targetGlow = restGlow;
        state.targetHour = variant === 'hero' ? 0 : 0.25;
        state.x = restX;
        state.y = restY;
        state.glow = restGlow;
        state.hour = state.targetHour;
      }
      drawFrame();
    };

    sectionEl.addEventListener('pointermove', onPointerMove);
    sectionEl.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    reducedMotionQuery.addEventListener('change', onMotionPrefChange);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      sectionEl.removeEventListener('pointermove', onPointerMove);
      sectionEl.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      reducedMotionQuery.removeEventListener('change', onMotionPrefChange);
    };
  }, [variant, sectionRef]);

  return (
    <div ref={containerRef} className="living-media">
      <div ref={parallaxRef} className="living-media-inner">
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          fetchPriority={fetchPriority}
          loading={loading}
          decoding="async"
          className={className}
        />
      </div>
      <canvas ref={canvasRef} className="living-canvas" aria-hidden="true" />
    </div>
  );
};
