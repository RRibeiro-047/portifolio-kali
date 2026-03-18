import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroBg from '@/assets/hero-bg.jpg';

gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial entrance
      const tl = gsap.timeline({ delay: 0.3 });
      tl.from(titleRef.current, {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
      })
      .from(subtitleRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      }, '-=0.4')
      .from(lineRef.current, {
        scaleY: 0,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
      }, '-=0.3');

      // Scroll zoom effect
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: 1,
          pin: true,
        },
      });

      scrollTl
        .to(titleRef.current, {
          scale: 8,
          opacity: 0,
          duration: 2,
          ease: 'power2.inOut',
        })
        .to(bgRef.current, {
          scale: 1,
          filter: 'blur(0px)',
          opacity: 0.6,
          duration: 1.5,
        }, '<')
        .to(subtitleRef.current, {
          opacity: 0,
          y: -60,
          duration: 1,
        }, '<')
        .to(lineRef.current, {
          opacity: 0,
          duration: 0.5,
        }, '<');
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-background">
      {/* Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 scale-125 opacity-20"
        style={{ filter: 'blur(8px)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-10" />
        <img
          src={heroBg}
          alt="Cyber background"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Glow meshes */}
      <div className="glow-mesh top-1/4 -left-40" />
      <div className="glow-mesh-cyber bottom-1/4 -right-40" />

      {/* Content */}
      <div className="relative z-20 flex h-full flex-col items-center justify-center">
        <h1
          ref={titleRef}
          className="text-[12vw] md:text-[10vw] font-black tracking-tighter text-foreground leading-none"
        >
          RICARDO
        </h1>
        <div ref={subtitleRef} className="mt-4 flex flex-col items-center gap-1">
          <span className="font-mono text-xs md:text-sm tracking-[0.3em] uppercase text-primary">
            Full Stack Developer
          </span>
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
            Cybersecurity · Kali Linux · Joinville, BR
          </span>
        </div>
        <div className="absolute bottom-20 flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-primary/60">
            scroll to explore
          </span>
          <div ref={lineRef} className="h-12 w-[1px] bg-primary animate-pulse-glow origin-top" />
        </div>
      </div>
    </section>
  );
};
