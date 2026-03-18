import { useRef, useEffect, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, ExternalLink, Calendar, Layout, Server, ShoppingCart, BarChart3, Shield } from 'lucide-react';

//imagens projects
import project1 from '../assets/agendamento1.png';
import project2 from '../assets/premium.png';
import project3 from '../assets/php.png';
import project4 from '../assets/e-commerce.png';
import project5 from '../assets/agendamento1.png';
import project6 from '../assets/segurana.png';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Sistema de Agendamento',
    description: 'Plataforma completa de agendamento online com painel administrativo, notificações em tempo real e integração com calendário. Interface responsiva com dashboard de métricas.',
    tags: ['React', 'PHP', 'MySQL', 'REST API'],
    icon: Calendar,
    image: project1,
    features: ['Painel Admin', 'Notificações Real-time', 'Calendário Integrado', 'Dashboard Métricas'],
    gradient: 'from-primary/30 via-primary/5 to-transparent',
    accent: 'primary',
  },
  {
    title: 'Landing Pages Premium',
    description: 'Coleção de landing pages de alto impacto visual com animações GSAP avançadas, micro-interações, otimizadas para conversão e SEO com scores 95+.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'GSAP'],
    icon: Layout,
    image: project2,
    features: ['Animações Avançadas', 'SEO Score 95+', 'Alta Conversão', 'Mobile-First'],
    gradient: 'from-secondary/30 via-secondary/5 to-transparent',
    accent: 'secondary',
  },
  {
    title: 'Sistema PHP Full Stack',
    description: 'Sistema de gestão empresarial completo com autenticação JWT, CRUD avançado, relatórios dinâmicos, dashboard interativo e controle de permissões.',
    tags: ['PHP', 'MySQL', 'APIs', 'JWT'],
    icon: Server,
    image: project3,
    features: ['Auth JWT', 'CRUD Avançado', 'Relatórios PDF', 'Controle de Acesso'],
    gradient: 'from-primary/25 via-secondary/5 to-transparent',
    accent: 'primary',
  },
  {
    title: 'E-Commerce Platform',
    description: 'Plataforma e-commerce com carrinho dinâmico, sistema de pagamento integrado, gestão de estoque e painel de vendas em tempo real.',
    tags: ['React', 'Node.js', 'MySQL', 'Stripe'],
    icon: ShoppingCart,
    image: project4,
    features: ['Carrinho Dinâmico', 'Pagamento Online', 'Gestão de Estoque', 'Analytics'],
    gradient: 'from-secondary/25 via-primary/5 to-transparent',
    accent: 'secondary',
  },
  {
    title: 'Analytics Dashboard',
    description: 'Dashboard de análise de dados com gráficos interativos, filtros avançados, exportação de relatórios e visualizações em tempo real.',
    tags: ['React', 'TypeScript', 'Recharts', 'REST API'],
    icon: BarChart3,
    image: project5,
    features: ['Gráficos Interativos', 'Filtros Avançados', 'Export PDF/CSV', 'Real-time Data'],
    gradient: 'from-primary/20 via-secondary/10 to-transparent',
    accent: 'primary',
  },
  {
    title: 'Security Audit Tool',
    description: 'Ferramenta de auditoria de segurança com scan automatizado de vulnerabilidades, relatórios detalhados e recomendações de correção.',
    tags: ['Python', 'Kali Linux', 'Nmap', 'React'],
    icon: Shield,
    image: project6,
    features: ['Scan Automatizado', 'Detecção de Vulns', 'Relatório Detalhado', 'Fix Suggestions'],
    gradient: 'from-secondary/30 via-primary/5 to-transparent',
    accent: 'secondary',
  },
];

const ProjectCard = ({ project, index, onClick }: {
  project: typeof projects[0];
  index: number;
  onClick: () => void;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    gsap.to(card, {
      rotateX: ((y - centerY) / centerY) * -6,
      rotateY: ((x - centerX) / centerX) * 6,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 1000,
    });

    if (glowRef.current) {
      gsap.to(glowRef.current, {
        x: x - 150,
        y: y - 150,
        opacity: 1,
        duration: 0.3,
      });
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.5)',
      });
    }
    if (glowRef.current) {
      gsap.to(glowRef.current, { opacity: 0, duration: 0.4 });
    }
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: cardRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.from(cardRef.current, {
            y: 80,
            opacity: 0,
            scale: 0.92,
            duration: 0.8,
            delay: index * 0.12,
            ease: 'power3.out',
          });
        },
      });
    });
    return () => ctx.revert();
  }, [index]);

  const Icon = project.icon;
  const isPrimary = project.accent === 'primary';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="group relative rounded-xl bg-card border border-border overflow-hidden cursor-pointer"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Mouse glow */}
      <div
        ref={glowRef}
        className="absolute w-[300px] h-[300px] rounded-full pointer-events-none opacity-0 z-0"
        style={{
          background: isPrimary
            ? 'radial-gradient(circle, hsla(155, 100%, 50%, 0.08) 0%, transparent 70%)'
            : 'radial-gradient(circle, hsla(220, 100%, 50%, 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Gradient header with zoom effect */}
      <div className={`relative h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent z-10" />

        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />

        {/* Icon zooms on hover */}
        <Icon
          className={`w-12 h-12 ${isPrimary ? 'text-primary/20' : 'text-secondary/20'} group-hover:scale-[2.5] group-hover:opacity-5 transition-all duration-700 ease-out`}
          strokeWidth={0.8}
        />

        {/* Reveal overlay on hover */}
        <div
          ref={overlayRef}
          className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500"
        >
          <div className="glass rounded-lg px-4 py-2 flex items-center gap-2">
            <ExternalLink size={14} strokeWidth={1.5} className="text-primary" />
            <span className="font-mono text-xs tracking-widest text-foreground">EXPLORAR</span>
          </div>
        </div>

        {/* Top border glow */}
        <div
          className={`absolute top-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
            isPrimary
              ? 'bg-gradient-to-r from-transparent via-primary to-transparent'
              : 'bg-gradient-to-r from-transparent via-secondary to-transparent'
          }`}
        />
      </div>

      {/* Content */}
      <div ref={contentRef} className="relative z-10 p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
            {project.title}
          </h3>
          <Icon size={16} strokeWidth={1.5} className={isPrimary ? 'text-primary/40' : 'text-secondary/40'} />
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{project.description}</p>

        {/* Feature pills - visible on hover */}
        <div className="flex gap-1.5 flex-wrap mb-4 max-h-0 group-hover:max-h-20 overflow-hidden transition-all duration-500 ease-out">
          {project.features.map((feat) => (
            <span
              key={feat}
              className={`text-[9px] font-mono tracking-wider uppercase px-2 py-0.5 rounded-full ${
                isPrimary ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'
              }`}
            >
              {feat}
            </span>
          ))}
        </div>

        {/* Tags */}
        <div className="flex gap-2 flex-wrap">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] tracking-wider uppercase px-2 py-1 rounded border border-border text-muted-foreground group-hover:border-primary/20 transition-colors duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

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
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selectedProject && modalRef.current) {
      gsap.fromTo(modalRef.current, {
        scale: 0.9,
        opacity: 0,
        y: 40,
      }, {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power3.out',
      });
    }
  }, [selectedProject]);

  const Icon = selectedProject?.icon;

  return (
    <section ref={sectionRef} className="relative min-h-screen py-32 px-6 md:px-12">
      <div className="glow-mesh-cyber top-0 right-0" />
      <div className="glow-mesh bottom-0 left-0" />

      <div className="max-w-6xl mx-auto">
        <div ref={headerRef}>
          <h2 className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-2">
            {'// PROJECTS'}
          </h2>
          <p className="text-3xl md:text-4xl font-bold text-foreground mb-16">
            Projetos que <span className="text-gradient-cyber">entregam resultado</span>
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={i}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div className="absolute inset-0 bg-background/85 backdrop-blur-md" />
          <div
            ref={modalRef}
            className="relative max-w-xl w-full bg-card border border-border rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header gradient */}
            <div className={`h-32 bg-gradient-to-br ${selectedProject.gradient} relative`}>
              <img
                src={selectedProject.image}
                alt={`${selectedProject.title} screenshot`}
                className="absolute inset-0 w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              {Icon && (
                <Icon
                  className={`absolute bottom-4 left-8 w-10 h-10 ${selectedProject.accent === 'primary' ? 'text-primary/30' : 'text-secondary/30'}`}
                  strokeWidth={1}
                />
              )}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-3">{selectedProject.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{selectedProject.description}</p>

              {/* Features grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {selectedProject.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-center gap-2 text-sm text-foreground/80"
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${selectedProject.accent === 'primary' ? 'bg-primary' : 'bg-secondary'}`} />
                    {feat}
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex gap-2 flex-wrap">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-lg ${
                      selectedProject.accent === 'primary'
                        ? 'border-glow bg-primary/5 text-primary'
                        : 'bg-secondary/10 text-secondary border border-secondary/20'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
