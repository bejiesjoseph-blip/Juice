"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Product } from "@/data/products";
import ProductTextOverlays from "./ProductTextOverlays";
import { ChevronDown } from "lucide-react";

interface ProductBottleScrollProps {
  product: Product;
}

const TOTAL_FRAMES = 120;

export default function ProductBottleScroll({ product }: ProductBottleScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const targetProgressRef = useRef<number>(0);
  const currentProgressRef = useRef<number>(0);
  const lastRenderedFrameRef = useRef<number>(-1);
  const rafIdRef = useRef<number | null>(null);
  const hasScrolledRef = useRef<boolean>(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [hasScrolled, setHasScrolled] = useState<boolean>(false);

  // Smooth spring-damped scroll progress for text overlays
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const getNearestLoadedImage = useCallback((index: number): HTMLImageElement | null => {
    const direct = imagesRef.current[index];
    if (direct && direct.complete && direct.naturalWidth > 0) {
      return direct;
    }
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const prev = imagesRef.current[index - offset];
      if (prev && prev.complete && prev.naturalWidth > 0) return prev;
      const next = imagesRef.current[index + offset];
      if (next && next.complete && next.naturalWidth > 0) return next;
    }
    return null;
  }, []);

  const drawBlendedFrames = useCallback(
    (exactFrame: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      if (canvasWidth === 0 || canvasHeight === 0) return;

      const idxA = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(exactFrame)));
      const idxB = Math.min(TOTAL_FRAMES - 1, idxA + 1);
      const frac = exactFrame - idxA;

      const imgA = getNearestLoadedImage(idxA);
      if (!imgA) return;

      const imgB = frac > 0.02 && idxB !== idxA ? imagesRef.current[idxB] : null;
      const canBlend = Boolean(imgB && imgB.complete && imgB.naturalWidth > 0);

      // Reset transform matrix to identity
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, canvasWidth, canvasHeight);

      // Calculate aspect-ratio contain dimensions
      const imgRatio = imgA.naturalWidth / imgA.naturalHeight;
      const canvasRatio = canvasWidth / canvasHeight;

      let drawWidth: number;
      let drawHeight: number;
      let offsetX: number;
      let offsetY: number;

      if (canvasRatio > imgRatio) {
        drawHeight = canvasHeight;
        drawWidth = drawHeight * imgRatio;
        offsetX = (canvasWidth - drawWidth) / 2;
        offsetY = 0;
      } else {
        drawWidth = canvasWidth;
        drawHeight = drawWidth / imgRatio;
        offsetX = 0;
        offsetY = (canvasHeight - drawHeight) / 2;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(imgA, offsetX, offsetY, drawWidth, drawHeight);

      if (canBlend && imgB) {
        ctx.globalAlpha = frac;
        ctx.drawImage(imgB, offsetX, offsetY, drawWidth, drawHeight);
        ctx.globalAlpha = 1;
      }

      // Softly feather the edges of the drawn frame into the page gradient
      ctx.save();
      ctx.globalCompositeOperation = "destination-in";
      const centerX = offsetX + drawWidth / 2;
      const centerY = offsetY + drawHeight / 2;
      const radiusX = drawWidth / 2;
      const radiusY = drawHeight / 2;

      ctx.translate(centerX, centerY);
      ctx.scale(1, radiusY / radiusX);

      const grad = ctx.createRadialGradient(0, 0, radiusX * 0.72, 0, 0, radiusX);
      grad.addColorStop(0, "rgba(0, 0, 0, 1)");
      grad.addColorStop(0.86, "rgba(0, 0, 0, 0.92)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, radiusX, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },
    [getNearestLoadedImage]
  );

  // Resize canvas responsively with high-DPI crispness
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    lastRenderedFrameRef.current = -1;
    drawBlendedFrames(currentProgressRef.current * (TOTAL_FRAMES - 1));
  }, [drawBlendedFrames]);

  // Preload all 120 images for the current product
  useEffect(() => {
    let isCancelled = false;
    let loadedCount = 0;
    setIsLoaded(false);
    setLoadProgress(0);
    targetProgressRef.current = 0;
    currentProgressRef.current = 0;
    lastRenderedFrameRef.current = -1;

    const loadedImages: HTMLImageElement[] = new Array(TOTAL_FRAMES);

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameNum = i;
      img.src = `${product.folderPath}/${frameNum}.webp`;

      img.onload = () => {
        if (isCancelled) return;
        loadedCount++;
        setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100));

        const currentExact = currentProgressRef.current * (TOTAL_FRAMES - 1);
        if (frameNum === 1 || Math.abs(frameNum - 1 - currentExact) < 1.5) {
          imagesRef.current = loadedImages;
          drawBlendedFrames(currentExact);
        }

        if (loadedCount >= Math.min(10, TOTAL_FRAMES)) {
          setIsLoaded(true);
        }
      };

      img.onerror = () => {
        if (isCancelled) return;
        loadedCount++;
      };

      loadedImages[i - 1] = img;
    }

    imagesRef.current = loadedImages;

    return () => {
      isCancelled = true;
    };
  }, [product.folderPath, drawBlendedFrames]);

  // Continuous 60fps lerp animation loop + scroll listener
  useEffect(() => {
    let isActive = true;

    const updateTargetFromScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScroll = containerRef.current.offsetHeight - window.innerHeight;
      if (totalScroll <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.min(1, Math.max(0, currentScroll / totalScroll));
      targetProgressRef.current = progress;

      const scrolledNow = progress > 0.02;
      if (scrolledNow !== hasScrolledRef.current) {
        hasScrolledRef.current = scrolledNow;
        setHasScrolled(scrolledNow);
      }
    };

    const tick = () => {
      if (!isActive) return;

      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.0004) {
        currentProgressRef.current = current + diff * 0.14;
      } else {
        currentProgressRef.current = target;
      }

      const exactFrame = currentProgressRef.current * (TOTAL_FRAMES - 1);
      if (Math.abs(exactFrame - lastRenderedFrameRef.current) > 0.01) {
        lastRenderedFrameRef.current = exactFrame;
        drawBlendedFrames(exactFrame);
      }

      rafIdRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", updateTargetFromScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    handleResize();
    updateTargetFromScroll();
    rafIdRef.current = requestAnimationFrame(tick);

    return () => {
      isActive = false;
      window.removeEventListener("scroll", updateTargetFromScroll);
      window.removeEventListener("resize", handleResize);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [drawBlendedFrames, handleResize]);

  return (
    <div
      ref={containerRef}
      id="experience"
      className="relative w-full h-[500vh] bg-transparent"
    >
      {/* Sticky Viewport Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Soft radial background glow matching product */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700 opacity-90"
          style={{
            background: product.gradient,
          }}
        />

        {/* The Scrollytelling HTML5 Canvas */}
        <canvas
          ref={canvasRef}
          className="relative z-0 w-full h-full block pointer-events-none transition-opacity duration-300"
        />

        {/* Text Overlays synced with spring-damped Framer Motion scroll progress */}
        <ProductTextOverlays
          product={product}
          scrollYProgress={smoothScrollProgress}
        />

        {/* Initial Loading Indicator (if images are streaming) */}
        {!isLoaded && (
          <div className="absolute top-24 right-8 z-30 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-xs font-semibold text-white/80">
            <div className="w-2.5 h-2.5 rounded-full border-2 border-white/20 border-t-amber-400 animate-spin" />
            <span>Buffering 3D frames {loadProgress}%</span>
          </div>
        )}

        {/* Floating Scroll Indicator Prompt */}
        <motion.div
          animate={{
            opacity: hasScrolled ? 0 : 1,
            y: hasScrolled ? 20 : [0, 8, 0],
          }}
          transition={{
            y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
            opacity: { duration: 0.3 },
          }}
          className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none text-white/75"
        >
          <span className="text-[11px] font-bold uppercase tracking-widest text-white/90 mb-1 drop-shadow-md">
            Scroll to Unveil
          </span>
          <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-1.5 shadow-lg bg-black/20 backdrop-blur-sm">
            <div className="w-1.5 h-2 rounded-full bg-white animate-bounce" />
          </div>
          <ChevronDown className="w-4 h-4 text-white/60 -mt-1" />
        </motion.div>
      </div>
    </div>
  );
}
