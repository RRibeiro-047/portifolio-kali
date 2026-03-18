import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MessageSquare, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const links = [
  {
    label: 'WHATSAPP',
    href: 'https://wa.me/5547999906900',
    icon: MessageSquare,
  },
  {
    label: 'EMAIL',
    href: 'mailto:ricardoribeiropro4@gmail.com',
    icon: Mail,
  },
  {
    label: 'PORTFÓLIO',
    href: '#',
    icon: Globe,
  },
];

export const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const children = contentRef.current?.children;
      if (!children) return;

      gsap.from(Array.from(children), {
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
        y: 50,
        opacity: 0,
        stagger: 0.1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen py-32 px-6 md:px-12 flex items-center">
      <div className="glow-mesh bottom-0 left-1/2 -translate-x-1/2" />
      <div ref={contentRef} className="max-w-4xl mx-auto text-center w-full">
        <h2 className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-8">
          {'// CONTACT'}
        </h2>
        <p className="text-4xl md:text-6xl font-bold text-foreground mb-4">
          Vamos construir algo{' '}
          <span className="text-gradient-neon">incrível</span>?
        </p>
        <p className="text-muted-foreground mb-12 max-w-md mx-auto">
          Pronto para transformar ideias em produtos digitais de alta qualidade.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                <Button variant="outline_cyber" size="lg" className="gap-3 min-w-[200px]">
                  <Icon size={16} strokeWidth={1.5} />
                  {link.label}
                </Button>
              </a>
            );
          })}
        </div>

        <div className="mt-24 border-t border-border pt-8">
          <p className="font-mono text-xs text-muted-foreground">
            © 2026 Ricardo Ribeiro · Joinville/SC · All rights reserved
          </p>
        </div>
      </div>
    </section>
  );
};
