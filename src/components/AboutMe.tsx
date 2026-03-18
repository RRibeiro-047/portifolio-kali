import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const AboutMe = () => {
  const containerRef = useRef<HTMLElement>(null);
  const rickRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // GTA 6 style scroll effect
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=180%',
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Rick image scroll effect (GTA6-style parallax)
      scrollTl.fromTo(
        rickRef.current,
        {
          y: 140,
          opacity: 0,
          scale: 0.75,
          rotation: -12,
        },
        {
          y: -120,
          opacity: 1,
          scale: 1.25,
          rotation: 12,
          ease: 'power2.out',
        }
      );

      // Mask effect
      scrollTl.fromTo(
        maskRef.current,
        {
          x: -80,
          opacity: 0,
          rotation: 18,
        },
        {
          x: 80,
          opacity: 0.85,
          rotation: -18,
          ease: 'power2.out',
        },
        '<'
      );

      // Text reveal effect
      scrollTl.fromTo(
        textRef.current,
        {
          y: 80,
          opacity: 0,
          skewY: 8,
        },
        {
          y: -80,
          opacity: 1,
          skewY: 0,
          ease: 'power2.out',
        },
        '-=1'
      );

      // Subtle background parallax (grid & scanlines)
      scrollTl.to(containerRef.current, {
        backgroundPosition: '50% 30%',
        ease: 'none',
      }, 0);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-background via-transparent to-background">
      {/* Cyberpunk grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,255,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      
      {/* Scanline effect */}
      <div className="scanline-overlay" />

      {/* Content area */}
      <div className="relative z-10 flex h-screen items-center justify-center">
        <div className="flex items-center justify-center gap-8 md:gap-16">
          {/* Rick Image Container */}
          <div ref={rickRef} className="relative">
            <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-2xl overflow-hidden border-4 border-primary/30 shadow-2xl">
              {/* Rick Image */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 opacity-20" />
              <div className="absolute inset-0 bg-black/30" />
              
              {/* Cyberpunk glitch effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              
              {/* Rick silhouette */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-8xl md:text-9xl font-bold text-white/80">
                  🧠
                </div>
              </div>
            </div>
          </div>

          {/* Hacker Mask */}
          <div ref={maskRef} className="relative">
            <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-cyan-400 bg-gradient-to-br from-cyan-900 to-black shadow-2xl">
              {/* Digital pattern */}
              <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#00ffff,#00ffff_10px,transparent_10px,transparent_20px)] opacity-20" />
              
              {/* Circuit lines */}
              <div className="absolute inset-0">
                <div className="absolute top-4 left-4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                <div className="absolute top-4 right-4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-100" />
                <div className="absolute bottom-4 left-4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-200" />
                <div className="absolute bottom-4 right-4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-300" />
              </div>
              
              {/* Mask text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-mono text-xs md:text-sm text-cyan-400 tracking-widest opacity-60">
                  HACKER MODE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div ref={textRef} className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            RICARDO
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-mono tracking-wider">
            FULL STACK DEVELOPER • CYBERSECURITY ENTHUSIAST
          </p>
          <div className="mt-4 flex justify-center gap-4">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-100" />
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse delay-200" />
          </div>
          <div className="mt-6 flex flex-col items-center gap-1 opacity-80">
            <span className="font-mono text-[10px] tracking-widest text-primary">
              SCROLL TO EXPLORE
            </span>
            <span className="text-primary/80 text-2xl animate-bounce">⌄</span>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-10 left-10 w-20 h-20 border-2 border-cyan-400 opacity-20 animate-float" />
      <div className="absolute top-20 right-10 w-16 h-16 border-2 border-pink-400 opacity-20 animate-float delay-100" />
      <div className="absolute bottom-20 left-20 w-24 h-24 border-2 border-green-400 opacity-20 animate-float delay-200" />
    </section>
  );
};