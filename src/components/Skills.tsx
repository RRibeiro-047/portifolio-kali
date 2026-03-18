import { useRef, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Code, Database, Shield, Globe, Terminal, Cpu,
  Layers, Server, Lock, Wifi, Monitor, Smartphone,
  GitBranch, Figma, Braces, FileCode
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: 'HTML5', icon: Globe, level: 95, category: 'frontend' },
  { name: 'CSS3 / Tailwind', icon: Layers, level: 92, category: 'frontend' },
  { name: 'JavaScript', icon: Braces, level: 90, category: 'frontend' },
  { name: 'TypeScript', icon: FileCode, level: 85, category: 'frontend' },
  { name: 'React', icon: Cpu, level: 88, category: 'frontend' },
  { name: 'Angular', icon: Code, level: 75, category: 'frontend' },
  { name: 'PHP', icon: Terminal, level: 85, category: 'backend' },
  { name: 'MySQL', icon: Database, level: 82, category: 'backend' },
  { name: 'Node.js', icon: Server, level: 78, category: 'backend' },
  { name: 'APIs REST', icon: Globe, level: 88, category: 'backend' },
  { name: 'Git / GitHub', icon: GitBranch, level: 90, category: 'tools' },
  { name: 'Figma', icon: Figma, level: 70, category: 'tools' },
  { name: 'Kali Linux', icon: Shield, level: 80, category: 'security' },
  { name: 'Nmap / Wireshark', icon: Wifi, level: 78, category: 'security' },
  { name: 'Pen Testing', icon: Lock, level: 75, category: 'security' },
  { name: 'Responsive Design', icon: Smartphone, level: 95, category: 'frontend' },
];

const categoryColors: Record<string, string> = {
  frontend: 'primary',
  backend: 'secondary',
  tools: 'primary',
  security: 'secondary',
};

const categoryLabels: Record<string, string> = {
  frontend: 'Front-End',
  backend: 'Back-End',
  tools: 'Ferramentas',
  security: 'Cybersecurity',
};

const SkillCard = ({ skill, index }: { skill: typeof skills[0]; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    gsap.to(card, {
      rotateX,
      rotateY,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 800,
    });

    if (glowRef.current) {
      gsap.to(glowRef.current, {
        x: x - 100,
        y: y - 100,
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
    if (!barRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: cardRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(barRef.current, {
            width: `${skill.level}%`,
            duration: 1.2,
            delay: index * 0.05,
            ease: 'power3.out',
          });
        },
      });
    });
    return () => ctx.revert();
  }, [skill.level, index]);

  const Icon = skill.icon;
  const color = categoryColors[skill.category];

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative p-5 rounded-xl bg-card border border-border cursor-default overflow-hidden"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Mouse-following glow */}
      <div
        ref={glowRef}
        className="absolute w-[200px] h-[200px] rounded-full pointer-events-none opacity-0"
        style={{
          background: color === 'primary'
            ? 'radial-gradient(circle, hsla(155, 100%, 50%, 0.12) 0%, transparent 70%)'
            : 'radial-gradient(circle, hsla(220, 100%, 50%, 0.12) 0%, transparent 70%)',
        }}
      />

      {/* Top glow line on hover */}
      <div
        className={`absolute top-0 left-0 right-0 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
          color === 'primary'
            ? 'bg-gradient-to-r from-transparent via-primary to-transparent'
            : 'bg-gradient-to-r from-transparent via-secondary to-transparent'
        }`}
      />

      <div className="relative z-10 flex items-start justify-between mb-3">
        <Icon
          className={`w-5 h-5 ${color === 'primary' ? 'text-primary' : 'text-secondary'} group-hover:scale-110 transition-transform duration-300`}
          strokeWidth={1.5}
        />
        <span className="font-mono text-[10px] text-muted-foreground">{skill.level}%</span>
      </div>

      <span className="relative z-10 block font-mono text-sm text-foreground mb-3">{skill.name}</span>

      {/* Progress bar */}
      <div className="relative z-10 h-[2px] w-full bg-muted rounded-full overflow-hidden">
        <div
          ref={barRef}
          className={`h-full rounded-full ${color === 'primary' ? 'bg-primary' : 'bg-secondary'}`}
          style={{ width: 0 }}
        />
      </div>
    </div>
  );
};

export const Skills = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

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

  const categories = ['frontend', 'backend', 'security', 'tools'];

  return (
    <section ref={sectionRef} className="relative min-h-screen py-32 px-6 md:px-12">
      <div className="glow-mesh-cyber -left-40 top-1/3" />
      <div className="glow-mesh top-2/3 right-0" />

      <div className="max-w-6xl mx-auto">
        <div ref={headerRef}>
          <h2 className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-2">
            {'// TECH STACK'}
          </h2>
          <p className="text-3xl md:text-4xl font-bold text-foreground mb-16">
            Tecnologias que <span className="text-gradient-neon">domino</span>
          </p>
        </div>

        {categories.map((cat) => {
          const catSkills = skills.filter((s) => s.category === cat);
          return (
            <div key={cat} className="mb-12">
              <h3 className="font-mono text-[11px] tracking-[0.25em] uppercase text-muted-foreground mb-5 flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full ${categoryColors[cat] === 'primary' ? 'bg-primary' : 'bg-secondary'}`} />
                {categoryLabels[cat]}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {catSkills.map((skill, i) => (
                  <SkillCard key={skill.name} skill={skill} index={i} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
