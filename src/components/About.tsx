import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRefs = useRef<HTMLParagraphElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
        x: -100,
        opacity: 0,
      });

      textRefs.current.forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 60%',
            scrub: 1,
          },
          y: 40,
          opacity: 0,
          delay: i * 0.1,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen py-32 px-6 md:px-12">
      <div className="glow-mesh top-0 right-0" />
      <div className="max-w-4xl mx-auto">
        <h2
          ref={headingRef}
          className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-8"
        >
          {'// ABOUT'}
        </h2>
        <div className="space-y-6">
          <p
            ref={(el) => { if (el) textRefs.current[0] = el; }}
            className="text-3xl md:text-5xl font-bold leading-tight text-foreground"
          >
            Arquitetando sistemas{' '}
            <span className="text-gradient-neon">full-stack seguros</span> e{' '}
            <span className="text-gradient-cyber">experiências digitais</span> imersivas.
          </p>
          <p
            ref={(el) => { if (el) textRefs.current[1] = el; }}
            className="text-lg text-muted-foreground max-w-2xl leading-relaxed"
          >
            Desenvolvedor Full Stack com experiência em cybersecurity e Kali Linux.
            Crio soluções robustas com React, TypeScript, PHP, APIs e bancos de dados,
            sempre com foco em segurança, performance e design de alta qualidade.
          </p>
          <p
            ref={(el) => { if (el) textRefs.current[2] = el; }}
            className="text-lg text-muted-foreground max-w-2xl leading-relaxed"
          >
            Baseado em Joinville/SC, trago uma visão técnica aliada a um olhar criativo,
            entregando projetos que vão além do código — são experiências.
          </p>
        </div>
      </div>
    </section>
  );
};
