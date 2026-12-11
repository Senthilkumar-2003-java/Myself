import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FolderKanban, X } from 'lucide-react';
import { projectsData, type ProjectItem } from '../data/portfolioData';
import GlassFolder, {
  type ArtPreset,
  type FolderFile,
} from '@/components/ui/glass-folder-cards';

type FolderKey = 'web' | 'mobile' | 'ai';

interface FolderConfig {
  key: FolderKey;
  label: string;
  category: string;
  art: ArtPreset;
  tone: 'light' | 'dark';
  seed: number;
  labelPlacement: 'bottom-left' | 'top-left' | 'top-right';
  appearDelay: number;
}

const HRMS_PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.hrms_mobileapp_bitbyte&pcampaignid=web_share';

const FOLDER_CONFIGS: FolderConfig[] = [
  {
    key: 'web',
    label: 'Web',
    category: 'Web Applications',
    art: 'ember',
    tone: 'light',
    seed: 3,
    labelPlacement: 'bottom-left',
    appearDelay: 0,
  },
  {
    key: 'mobile',
    label: 'Mobile',
    category: 'Mobile Applications',
    art: 'aurora',
    tone: 'light',
    seed: 7,
    labelPlacement: 'top-left',
    appearDelay: 120,
  },
  {
    key: 'ai',
    label: 'AI',
    category: 'AI / Other',
    art: 'dusk',
    tone: 'dark',
    seed: 11,
    labelPlacement: 'top-right',
    appearDelay: 240,
  },
];

export default function Projects() {
  const [activeFolder, setActiveFolder] = useState<FolderKey | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [isSmallMobile, setIsSmallMobile] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 639px)').matches,
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const on = () => setIsSmallMobile(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const handleFolderToggle = (key: FolderKey, next: boolean) => {
    setActiveFolder(next ? key : null);
    if (next) {
      window.setTimeout(() => {
        gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 140);
    }
  };

  const groupedProjects = useMemo(() => {
    const map: Record<FolderKey, ProjectItem[]> = {
      web: projectsData.filter((p) => p.category === 'Web Applications'),
      mobile: projectsData
        .filter(
          (p) =>
            p.category === 'Mobile Applications' ||
            p.tags.includes('Mobile App'),
        )
        .map((p) => {
          if (p.id === 'hrms') {
            return {
              ...p,
              techStack: ['Flutter', 'Django', 'PostgreSQL'],
              demoUrl: HRMS_PLAY_STORE_URL,
              githubUrl: null,
            };
          }
          return p.category === 'Mobile Applications'
            ? p
            : { ...p, techStack: ['Flutter', 'Django', 'PostgreSQL'] };
        }),
      ai: projectsData.filter((p) => p.category === 'AI / Other'),
    };
    return map;
  }, []);

  const activeProjects = activeFolder ? groupedProjects[activeFolder] : [];
  const activeConfig = FOLDER_CONFIGS.find((f) => f.key === activeFolder);

  const getProjectUrl = (project: ProjectItem) =>
    project.demoUrl ?? project.githubUrl ?? null;

  const toFolderFiles = (items: ProjectItem[]): FolderFile[] =>
    items.slice(-4).map((project) => ({
      name: project.title,
      meta: project.subtitle,
      image: project.image,
    }));

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="relative flex min-h-0 w-full flex-col items-center justify-center overflow-x-clip bg-[#F4F1EC] px-5 py-14 text-[#141414] sm:min-h-[100svh] sm:px-10 sm:py-20 lg:px-14 xl:px-20"
    >
      {/* Subtle dotted desk texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 text-[#141414] opacity-[0.09]"
        style={{
          backgroundImage:
            'radial-gradient(currentColor 1.1px, transparent 1.4px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* Ambient coral glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 20%, rgba(255, 77, 41, 0.08), transparent 55%)',
        }}
      />

      <div className="relative z-10 flex w-full flex-col items-center">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF4D29]/25 bg-[#FF4D29]/10 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#FF4D29]" />
            <FolderKanban size={13} className="text-[#FF4D29]" />
            <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#FF4D29] uppercase">
              FEATURED WORK
            </span>
          </div>

          <h2 className="font-['Inter',sans-serif] text-3xl font-black tracking-tight text-[#141414] sm:text-5xl">
            Projects by <span className="text-[#FF4D29]">Category</span>
          </h2>

          <p className="mt-3 max-w-lg text-sm text-[#5C574F] sm:text-base">
            Hover a glass folder to peek inside, or click{' '}
            <strong className="font-semibold text-[#141414]">Web</strong>,{' '}
            <strong className="font-semibold text-[#141414]">Mobile</strong>, or{' '}
            <strong className="font-semibold text-[#141414]">AI</strong> to
            browse every project.
          </p>
        </div>

        {/* Three Glass Folder Cards */}
        <div className="grid w-full max-w-[1200px] grid-cols-1 items-end justify-items-center gap-x-10 gap-y-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-12">
          {FOLDER_CONFIGS.map((cfg) => {
            const items = groupedProjects[cfg.key];
            const isOpen = activeFolder === cfg.key;
            return (
              <div key={cfg.key} className="flex flex-col items-center">
                <GlassFolder
                  label={cfg.label}
                  meta={`${items.length} ${items.length === 1 ? 'project' : 'projects'}`}
                  tone={cfg.tone}
                  art={cfg.art}
                  seed={cfg.seed}
                  action="none"
                  labelPlacement={cfg.labelPlacement}
                  width={isSmallMobile ? 270 : 310}
                  appearDelay={cfg.appearDelay}
                  files={toFolderFiles(items)}
                  open={isOpen}
                  onOpenChange={(next) => handleFolderToggle(cfg.key, next)}
                  onFileSelect={(file) => {
                    const match = items.find((p) => p.title === file.name);
                    const url = match ? getProjectUrl(match) : null;
                    if (url) {
                      window.open(url, '_blank', 'noopener,noreferrer');
                    }
                  }}
                />
                <span
                  className={`mt-4 h-1.5 w-1.5 rounded-full transition-all duration-300 ${isOpen ? 'scale-125 bg-[#FF4D29]' : 'bg-[#141414]/20'
                    }`}
                />
              </div>
            );
          })}
        </div>

        <p className="mt-8 font-mono text-[11px] tracking-[0.18em] text-[#5C574F] uppercase">
          Hover to lean · Click a folder to explore
        </p>

        {/* Filtered Projects Grid (appears when a folder is clicked) */}
        <AnimatePresence mode="wait">
          {activeFolder && activeConfig && (
            <motion.div
              key={activeFolder}
              ref={gridRef}
              data-gf-keep-open
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 w-full scroll-mt-10 sm:mt-12"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#141414]/10 pb-4">
                <div>
                  <h3 className="font-['Inter',sans-serif] text-2xl font-black text-[#141414]">
                    {activeConfig.label}{' '}
                    <span className="text-[#FF4D29]">Projects</span>
                  </h3>
                  <p className="text-sm text-[#5C574F]">
                    Showing {activeProjects.length}{' '}
                    {activeProjects.length === 1 ? 'project' : 'projects'} in{' '}
                    {activeConfig.category}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveFolder(null)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-white px-4 py-2 text-xs font-semibold text-[#141414] transition-colors hover:border-[#FF4D29] hover:text-[#FF4D29]"
                >
                  <X size={14} />
                  Close
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
                {activeProjects.map((project, idx) => {
                  const projectUrl = getProjectUrl(project);
                  const cardBody = (
                    <>
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141414]/5">
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className={`h-full w-full object-cover transition-transform duration-500 ${projectUrl ? 'group-hover:scale-105' : ''
                            }`}
                        />
                        {projectUrl && (
                          <span
                            aria-hidden="true"
                            className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#141414] shadow-md transition-colors group-hover:bg-[#FF4D29] group-hover:text-white sm:top-3 sm:right-3 sm:h-8 sm:w-8"
                          >
                            <ArrowUpRight size={14} />
                          </span>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
                        <span className="line-clamp-1 font-mono text-[9px] font-semibold tracking-wider text-[#FF4D29] uppercase sm:text-[10px]">
                          {project.subtitle}
                        </span>
                        <h4 className="mt-0.5 font-['Inter',sans-serif] text-xs font-extrabold text-[#141414] sm:mt-1 sm:text-base">
                          {project.title}
                        </h4>
                        <p className="mt-1 line-clamp-3 text-[11px] leading-snug text-[#5C574F] sm:mt-1.5 sm:line-clamp-none sm:text-xs sm:leading-relaxed">
                          {project.description}
                        </p>
                        {project.techStack.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1 pt-0.5 sm:mt-3 sm:gap-1.5 sm:pt-1">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full bg-[#F4F1EC] px-2 py-0.5 text-[9px] font-semibold text-[#141414]/80 sm:px-2.5 sm:text-[10px]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  );

                  return (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: idx * 0.04,
                        duration: 0.35,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex"
                    >
                      {projectUrl ? (
                        <a
                          href={projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#141414]/10 bg-white shadow-[0_14px_34px_-16px_rgba(20,20,20,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF4D29]/45 hover:shadow-[0_22px_44px_-16px_rgba(20,20,20,0.22)]"
                        >
                          {cardBody}
                        </a>
                      ) : (
                        <article className="flex w-full cursor-default flex-col overflow-hidden rounded-2xl border border-[#141414]/10 bg-white shadow-[0_14px_34px_-16px_rgba(20,20,20,0.12)]">
                          {cardBody}
                        </article>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
