import { GraduationCap, BookOpen } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import PendulumWipeHero from '@/components/ui/pendulum-wipe-hero';

const DEGREE_TOPICS = {
  mca: [
    'Software Engineering',
    'Cloud Architecture',
    'Distributed Databases',
    'AI Systems',
  ],
  bsc: [
    'Computer Science',
    'Computer Networking',
    'Object-Oriented Design',
    'Database Systems',
  ],
};

export default function Education() {
  const mca = educationData[0];
  const bsc = educationData[1];

  return (
    <section id="education" aria-label="Education">
      <PendulumWipeHero
        height="100svh"
        showHeader={false}
        pauseOnHover={false}
        renderFaceContent={(side) => {
          const isMca = side === 'L';
          const item = isMca ? mca : bsc;
          const topics = isMca ? DEGREE_TOPICS.mca : DEGREE_TOPICS.bsc;
          if (!item) return null;

          return (
            <div className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-5 text-center sm:px-6">
              {/* Top Badges: Section + Year */}
              <div className="mb-4 flex flex-wrap items-center justify-center gap-2.5 sm:mb-6 sm:gap-3">
                <div
                  className={
                    isMca
                      ? 'inline-flex items-center gap-2 rounded-full border border-[#141414]/15 bg-[#141414]/5 px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#141414] uppercase'
                      : 'inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#F4F1EC] uppercase'
                  }
                >
                  <GraduationCap size={14} />
                  <span>EDUCATION</span>
                </div>

                <span className="inline-block rounded-full bg-[#FF4D29] px-4 py-1.5 font-mono text-xs font-bold tracking-[0.14em] text-white uppercase">
                  {item.period}
                </span>
              </div>

              {/* Icon Box */}
              <div
                className={
                  isMca
                    ? 'mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#141414]/10 bg-white text-[#FF4D29] shadow-sm sm:h-[4.5rem] sm:w-[4.5rem]'
                    : 'mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#FF4D29] sm:h-[4.5rem] sm:w-[4.5rem]'
                }
              >
                {isMca ? <GraduationCap size={32} /> : <BookOpen size={32} />}
              </div>

              {/* Identical Heading Scale & Line Balance */}
              <h3
                className={
                  isMca
                    ? 'max-w-3xl font-[\'Inter\',sans-serif] text-2xl leading-[1.12] font-black tracking-tight text-[#141414] sm:text-5xl'
                    : 'max-w-3xl font-[\'Inter\',sans-serif] text-2xl leading-[1.12] font-black tracking-tight text-[#F4F1EC] sm:text-5xl'
                }
              >
                {item.degree}
              </h3>

              {/* Degree Level Subtitle */}
              <h4 className="mt-3 text-base font-bold tracking-wide text-[#FF4D29] sm:text-xl">
                {item.title}
              </h4>

              {/* Balanced Description */}
              <p
                className={
                  isMca
                    ? 'mt-5 max-w-2xl text-sm leading-relaxed text-[#141414]/75 sm:text-lg sm:leading-8'
                    : 'mt-5 max-w-2xl text-sm leading-relaxed text-[#F4F1EC]/80 sm:text-lg sm:leading-8'
                }
              >
                {item.description}
              </p>

              {/* Topic Pills */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                {topics.map((topic) => (
                  <span
                    key={topic}
                    className={
                      isMca
                        ? 'rounded-full border border-[#141414]/12 bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#141414] sm:text-sm'
                        : 'rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#F4F1EC] sm:text-sm'
                    }
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          );
        }}
      />
    </section>
  );
}
