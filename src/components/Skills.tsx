import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Wrench } from 'lucide-react';
import { skillCategories, skillsData } from '../data/portfolioData';
import {
  FloatingIconsHero,
  type FloatingIconItem,
} from '@/components/ui/floating-icons-hero-section';

// 24 balanced perimeter positions for the desktop "All" view
const ALL_POSITIONS: string[] = [
  'top-[9%] left-[10%]',
  'top-[8%] left-[23%]',
  'top-[7%] left-[36%]',
  'top-[7%] left-[50%]',
  'top-[7%] left-[64%]',
  'top-[8%] left-[77%]',
  'top-[9%] left-[90%]',
  'top-[22%] left-[7%]',
  'top-[23%] left-[19%]',
  'top-[23%] left-[81%]',
  'top-[22%] left-[93%]',
  'top-[40%] left-[6%]',
  'top-[40%] left-[94%]',
  'top-[58%] left-[7%]',
  'top-[58%] left-[93%]',
  'top-[74%] left-[18%]',
  'top-[74%] left-[82%]',
  'top-[80%] left-[8%]',
  'top-[89%] left-[22%]',
  'top-[90%] left-[36%]',
  'top-[90%] left-[50%]',
  'top-[90%] left-[64%]',
  'top-[89%] left-[78%]',
  'top-[80%] left-[92%]',
  'top-[48%] left-[16%]',
  'top-[48%] left-[84%]',
  'top-[66%] left-[18%]',
  'top-[66%] left-[82%]',
];

const CATEGORY_POSITIONS: Record<number, string[]> = {
  1: ['top-[80%] left-[50%]'],
  2: ['top-[50%] left-[14%]', 'top-[50%] left-[86%]'],
  3: ['top-[24%] left-[20%]', 'top-[24%] left-[80%]', 'top-[82%] left-[50%]'],
  5: [
    'top-[22%] left-[18%]',
    'top-[16%] left-[50%]',
    'top-[22%] left-[82%]',
    'top-[80%] left-[28%]',
    'top-[80%] left-[72%]',
  ],
  6: [
    'top-[20%] left-[16%]',
    'top-[16%] left-[50%]',
    'top-[20%] left-[84%]',
    'top-[80%] left-[16%]',
    'top-[84%] left-[50%]',
    'top-[80%] left-[84%]',
  ],
  8: [
    'top-[16%] left-[18%]',
    'top-[14%] left-[50%]',
    'top-[16%] left-[82%]',
    'top-[50%] left-[10%]',
    'top-[50%] left-[90%]',
    'top-[84%] left-[18%]',
    'top-[86%] left-[50%]',
    'top-[84%] left-[82%]',
  ],
};

function getPositionsForCount(count: number, isAll: boolean): string[] {
  if (isAll) return ALL_POSITIONS;
  return CATEGORY_POSITIONS[count] ?? ALL_POSITIONS.slice(0, count);
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = useMemo(
    () =>
      activeCategory === 'All'
        ? skillsData
        : skillsData.filter((s) => s.category === activeCategory),
    [activeCategory],
  );

  const floatingIcons: FloatingIconItem[] = useMemo(() => {
    const positions = getPositionsForCount(
      filteredSkills.length,
      activeCategory === 'All',
    );
    return filteredSkills.map((skill, idx) => ({
      id: `${activeCategory}-${skill.name}`,
      label: skill.name,
      image: skill.image,
      color: skill.color,
      className: positions[idx % positions.length],
    }));
  }, [filteredSkills, activeCategory]);

  const headerContent = (
    <>
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FF4D29]/25 bg-[#FF4D29]/10 px-4 py-1.5 backdrop-blur-sm sm:mb-4">
        <span className="h-2 w-2 rounded-full bg-[#FF4D29]" />
        <Wrench size={13} className="text-[#FF4D29]" />
        <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#FF4D29] uppercase">
          MY SKILLS
        </span>
      </div>

      <h2 className="font-['Inter',sans-serif] text-3xl leading-[1.08] font-black tracking-tight text-[#141414] sm:text-5xl">
        Technologies I <span className="text-[#FF4D29]">Work With</span>
      </h2>

      <p className="mt-3 max-w-md text-sm text-[#5C574F] sm:text-base">
        {activeCategory === 'All'
          ? `Explore all ${filteredSkills.length} technologies across my full-stack & AI toolkit.`
          : `Showing ${filteredSkills.length} ${activeCategory} ${filteredSkills.length === 1 ? 'technology' : 'technologies'}.`}
      </p>

      {/* Interactive Category Pills */}
      <div className="mt-6 flex w-full max-w-2xl flex-wrap items-center justify-center gap-2 rounded-3xl border border-[#141414]/8 bg-white/75 p-2 shadow-[0_12px_32px_-16px_rgba(20,20,20,0.18)] backdrop-blur-md sm:mt-7 lg:flex-nowrap lg:gap-2">
        {skillCategories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={isActive}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 sm:px-5 sm:text-sm ${
                isActive
                  ? 'bg-[#FF4D29] text-white shadow-[0_8px_20px_-6px_rgba(255,77,41,0.55)]'
                  : 'bg-transparent text-[#141414]/75 hover:bg-[#141414]/6 hover:text-[#141414]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </>
  );

  return (
    <section
      id="skills"
      aria-label="My Skills"
      className="relative w-full overflow-x-clip bg-[#F4F1EC]"
    >
      {/* Mobile & Tablet (< md): Clean zero-overlap responsive skill grid */}
      <div
        className="flex flex-col items-center px-5 py-16 text-center sm:px-8 md:hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 15%, rgba(255, 77, 41, 0.09), transparent 55%)',
        }}
      >
        {headerContent}

        <motion.div
          layout
          className="mt-8 grid w-full max-w-lg grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-3.5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => (
              <motion.div
                key={`${activeCategory}-${skill.name}`}
                layout
                initial={{ opacity: 0, scale: 0.85, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{
                  delay: Math.min(idx * 0.02, 0.2),
                  duration: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileTap={{ scale: 0.94 }}
                className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#141414]/10 bg-white/95 px-2 py-3.5 shadow-[0_10px_24px_-14px_rgba(20,20,20,0.18)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F1EC]">
                  <img
                    src={skill.image}
                    alt={skill.name}
                    loading="lazy"
                    className="h-7 w-7 object-contain"
                    onError={(e) => {
                      const img = e.currentTarget;
                      img.style.display = 'none';
                      const fallback =
                        img.parentElement?.querySelector<HTMLElement>(
                          '.mobile-skill-fallback',
                        );
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  <span
                    className="mobile-skill-fallback hidden items-center justify-center text-xs font-black"
                    style={{ color: skill.color }}
                  >
                    {skill.name.slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <span className="w-full truncate text-center text-[11px] font-semibold text-[#141414]">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Desktop (md+): Full floating icons hero with mouse repulsion */}
      <div className="hidden md:block">
        <FloatingIconsHero
          icons={floatingIcons}
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 50%, rgba(255, 77, 41, 0.08), transparent 55%)',
          }}
        >
          {headerContent}
        </FloatingIconsHero>
      </div>
    </section>
  );
}
