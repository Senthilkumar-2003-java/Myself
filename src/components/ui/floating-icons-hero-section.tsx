import * as React from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export interface FloatingIconItem {
  id: string | number;
  label?: string;
  image?: string;
  color?: string;
  icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  className: string;
}

export interface FloatingIconsHeroProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  icons: FloatingIconItem[];
  children?: React.ReactNode;
}

const FloatingIcon = ({
  mouseX,
  mouseY,
  iconData,
  index,
}: {
  mouseX: React.MutableRefObject<number>;
  mouseY: React.MutableRefObject<number>;
  iconData: FloatingIconItem;
  index: number;
}) => {
  const ref = React.useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });

  React.useEffect(() => {
    const handleMouseMove = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = mouseX.current - centerX;
      const dy = mouseY.current - centerY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 150) {
        const angle = Math.atan2(dy, dx);
        const force = (1 - distance / 150) * 50;
        x.set(-Math.cos(angle) * force);
        y.set(-Math.sin(angle) * force);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [x, y, mouseX, mouseY]);

  const floatDuration = 5 + (index % 5) * 0.9;
  const floatDir = index % 2 === 0 ? 1 : -1;

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      initial={{ opacity: 0, scale: 0.45 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.45 }}
      transition={{
        delay: Math.min(index * 0.035, 0.35),
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        'pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2',
        iconData.className,
      )}
    >
      <motion.div
        className="group relative flex h-14 w-14 flex-col items-center justify-center rounded-2xl border border-[#141414]/10 bg-white/92 p-2.5 shadow-[0_14px_34px_-12px_rgba(20,20,20,0.18)] backdrop-blur-md transition-colors hover:border-[#FF4D29]/45 sm:h-16 sm:w-16 md:h-20 md:w-20 md:rounded-3xl md:p-3"
        animate={{
          y: [0, -7 * floatDir, 0, 7 * floatDir, 0],
          x: [0, 5 * floatDir, 0, -5 * floatDir, 0],
          rotate: [0, 4 * floatDir, 0, -4 * floatDir, 0],
        }}
        transition={{
          duration: floatDuration,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
        }}
        title={iconData.label}
      >
        {iconData.image ? (
          <>
            <img
              src={iconData.image}
              alt={iconData.label ?? 'Skill icon'}
              loading="lazy"
              className="h-8 w-8 object-contain md:h-10 md:w-10"
              onError={(e) => {
                const img = e.currentTarget;
                img.style.display = 'none';
                const fallback =
                  img.parentElement?.querySelector<HTMLElement>(
                    '.floating-icon-fallback',
                  );
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            <span
              className="floating-icon-fallback hidden items-center justify-center text-sm font-black"
              style={{ color: iconData.color ?? '#141414' }}
            >
              {(iconData.label ?? 'SK').slice(0, 2).toUpperCase()}
            </span>
          </>
        ) : iconData.icon ? (
          <iconData.icon className="h-7 w-7 text-[#141414] md:h-9 md:w-9" />
        ) : null}

        {iconData.label && (
          <span className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 rounded-full bg-[#141414] px-2.5 py-0.5 text-[10px] font-semibold whitespace-nowrap text-[#F4F1EC] opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
            {iconData.label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
};

const FloatingIconsHero = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement> & FloatingIconsHeroProps
>(
  (
    { className, title, subtitle, ctaText, ctaHref, icons, children, ...props },
    ref,
  ) => {
    const mouseX = React.useRef(-9999);
    const mouseY = React.useRef(-9999);

    const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
      mouseX.current = event.clientX;
      mouseY.current = event.clientY;
    };

    const handleMouseLeave = () => {
      mouseX.current = -9999;
      mouseY.current = -9999;
    };

    return (
      <section
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn(
          'relative flex h-[100svh] min-h-[680px] w-full items-center justify-center overflow-hidden bg-[#F4F1EC] text-[#141414]',
          className,
        )}
        {...props}
      >
        {/* Background floating icons */}
        <div className="pointer-events-none absolute inset-0 h-full w-full">
          <AnimatePresence mode="popLayout">
            {icons.map((iconData, index) => (
              <FloatingIcon
                key={iconData.id}
                mouseX={mouseX}
                mouseY={mouseY}
                iconData={iconData}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Foreground center content */}
        <div className="relative z-10 flex w-full max-w-2xl flex-col items-center px-6 text-center">
          {children ? (
            children
          ) : (
            <>
              {title && (
                <h2 className="font-['Inter',sans-serif] text-4xl font-black tracking-tight text-[#141414] sm:text-6xl">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-5 max-w-xl text-base text-[#5C574F] sm:text-lg">
                  {subtitle}
                </p>
              )}
              {ctaText && ctaHref && (
                <div className="mt-8">
                  <Button
                    asChild
                    size="lg"
                    className="rounded-full bg-[#141414] px-8 py-6 text-base font-semibold text-[#F4F1EC] hover:bg-[#FF4D29]"
                  >
                    <a href={ctaHref}>{ctaText}</a>
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    );
  },
);

FloatingIconsHero.displayName = 'FloatingIconsHero';

export { FloatingIconsHero };
