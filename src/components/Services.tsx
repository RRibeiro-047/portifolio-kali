import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code, Shield, Layout, Database, Smartphone, Search } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Desenvolvimento Web',
    description: 'Sites e aplicações web modernas com React, TypeScript e PHP. Performance, SEO e design responsivo de alto nível.',
    icon: Code,
    accent: 'primary',
  },
  {
    title: 'Landing Pages',
    description: 'Páginas de alta conversão com animações cinematográficas, copywriting estratégico e otimização para resultados.',
    icon: Layout,
    accent: 'secondary',
  },
  {
    title: 'Sistemas Full Stack',
    description: 'Plataformas completas com autenticação, dashboards, APIs REST e banco de dados — do front ao back.',
    icon: Database,
    accent: 'primary',
  },
  {
    title: 'Apps Responsivos',
    description: 'Interfaces mobile-first que funcionam perfeitamente em qualquer dispositivo, com UX fluida e intuitiva.',
    icon: Smartphone,
    accent: 'secondary',
  },
  {
    title: 'Auditoria de Segurança',
    description: 'Análise de vulnerabilidades, testes de intrusão e hardening de aplicações com ferramentas profissionais.',
    icon: Shield,
    accent: 'primary',
  },
  {
    title: 'Consultoria Técnica',
    description: 'Avaliação de stack, code review, otimização de performance e estratégia de arquitetura para seu projeto.',
    icon: Search,
    accent: 'secondary',
  },
];

export const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 85%',
          end: 'top 60%',
          scrub: 1,
        },
        x: -80,
        opacity: 0,
      });

      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            once: true,
          },
          y: 60,
          opacity: 0,
          scale: 0.95,
          duration: 0.7,
          delay: i * 0.1,
          ease: 'power3.out',
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen py-32 px-6 md:px-12">
      <div className="glow-mesh top-1/4 -right-40" />
      <div className="glow-mesh-cyber bottom-1/4 -left-40" />

      <div className="max-w-6xl mx-auto">
        <div ref={headerRef}>
          <h2 className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-2">
            {'// SERVICES'}
          </h2>
          <p className="text-3xl md:text-4xl font-bold text-foreground mb-16">
            O que posso <span className="text-gradient-neon">fazer por você</span>
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            const isPrimary = service.accent === 'primary';
            return (
              <div
                key={service.title}
                ref={(el) => { cardsRef.current[i] = el; }}
                className="group relative p-8 rounded-xl bg-card border border-border overflow-hidden card-hover cursor-default"
              >
                {/* Top glow line */}
                <div
                  className={`absolute top-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                    isPrimary
                      ? 'bg-gradient-to-r from-transparent via-primary to-transparent'
                      : 'bg-gradient-to-r from-transparent via-secondary to-transparent'
                  }`}
                />

                {/* Background glow on hover */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ${
                    isPrimary
                      ? 'bg-gradient-to-b from-primary/5 to-transparent'
                      : 'bg-gradient-to-b from-secondary/5 to-transparent'
                  }`}
                />

                {/* Large background icon */}
                <Icon
                  className={`absolute -bottom-4 -right-4 w-28 h-28 ${
                    isPrimary ? 'text-primary/[0.03]' : 'text-secondary/[0.03]'
                  } group-hover:scale-110 transition-transform duration-700`}
                  strokeWidth={0.5}
                />

                <div className="relative z-10">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mb-5 ${
                      isPrimary ? 'bg-primary/10' : 'bg-secondary/10'
                    } group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon
                      className={`w-6 h-6 ${isPrimary ? 'text-primary' : 'text-secondary'}`}
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
