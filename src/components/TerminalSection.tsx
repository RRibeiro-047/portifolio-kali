import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const commands = [
  { type: 'input', text: '$ nmap -sS -A 192.168.1.1', color: 'text-primary' },
  { type: 'output', text: 'Starting Nmap 7.92 ( https://nmap.org )', color: 'text-muted-foreground' },
  { type: 'output', text: '[+] Scanning ports...', color: 'text-secondary' },
  { type: 'output', text: 'PORT     STATE SERVICE', color: 'text-foreground/80' },
  { type: 'output', text: '22/tcp   open  ssh', color: 'text-foreground/80' },
  { type: 'output', text: '80/tcp   open  http', color: 'text-foreground/80' },
  { type: 'output', text: '443/tcp  open  https', color: 'text-foreground/80' },
  { type: 'input', text: '$ wireshark -i eth0 -k', color: 'text-primary' },
  { type: 'output', text: '[*] Capturing on interface eth0...', color: 'text-secondary' },
  { type: 'output', text: '[*] 247 packets captured', color: 'text-muted-foreground' },
  { type: 'input', text: '$ recon-ng -w target_recon', color: 'text-primary' },
  { type: 'output', text: '[recon-ng][target_recon] > ', color: 'text-secondary' },
];

export const TerminalSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance
      gsap.from(terminalRef.current, {
        scrollTrigger: {
          trigger: terminalRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
        y: 80,
        opacity: 0,
        scale: 0.95,
      });

      // Typing effect triggered by scroll
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 40%',
        onEnter: () => {
          let i = 0;
          const interval = setInterval(() => {
            i++;
            setVisibleLines(i);
            if (i >= commands.length) clearInterval(interval);
          }, 300);
        },
        once: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen py-32 px-6 md:px-12">
      <div className="glow-mesh top-1/4 left-1/2 -translate-x-1/2" />
      <div className="max-w-5xl mx-auto">
        <h2 className="font-mono text-xs tracking-[0.3em] uppercase text-primary mb-4">
          {'// KALI LINUX & CYBERSECURITY'}
        </h2>
        <p className="text-muted-foreground mb-12 max-w-xl">
          Reconhecimento de rede, análise de vulnerabilidades e testes de intrusão com ferramentas profissionais.
        </p>

        <div
          ref={terminalRef}
          className="bg-card rounded-lg border border-border shadow-2xl overflow-hidden"
        >
          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 border-b border-border">
            <div className="w-3 h-3 rounded-full bg-destructive/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-primary/50" />
            <span className="ml-3 font-mono text-xs text-muted-foreground">
              kali@ricardo: ~/recon
            </span>
          </div>

          {/* Terminal content */}
          <div className="p-6 font-mono text-sm min-h-[320px]">
            {commands.slice(0, visibleLines).map((cmd, i) => (
              <p key={i} className={`${cmd.color} ${cmd.type === 'input' ? 'mt-3 first:mt-0' : 'mt-1'}`}>
                {cmd.text}
              </p>
            ))}
            <div className="mt-4 flex items-center gap-2">
              <span className="text-primary">$</span>
              <span className="w-2 h-5 bg-primary animate-caret inline-block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
