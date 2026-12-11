import { useEffect, useState } from 'react';
import { scrollToSection } from '../utils/scroll';
import {
  Globe,
  Smartphone,
  Cpu,
  Server,
  CreditCard,
  Cloud,
  ArrowRight,
  User,
} from 'lucide-react';
import { expertiseCards, type ExpertiseCard } from '../data/portfolioData';
import { OrbitalHeroSection } from '@/components/ui/orbital-hero-section';

function useNarrow(query = '(max-width: 1023px)') {
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const m = window.matchMedia(query);
    const sync = () => setNarrow(m.matches);
    sync();
    m.addEventListener('change', sync);
    return () => m.removeEventListener('change', sync);
  }, [query]);

  return narrow;
}

export default function About() {
  const narrow = useNarrow();

  const getExpertiseIcon = (iconName: ExpertiseCard['icon']) => {
    switch (iconName) {
      case 'globe':
        return <Globe size={15} />;
      case 'smartphone':
        return <Smartphone size={15} />;
      case 'cpu':
        return <Cpu size={15} />;
      case 'server':
        return <Server size={15} />;
      case 'credit-card':
        return <CreditCard size={15} />;
      case 'cloud':
        return <Cloud size={15} />;
      default:
        return <Globe size={15} />;
    }
  };

  return (
    <section
      id="about"
      aria-label="About Me"
      className="relative min-h-[100svh] w-full overflow-x-clip bg-black lg:h-[100svh]"
    >
      <OrbitalHeroSection
        focus={narrow ? [0.5, 0.78] : [0.76, 0.48]}
        scrim={narrow ? 'top' : 'left'}
        scrimStrength={narrow ? 0.92 : 0.92}
        viewRadius={narrow ? 2.4 : 3.2}
        lead={narrow ? 0 : 0.1}
        glow={narrow ? 0.8 : 1}
      >
        <div className="flex h-full min-h-[100svh] w-full items-start px-5 pt-16 pb-44 sm:px-10 sm:pb-48 lg:min-h-0 lg:items-center lg:px-14 lg:pt-12 lg:pb-0 xl:px-20">
          <div className="flex w-full max-w-[36rem] flex-col items-start text-left">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FF4D29]/30 bg-[#FF4D29]/12 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#FF4D29]" />
              <User size={13} className="text-[#FF4D29]" />
              <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#FF4D29] uppercase">
                ABOUT ME
              </span>
            </div>

            <h2 className="font-['Inter',sans-serif] text-3xl leading-[1.08] font-black tracking-tight text-[#F4F1EC] sm:text-5xl lg:text-[3.25rem]">
              Turning Ideas into
              <br />
              <span className="text-[#FF4D29]">Real-World Solutions</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#F4F1EC]/72 sm:text-base sm:leading-7">
              Full Stack Developer &amp; AI Engineer building fast, scalable
              web, mobile, and intelligent apps with React, Node.js, Python,
              Flutter, and modern LLMs.
            </p>

            <div className="mt-5 flex flex-wrap gap-2 sm:mt-7 sm:gap-2.5">
              {expertiseCards.map((card) => (
                <div
                  key={card.id}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-[11px] font-semibold text-[#F4F1EC]/90 backdrop-blur-md transition-colors hover:border-[#FF4D29]/45 hover:bg-white/[0.09] hover:text-white sm:gap-2 sm:px-3.5 sm:py-2 sm:text-[13px]"
                >
                  <span className="text-[#FF4D29]">
                    {getExpertiseIcon(card.icon)}
                  </span>
                  <span>{card.title}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('skills')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F4F1EC] px-6 py-3 text-sm font-semibold text-[#141414] transition-all hover:bg-[#FF4D29] hover:text-white"
              >
                <span>Explore My Skills</span>
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-[#F4F1EC]/85 transition-colors hover:border-[#FF4D29]/60 hover:text-white"
              >
                Let&apos;s Connect
              </button>
            </div>
          </div>
        </div>
      </OrbitalHeroSection>
    </section>
  );
}
