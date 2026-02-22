'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';

export default function PlanetSurfCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Scroll progress for the entire 400vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Smooth out the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Map progress (0-1) to frame index (0-239)
  // Adjusted for 100vh viewport being static at the end, so we might want to map 0 to 1 fully
  const frameIndex = useTransform(smoothProgress, [0, 1], [1, 240]);

  useEffect(() => {
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      // Preload images
      const promises = [];
      for (let i = 1; i <= 240; i++) {
        const p = new Promise<void>((resolve, reject) => {
          const img = new Image();
          const paddedIndex = i.toString().padStart(3, '0');
          img.src = `/sequence/ezgif-frame-${paddedIndex}.jpg`;
          img.onload = () => {
            loadedImages[i] = img; // Store at index to preserve order
            resolve();
          };
          img.onerror = () => {
            console.error(`Failed to load frame ${i}`);
            resolve(); // Resolve anyway to continue
          };
        });
        promises.push(p);
      }

      await Promise.all(promises);
      setImages(loadedImages);
      setIsLoaded(true);
    };

    loadImages();
  }, []);

  useEffect(() => {
    // Render loop helper
    const render = (index: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx || !images[index]) return;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw image tailored to 'cover' equivalent
      const img = images[index];
      const aspect = img.width / img.height;
      const canvasAspect = canvas.width / canvas.height;

      let drawWidth, drawHeight, offsetX, offsetY;

      if (canvasAspect > aspect) {
        drawWidth = canvas.width;
        drawHeight = canvas.width / aspect;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        drawHeight = canvas.height;
        drawWidth = canvas.height * aspect;
        offsetY = 0;
        offsetX = (canvas.width - drawWidth) / 2;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Initial render
    if (isLoaded) {
      const unsubscribe = frameIndex.on('change', (latest) => {
        const index = Math.min(240, Math.max(1, Math.round(latest)));
        render(index);
      });
      
      // Force first frame render
      render(1);

      // Handle resize
      const handleResize = () => {
        if (canvasRef.current) {
          canvasRef.current.width = window.innerWidth;
          canvasRef.current.height = window.innerHeight;
          render(Math.min(240, Math.max(1, Math.round(frameIndex.get()))));
        }
      };
      
      handleResize();
      window.addEventListener('resize', handleResize);
      return () => {
        unsubscribe();
        window.removeEventListener('resize', handleResize);
      };
    }
  }, [isLoaded, images, frameIndex]);

  // Text Overlay Opacity Maps
  const opacityBeatA = useTransform(scrollYProgress, [0, 0.15, 0.2, 0.25], [1, 1, 0, 0]);
  const yBeatA = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

  const opacityBeatB = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const yBeatB = useTransform(scrollYProgress, [0.2, 0.5], [50, -50]);

  const opacityBeatC = useTransform(scrollYProgress, [0.45, 0.55, 0.65, 0.75], [0, 1, 1, 0]);
  const yBeatC = useTransform(scrollYProgress, [0.45, 0.75], [50, -50]);

  const opacityBeatD = useTransform(scrollYProgress, [0.7, 0.8, 0.9, 1], [0, 1, 1, 0]);
  const yBeatD = useTransform(scrollYProgress, [0.7, 1], [50, -50]);


  return (
    <div ref={containerRef} className="relative h-[400vh] bg-[#050505]">
      {/* Sticky Canvas */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="block h-full w-full object-cover"
        />
        
        {!isLoaded && (
             <div className="absolute inset-0 flex items-center justify-center bg-[#050505] text-white/40">
                <span className="text-sm uppercase tracking-widest animate-pulse">Loading Experience...</span>
             </div>
        )}

        {/* Overlays - Absolute positioned over the sticky tracking context */}
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center text-center">
            
            {/* Beat A: Intro */}
            <motion.div style={{ opacity: opacityBeatA, y: yBeatA }} className="absolute">
                
                <div className="mt-12 opacity-60 animate-bounce">
                    <span className="text-sm uppercase tracking-[0.2em]">Scroll to Explore</span>
                </div>
            </motion.div>

            {/* Beat B: Surf Heritage */}
            <motion.div style={{ opacity: opacityBeatB, y: yBeatB }} className="absolute top-[40%] md:left-[5%] text-left max-w-sm md:max-w-md px-6">
                <h2 className="text-4xl md:text-6xl font-bold text-white/90 mb-4 mix-blend-overlay">
                    SURF HERITAGE
                </h2>
                <p className="text-lg text-white/70 font-light leading-relaxed">
                    Authentic roots inspired by waves, boards, and purpose.
                    Respecting the ocean in every stitch.
                </p>
            </motion.div>

            {/* Beat C: Street Lifestyle */}
            <motion.div style={{ opacity: opacityBeatC, y: yBeatC }} className="absolute bottom-[30%] md:right-[5%] text-right max-w-sm md:max-w-md px-6">
                <h2 className="text-4xl md:text-6xl font-bold text-white/90 mb-4 mix-blend-overlay">
                    STREET LIFESTYLE
                </h2>
                <p className="text-lg text-white/70 font-light leading-relaxed">
                    From the break to the boulevard.
                    Apparel that adapts to your environment.
                </p>
            </motion.div>

            {/* Beat D: Quality */}
            <motion.div style={{ opacity: opacityBeatD, y: yBeatD }} className="absolute bottom-10 md:bottom-20 px-6">
                 <h2 className="text-5xl md:text-7xl font-bold text-white/90 mb-6 tracking-tight">
                    DEFINED BY FIT
                </h2>
                <p className="text-xl text-white/60 font-light">
                    Premium materials. Thoughtful craft.
                </p>
            </motion.div>

        </div>
      </div>
    </div>
  );
}
