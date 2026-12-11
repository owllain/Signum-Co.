import React, { useEffect, useRef, useState } from 'react';

export interface FuzzyTextProps {
  text?: string;
  children?: React.ReactNode;
  fontSize?: number | string;
  fontWeight?: string | number;
  fontFamily?: string;
  color?: string;
  enableHover?: boolean;
  baseIntensity?: number;
  hoverIntensity?: number;
  fuzzRange?: number;
  fps?: number;
  direction?: 'horizontal' | 'vertical' | 'both';
  transitionDuration?: number;
  clickEffect?: boolean;
  glitchMode?: boolean;
  glitchInterval?: number;
  glitchDuration?: number;
  letterSpacing?: number;
  colorSplit?: number;
  sliceSize?: number;
  trigger?: 'hover' | 'always';
  intro?: boolean;
  introDuration?: number;
  className?: string;
}

const FuzzyText: React.FC<FuzzyTextProps> = ({
  text: textProp,
  children,
  fontSize = 'clamp(5.5rem, 16vw, 11rem)',
  fontWeight = 700,
  fontFamily = '"Cabinet Grotesk", system-ui, sans-serif',
  color = '#eef1f7',
  enableHover = true,
  baseIntensity = 0.2,
  hoverIntensity = 0.5,
  fuzzRange = 30,
  fps = 60,
  direction = 'horizontal',
  transitionDuration = 0,
  clickEffect = false,
  glitchMode = false,
  glitchInterval = 2000,
  glitchDuration = 200,
  letterSpacing = 0,
  colorSplit = 0,
  sliceSize = 1,
  trigger = 'hover',
  intro = true,
  introDuration = 1400,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement & { cleanupFuzzyText?: () => void }>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let animationFrameId = 0;
    let isCancelled = false;
    let glitchTimeoutId: ReturnType<typeof setTimeout> | undefined;
    let glitchEndTimeoutId: ReturnType<typeof setTimeout> | undefined;
    let clickTimeoutId: ReturnType<typeof setTimeout> | undefined;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const init = async () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const computedFontFamily =
        fontFamily === 'inherit'
          ? window.getComputedStyle(canvas).fontFamily || 'sans-serif'
          : fontFamily;

      const fontSizeStr = typeof fontSize === 'number' ? `${fontSize}px` : fontSize;
      let numericFontSize: number;
      if (typeof fontSize === 'number') {
        numericFontSize = fontSize;
      } else {
        const temp = document.createElement('span');
        temp.style.fontSize = fontSize;
        temp.style.position = 'absolute';
        temp.style.visibility = 'hidden';
        document.body.appendChild(temp);
        const computedSize = window.getComputedStyle(temp).fontSize;
        numericFontSize = parseFloat(computedSize) || 120;
        document.body.removeChild(temp);
      }

      const text =
        textProp ??
        (typeof children === 'string' || typeof children === 'number'
          ? String(children)
          : '404');

      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      if (isCancelled) return;

      const offscreen = document.createElement('canvas');
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return;

      const fontString = `${fontWeight} ${fontSizeStr} ${computedFontFamily}`;
      offCtx.font = fontString;
      offCtx.textBaseline = 'alphabetic';

      let totalWidth = 0;
      if (letterSpacing !== 0) {
        for (const char of text) {
          totalWidth += offCtx.measureText(char).width + letterSpacing;
        }
        totalWidth -= letterSpacing;
      } else {
        totalWidth = offCtx.measureText(text).width;
      }

      const metrics = offCtx.measureText(text);
      const actualLeft = metrics.actualBoundingBoxLeft ?? 0;
      const actualRight =
        letterSpacing !== 0 ? totalWidth : (metrics.actualBoundingBoxRight ?? metrics.width);
      const actualAscent = metrics.actualBoundingBoxAscent ?? numericFontSize * 0.85;
      const actualDescent = metrics.actualBoundingBoxDescent ?? numericFontSize * 0.2;

      const textBoundingWidth = Math.ceil(
        letterSpacing !== 0 ? totalWidth : actualLeft + actualRight
      );
      const tightHeight = Math.ceil(actualAscent + actualDescent);

      const extraWidthBuffer = 12;
      const offscreenWidth = textBoundingWidth + extraWidthBuffer;

      offscreen.width = offscreenWidth;
      offscreen.height = tightHeight;

      const xOffset = extraWidthBuffer / 2;
      offCtx.font = fontString;
      offCtx.textBaseline = 'alphabetic';
      offCtx.fillStyle = color;

      if (letterSpacing !== 0) {
        let xPos = xOffset;
        for (const char of text) {
          offCtx.fillText(char, xPos, actualAscent);
          xPos += offCtx.measureText(char).width + letterSpacing;
        }
      } else {
        offCtx.fillText(text, xOffset - actualLeft, actualAscent);
      }

      const horizontalMargin = fuzzRange + 20;
      const verticalMargin = direction === 'vertical' || direction === 'both' ? fuzzRange + 10 : 12;
      canvas.width = offscreenWidth + horizontalMargin * 2;
      canvas.height = tightHeight + verticalMargin * 2;
      ctx.translate(horizontalMargin, verticalMargin);

      const interactiveLeft = horizontalMargin + xOffset;
      const interactiveTop = verticalMargin;
      const interactiveRight = interactiveLeft + textBoundingWidth;
      const interactiveBottom = interactiveTop + tightHeight;

      let isHovering = trigger === 'always';
      let isClicking = false;
      let isGlitching = false;
      let currentIntensity = intro ? 1 : baseIntensity;
      let targetIntensity = trigger === 'always' ? hoverIntensity : baseIntensity;
      let lastFrameTime = 0;
      const frameDuration = 1000 / fps;
      const introStart = performance.now();

      const startGlitchLoop = () => {
        if (!glitchMode || isCancelled) return;
        glitchTimeoutId = setTimeout(() => {
          if (isCancelled) return;
          isGlitching = true;
          glitchEndTimeoutId = setTimeout(() => {
            isGlitching = false;
            startGlitchLoop();
          }, glitchDuration);
        }, glitchInterval);
      };

      if (glitchMode && !reducedMotion) {
        startGlitchLoop();
      }

      const drawStatic = () => {
        ctx.clearRect(
          -fuzzRange - 20,
          -fuzzRange - 20,
          offscreenWidth + 2 * (fuzzRange + 20),
          tightHeight + 2 * (fuzzRange + 20)
        );
        ctx.drawImage(offscreen, 0, 0);
      };

      if (reducedMotion) {
        drawStatic();
        setReady(true);
        return;
      }

      setReady(true);

      const run = (timestamp: number) => {
        if (isCancelled) return;

        if (timestamp - lastFrameTime < frameDuration) {
          animationFrameId = window.requestAnimationFrame(run);
          return;
        }
        lastFrameTime = timestamp;

        ctx.clearRect(
          -fuzzRange - 20,
          -fuzzRange - 20,
          offscreenWidth + 2 * (fuzzRange + 20),
          tightHeight + 2 * (fuzzRange + 20)
        );

        const introElapsed = timestamp - introStart;
        const inIntro = intro && introElapsed < introDuration;

        if (inIntro) {
          const progress = introElapsed / introDuration;
          const eased = 1 - Math.pow(1 - progress, 3);
          currentIntensity = 1 - (1 - baseIntensity) * eased;
        } else {
          if (isClicking) {
            targetIntensity = 1;
          } else if (isGlitching) {
            targetIntensity = 1;
          } else if (isHovering) {
            targetIntensity = hoverIntensity;
          } else {
            targetIntensity = baseIntensity;
          }

          if (transitionDuration > 0) {
            const step = 1 / (transitionDuration / frameDuration);
            if (currentIntensity < targetIntensity) {
              currentIntensity = Math.min(currentIntensity + step, targetIntensity);
            } else if (currentIntensity > targetIntensity) {
              currentIntensity = Math.max(currentIntensity - step, targetIntensity);
            }
          } else {
            currentIntensity = targetIntensity;
          }
        }

        const stepPx = Math.max(1, Math.round(sliceSize));

        if (direction === 'horizontal') {
          for (let j = 0; j < tightHeight; j += stepPx) {
            const dx = Math.floor(currentIntensity * (Math.random() - 0.5) * fuzzRange);
            if (colorSplit > 0) {
              ctx.globalAlpha = 0.85;
              ctx.drawImage(offscreen, 0, j, offscreenWidth, stepPx, dx + colorSplit, j, offscreenWidth, stepPx);
              ctx.drawImage(offscreen, 0, j, offscreenWidth, stepPx, dx - colorSplit, j, offscreenWidth, stepPx);
              ctx.globalAlpha = 1;
            }
            ctx.drawImage(offscreen, 0, j, offscreenWidth, stepPx, dx, j, offscreenWidth, stepPx);
          }
        } else if (direction === 'vertical') {
          for (let i = 0; i < offscreenWidth; i += stepPx) {
            const dy = Math.floor(currentIntensity * (Math.random() - 0.5) * fuzzRange);
            ctx.drawImage(offscreen, i, 0, stepPx, tightHeight, i, dy, stepPx, tightHeight);
          }
        } else {
          for (let j = 0; j < tightHeight; j += stepPx) {
            const dx = Math.floor(currentIntensity * (Math.random() - 0.5) * fuzzRange);
            const dy = Math.floor(currentIntensity * (Math.random() - 0.5) * fuzzRange * 0.5);
            ctx.drawImage(offscreen, 0, j, offscreenWidth, stepPx, dx, j + dy, offscreenWidth, stepPx);
          }
        }

        animationFrameId = window.requestAnimationFrame(run);
      };

      animationFrameId = window.requestAnimationFrame(run);

      const isInsideTextArea = (x: number, y: number) =>
        x >= interactiveLeft && x <= interactiveRight && y >= interactiveTop && y <= interactiveBottom;

      const handleMouseMove = (e: MouseEvent) => {
        if (!enableHover || trigger === 'always') return;
        const rect = canvas.getBoundingClientRect();
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;
        isHovering = isInsideTextArea(x, y);
      };

      const handleMouseLeave = () => {
        if (trigger === 'always') return;
        isHovering = false;
      };

      const handleClick = () => {
        if (!clickEffect) return;
        isClicking = true;
        if (clickTimeoutId) clearTimeout(clickTimeoutId);
        clickTimeoutId = setTimeout(() => {
          isClicking = false;
        }, 150);
      };

      const handleTouchMove = (e: TouchEvent) => {
        if (!enableHover || trigger === 'always') return;
        const rect = canvas.getBoundingClientRect();
        const touch = e.touches[0];
        if (!touch) return;
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        const x = (touch.clientX - rect.left) * scaleX;
        const y = (touch.clientY - rect.top) * scaleY;
        isHovering = isInsideTextArea(x, y);
      };

      const handleTouchEnd = () => {
        if (trigger === 'always') return;
        isHovering = false;
      };

      if (enableHover) {
        canvas.addEventListener('mousemove', handleMouseMove);
        canvas.addEventListener('mouseleave', handleMouseLeave);
        canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
        canvas.addEventListener('touchend', handleTouchEnd);
      }

      if (clickEffect) {
        canvas.addEventListener('click', handleClick);
      }

      canvas.cleanupFuzzyText = () => {
        window.cancelAnimationFrame(animationFrameId);
        if (glitchTimeoutId) clearTimeout(glitchTimeoutId);
        if (glitchEndTimeoutId) clearTimeout(glitchEndTimeoutId);
        if (clickTimeoutId) clearTimeout(clickTimeoutId);
        if (enableHover) {
          canvas.removeEventListener('mousemove', handleMouseMove);
          canvas.removeEventListener('mouseleave', handleMouseLeave);
          canvas.removeEventListener('touchmove', handleTouchMove);
          canvas.removeEventListener('touchend', handleTouchEnd);
        }
        if (clickEffect) {
          canvas.removeEventListener('click', handleClick);
        }
      };
    };

    init();

    return () => {
      isCancelled = true;
      window.cancelAnimationFrame(animationFrameId);
      if (glitchTimeoutId) clearTimeout(glitchTimeoutId);
      if (glitchEndTimeoutId) clearTimeout(glitchEndTimeoutId);
      if (clickTimeoutId) clearTimeout(clickTimeoutId);
      canvas?.cleanupFuzzyText?.();
    };
  }, [
    textProp,
    children,
    fontSize,
    fontWeight,
    fontFamily,
    color,
    enableHover,
    baseIntensity,
    hoverIntensity,
    fuzzRange,
    fps,
    direction,
    transitionDuration,
    clickEffect,
    glitchMode,
    glitchInterval,
    glitchDuration,
    letterSpacing,
    colorSplit,
    sliceSize,
    trigger,
    intro,
    introDuration,
  ]);

  return (
    <div style={{ position: 'relative', display: 'inline-block', maxWidth: '100%' }}>
      {!ready && (
        <div
          className="skeleton-pulse"
          aria-hidden="true"
          style={{
            width: '220px',
            height: '112px',
            borderRadius: '10px',
            border: '1px solid rgba(242,245,250,0.10)',
          }}
        />
      )}
      <canvas
        ref={canvasRef}
        className={className}
        role="img"
        aria-label={textProp ?? (typeof children === 'string' ? children : '404')}
        style={{
          display: ready ? 'block' : 'none',
          maxWidth: '100%',
          height: 'auto',
        }}
      />
    </div>
  );
};

export default FuzzyText;
