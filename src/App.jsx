import React, { useEffect, useRef, useState } from 'react';

const EMAIL = 'felipekarimata1@gmail.com';

function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
}

function AnimatedNumber({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView(0.3);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="bg-[#080808] min-h-screen text-white overflow-x-hidden">
      <div className="noise" />

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#080808]/90 backdrop-blur-md border-b border-white/5' : ''}`}>
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          <span className="font-black text-lg tracking-tight">FK</span>
          <a
            href={`mailto:${EMAIL}`}
            className="btn-outline-orange px-5 py-2 rounded-full text-sm font-semibold"
          >
            Contato
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero-gradient min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20">
        {/* Rotating rings + photo */}
        <div className="relative w-48 h-48 mb-10 animate-float">
          {/* Outer ring */}
          <div className="animate-spin-slow absolute inset-0 rounded-full border-2 border-dashed border-orange-500/30" />
          {/* Middle ring */}
          <div className="animate-spin-reverse absolute inset-3 rounded-full border border-orange-500/20" />
          {/* Glow */}
          <div className="animate-pulse-orange absolute inset-6 rounded-full bg-orange-500/10" />
          {/* Photo */}
          <div className="animate-glow absolute inset-6 rounded-full overflow-hidden border-2 border-orange-500/60">
            <img
              src="/felipe.jpg"
              alt="Felipe Karimata"
              className="w-full h-full object-cover object-top"
            />
          </div>
          {/* Orbiting dot */}
          <div className="animate-spin-slow absolute inset-0">
            <div className="absolute top-1 left-1/2 w-2 h-2 rounded-full bg-orange-500 -translate-x-1/2 shadow-lg shadow-orange-500/50" />
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/5 text-orange-400 text-xs font-bold tracking-widest uppercase mb-6 fade-in">
          Especialista em Tecnologia & IA
        </div>

        <h1 className="fade-in-up" style={{ animationDelay: '0.1s', opacity: 0 }}>
          <span className="block text-7xl md:text-9xl font-black leading-none tracking-tight text-white" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
            Felipe
          </span>
          <span className="block text-7xl md:text-9xl font-black leading-none tracking-tight text-orange-500" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
            Karimata
          </span>
        </h1>

        <p className="mt-6 text-zinc-400 text-lg fade-in" style={{ animationDelay: '0.3s', opacity: 0 }}>
          14 anos em Tecnologia &nbsp;•&nbsp; 6 anos em Inteligência Artificial
        </p>

        <a
          href={`mailto:${EMAIL}`}
          className="btn-orange mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-white text-base fade-in"
          style={{ animationDelay: '0.5s', opacity: 0 }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>
          Vamos conversar
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>

        <div className="mt-20 flex flex-col items-center gap-2 text-zinc-600 text-xs tracking-widest uppercase fade-in" style={{ animationDelay: '0.8s', opacity: 0 }}>
          <span>Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-zinc-600 to-transparent" />
        </div>
      </section>

      {/* SOBRE */}
      <Section>
        <div className="max-w-3xl">
          <Label>Sobre mim</Label>
          <h2 className="text-5xl md:text-6xl font-black leading-tight mt-3" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
            Tecnologia que <span className="text-orange-500">transforma</span> realidades
          </h2>
          <p className="mt-8 text-zinc-400 text-lg leading-relaxed">
            Especialista em Inteligência Artificial e automações com MBA em Negócios Digitais. Apaixonado por transformar tecnologia em resultados reais para empresas e pessoas. Ao longo de 14 anos, construí soluções que unem inovação, estratégia e impacto mensurável — porque tecnologia sem propósito é só ferramenta.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {['MBA em Negócios Digitais', '2 Graduações', 'Microsoft Technology', 'IA Generativa'].map(tag => (
              <span key={tag} className="px-4 py-1.5 rounded-full border border-zinc-700 text-zinc-400 text-sm">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Section>

      {/* ÁREAS */}
      <Section>
        <div className="w-full">
          <div className="text-center mb-16">
            <Label>O que faço</Label>
            <h2 className="text-5xl md:text-6xl font-black mt-3" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
              Áreas de atuação
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: '🧠',
                tag: 'IA & ML',
                title: 'Inteligência Artificial',
                desc: 'Implementação de soluções de IA generativa, machine learning e modelos preditivos que criam vantagem competitiva real para o seu negócio.'
              },
              {
                icon: '⚡',
                tag: 'Automação',
                title: 'Automações & Chatbots',
                desc: 'Fluxos inteligentes, chatbots conversacionais e automações que eliminam trabalho repetitivo e escalam operações sem escalar custos.',
                highlight: true
              },
              {
                icon: '📈',
                tag: 'Estratégia',
                title: 'Estratégia Digital',
                desc: 'Roadmap tecnológico alinhado ao negócio. Traduzindo complexidade técnica em decisões estratégicas que geram crescimento.'
              }
            ].map((item) => (
              <div
                key={item.title}
                className={`card-hover p-8 rounded-2xl border ${item.highlight ? 'border-orange-500/40 bg-orange-500/5' : 'border-zinc-800 bg-zinc-900/50'}`}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${item.highlight ? 'bg-orange-500/20' : 'bg-zinc-800'}`}>
                    {item.icon}
                  </div>
                  <span className="text-xs font-bold tracking-widest uppercase text-zinc-500">{item.tag}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* PROJETOS / SEGMENTOS */}
      <Section>
        <div className="w-full">
          <div className="text-center mb-16">
            <Label>Experiência</Label>
            <h2 className="text-5xl md:text-6xl font-black mt-3" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
              +50 projetos com IA
            </h2>
            <p className="mt-4 text-zinc-400 text-lg max-w-xl mx-auto">
              Soluções entregues em diversos segmentos da economia brasileira.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: '🛍️', label: 'Varejo' },
              { icon: '💼', label: 'Vendas' },
              { icon: '🏦', label: 'Bancos' },
              { icon: '💻', label: 'Tecnologia' },
              { icon: '✈️', label: 'Aviação' },
              { icon: '📊', label: 'Financeiro' },
              { icon: '👥', label: 'RH' },
              { icon: '🏠', label: 'Imobiliária' },
            ].map(item => (
              <div key={item.label} className="card-hover flex items-center gap-3 p-5 rounded-xl border border-zinc-800 bg-zinc-900/50">
                <span className="text-2xl">{item.icon}</span>
                <span className="font-semibold text-zinc-300">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* STATS */}
      <Section>
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: 14, suffix: '+', label: 'Anos em Tech' },
            { value: 6, suffix: '+', label: 'Anos em IA' },
            { value: 50, suffix: '+', label: 'Projetos com IA' },
            { value: 2, suffix: '', label: 'Graduações + MBA' },
          ].map(item => (
            <div key={item.label} className="flex flex-col items-center gap-2">
              <div className="text-6xl md:text-7xl font-black text-orange-500" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
                <AnimatedNumber target={item.value} suffix={item.suffix} />
              </div>
              <div className="text-xs font-bold tracking-widest uppercase text-zinc-500">{item.label}</div>
              <div className="w-8 h-0.5 bg-orange-500/40 mx-auto mt-1" />
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="text-center max-w-2xl mx-auto">
          <Label>Contato</Label>
          <h2 className="text-6xl md:text-8xl font-black leading-tight mt-3" style={{ fontFamily: 'Barlow Condensed, sans-serif' }}>
            Bora trocar <span className="text-orange-500">uma ideia?</span>
          </h2>
          <p className="mt-6 text-zinc-400 text-lg">
            Se você quer explorar como IA e tecnologia podem transformar seu negócio, é só me chamar. Respondo rápido.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="btn-outline-orange mt-10 inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-base"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>
            {EMAIL}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M7 7h10v10"/></svg>
          </a>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="text-center py-10 text-zinc-700 text-xs tracking-widest uppercase border-t border-zinc-900">
        © 2026 Felipe Karimata
      </footer>
    </div>
  );
}

function Section({ children }) {
  const [ref, inView] = useInView(0.1);
  return (
    <section
      ref={ref}
      className={`max-w-6xl mx-auto px-6 py-24 flex justify-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      {children}
    </section>
  );
}

function Label({ children }) {
  return (
    <div className="inline-flex items-center gap-2 text-orange-500 text-xs font-bold tracking-widest uppercase">
      <div className="w-6 h-px bg-orange-500" />
      {children}
    </div>
  );
}
