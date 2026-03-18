import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ImmersiveSection = () => {
  const containerRef = useRef<HTMLElement>(null);
  const text1Ref = useRef<HTMLDivElement>(null);
  const text2Ref = useRef<HTMLDivElement>(null);
  const text3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=300%',
          scrub: 1,
          pin: true,
        },
      });

      tl.from(text1Ref.current, {
        opacity: 0,
        scale: 0.5,
        duration: 1,
        ease: 'power2.out',
      })
      .to(text1Ref.current, {
        opacity: 0,
        scale: 3,
        duration: 1,
        ease: 'power2.in',
      })
      .from(text2Ref.current, {
        opacity: 0,
        y: 100,
        duration: 1,
        ease: 'power2.out',
      })
      .to(text2Ref.current, {
        opacity: 0,
        y: -100,
        duration: 1,
        ease: 'power2.in',
      })
      .from(text3Ref.current, {
        opacity: 0,
        scale: 0.8,
        duration: 1,
        ease: 'power2.out',
      })
      .to(text3Ref.current, {
        scale: 1.5,
        duration: 1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-background"
    >
      <div className="glow-mesh top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      <div className="glow-mesh-cyber top-1/3 left-1/4" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div ref={text1Ref} className="absolute text-center">
          <span className="text-6xl md:text-[8vw] font-black text-foreground">
            CÓDIGO
          </span>
          <p className="font-mono text-xs tracking-[0.3em] text-primary mt-4">
            QUE TRANSFORMA
          </p>
        </div>

        <div ref={text2Ref} className="absolute text-center opacity-0">
          <span className="text-6xl md:text-[8vw] font-black text-gradient-neon">
            SEGURANÇA
          </span>
          <p className="font-mono text-xs tracking-[0.3em] text-secondary mt-4">
            QUE PROTEGE
          </p>
        </div>

        <div ref={text3Ref} className="absolute text-center opacity-0">
          <span className="text-6xl md:text-[8vw] font-black text-foreground">
            DESIGN
          </span>
          <p className="font-mono text-xs tracking-[0.3em] text-primary mt-4">
            QUE INSPIRA
          </p>
        </div>
      </div>
    </section>
  );
};
