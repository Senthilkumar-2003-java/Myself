"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, useTransform, useSpring, useMotionValue } from "framer-motion";

export type AnimationPhase = "scatter" | "line" | "circle" | "bottom-strip";

export interface ScrollMorphItem {
    id?: string | number;
    src: string;
    title: string;
    subtitle?: string;
    badge?: string;
}

interface FlipCardProps {
    item: ScrollMorphItem;
    index: number;
    target: { x: number; y: number; rotation: number; scale: number; opacity: number };
    onSelect?: (item: ScrollMorphItem) => void;
}

const IMG_WIDTH = 104;
const IMG_HEIGHT = 128;

function FlipCard({ item, index, target, onSelect }: FlipCardProps) {
    return (
        <motion.div
            animate={{
                x: target.x,
                y: target.y,
                rotate: target.rotation,
                scale: target.scale,
                opacity: target.opacity,
            }}
            transition={{
                type: "spring",
                stiffness: 42,
                damping: 16,
            }}
            style={{
                position: "absolute",
                width: IMG_WIDTH,
                height: IMG_HEIGHT,
                transformStyle: "preserve-3d",
                perspective: "1000px",
            }}
            className="cursor-pointer group"
            onClick={() => onSelect?.(item)}
        >
            <motion.div
                className="relative h-full w-full"
                style={{ transformStyle: "preserve-3d" }}
                transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                whileHover={{ rotateY: 180 }}
            >
                {/* Front Face */}
                <div
                    className="absolute inset-0 h-full w-full overflow-hidden rounded-xl border border-[#141414]/12 bg-white shadow-[0_12px_28px_rgba(20,20,20,0.12)]"
                    style={{ backfaceVisibility: "hidden" }}
                >
                    <img
                        src={item.src}
                        alt={item.title || `project-${index}`}
                        className="h-full w-full object-cover"
                        draggable={false}
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141414]/85 via-[#141414]/35 to-transparent p-2">
                        <p className="truncate text-[9px] font-bold tracking-tight text-white">
                            {item.title}
                        </p>
                    </div>
                </div>

                {/* Back Face */}
                <div
                    className="absolute inset-0 flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#FF4D29]/40 bg-[#141414] p-2.5 text-center shadow-[0_14px_30px_rgba(20,20,20,0.22)]"
                    style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                    {item.badge ? (
                        <p className="mb-1 font-mono text-[7px] font-bold tracking-[0.14em] text-[#FF4D29] uppercase">
                            {item.badge}
                        </p>
                    ) : null}
                    <p className="line-clamp-2 text-[10px] leading-tight font-bold text-[#F4F1EC]">
                        {item.title}
                    </p>
                    {item.subtitle ? (
                        <p className="mt-1 line-clamp-2 text-[8px] leading-snug text-[#F4F1EC]/70">
                            {item.subtitle}
                        </p>
                    ) : null}
                </div>
            </motion.div>
        </motion.div>
    );
}

const MAX_SCROLL = 2400;

const DEFAULT_IMAGES: ScrollMorphItem[] = [
    { src: "https://cdn.21st.dev/assets/mirror/4d/4d1bff4ea8b9f400dff7ae405f92e15bd39ec76e9285c7d96017e64ba1de3ae1.jpg", title: "Project 01" },
    { src: "https://cdn.21st.dev/assets/mirror/ee/ee36e332fe99d7611c43b90511db08a4f84e4545caa78e7b52e9ccffe273864b.jpg", title: "Project 02" },
    { src: "https://cdn.21st.dev/assets/mirror/dd/dddeaa4e6132c65bf7ff99d197f792a30937b5cbfe97a2b1ee54a793684df52e.jpg", title: "Project 03" },
    { src: "https://cdn.21st.dev/assets/mirror/48/487977107b5011b5e1c25289f6e4393ef555e1a92daee554788e9363b233ca14.jpg", title: "Project 04" },
];

const lerp = (start: number, end: number, t: number) => start * (1 - t) + end * t;

export interface ScrollMorphHeroProps {
    items?: ScrollMorphItem[];
    eyebrow?: string;
    introTitle?: string;
    introHint?: string;
    arcTitle?: string;
    arcDescription?: string;
    headerRight?: React.ReactNode;
    onSelectItem?: (item: ScrollMorphItem) => void;
    className?: string;
}

export default function ScrollMorphHero({
    items = DEFAULT_IMAGES,
    eyebrow = "FEATURED PROJECTS",
    introTitle = "Crafted for scale, built with AI.",
    introHint = "SCROLL TO EXPLORE",
    arcTitle = "Selected Projects",
    arcDescription = "Web applications, mobile suites, and AI-powered systems engineered for real-world production.",
    headerRight,
    onSelectItem,
    className = "",
}: ScrollMorphHeroProps) {
    const totalItems = items.length;
    const [introPhase, setIntroPhase] = useState<AnimationPhase>("scatter");
    const [hasEntered, setHasEntered] = useState(false);
    const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const handleResize = (entries: ResizeObserverEntry[]) => {
            for (const entry of entries) {
                setContainerSize({
                    width: entry.contentRect.width,
                    height: entry.contentRect.height,
                });
            }
        };

        const observer = new ResizeObserver(handleResize);
        observer.observe(containerRef.current);

        setContainerSize({
            width: containerRef.current.offsetWidth,
            height: containerRef.current.offsetHeight,
        });

        return () => observer.disconnect();
    }, []);

    // Trigger scatter -> line -> circle when section enters the viewport
    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        const io = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) {
                    setHasEntered(true);
                    io.disconnect();
                }
            },
            { threshold: 0.25 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        if (!hasEntered) return;
        const timer1 = setTimeout(() => setIntroPhase("line"), 350);
        const timer2 = setTimeout(() => setIntroPhase("circle"), 1600);
        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
        };
    }, [hasEntered]);

    // Virtual Scroll Logic (releases wheel at 0 and MAX_SCROLL so page can continue scrolling)
    const virtualScroll = useMotionValue(0);
    const scrollRef = useRef(0);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleWheel = (e: WheelEvent) => {
            const cur = scrollRef.current;
            const atTop = cur <= 0 && e.deltaY < 0;
            const atBottom = cur >= MAX_SCROLL && e.deltaY > 0;
            if (atTop || atBottom) return;

            e.preventDefault();
            const newScroll = Math.min(Math.max(cur + e.deltaY, 0), MAX_SCROLL);
            scrollRef.current = newScroll;
            virtualScroll.set(newScroll);
        };

        let touchStartY = 0;
        const handleTouchStart = (e: TouchEvent) => {
            touchStartY = e.touches[0].clientY;
        };
        const handleTouchMove = (e: TouchEvent) => {
            const touchY = e.touches[0].clientY;
            const deltaY = touchStartY - touchY;
            touchStartY = touchY;

            const cur = scrollRef.current;
            const atTop = cur <= 0 && deltaY < 0;
            const atBottom = cur >= MAX_SCROLL && deltaY > 0;
            if (atTop || atBottom) return;

            e.preventDefault();
            const newScroll = Math.min(Math.max(cur + deltaY, 0), MAX_SCROLL);
            scrollRef.current = newScroll;
            virtualScroll.set(newScroll);
        };

        container.addEventListener("wheel", handleWheel, { passive: false });
        container.addEventListener("touchstart", handleTouchStart, { passive: false });
        container.addEventListener("touchmove", handleTouchMove, { passive: false });

        return () => {
            container.removeEventListener("wheel", handleWheel);
            container.removeEventListener("touchstart", handleTouchStart);
            container.removeEventListener("touchmove", handleTouchMove);
        };
    }, [virtualScroll]);

    const morphProgress = useTransform(virtualScroll, [0, 550], [0, 1]);
    const smoothMorph = useSpring(morphProgress, { stiffness: 45, damping: 20 });

    const scrollRotate = useTransform(virtualScroll, [550, MAX_SCROLL], [0, 360]);
    const smoothScrollRotate = useSpring(scrollRotate, { stiffness: 45, damping: 20 });

    const mouseX = useMotionValue(0);
    const smoothMouseX = useSpring(mouseX, { stiffness: 30, damping: 20 });

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = container.getBoundingClientRect();
            const relativeX = e.clientX - rect.left;
            const normalizedX = (relativeX / rect.width) * 2 - 1;
            mouseX.set(normalizedX * 90);
        };
        container.addEventListener("mousemove", handleMouseMove);
        return () => container.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX]);

    const scatterPositions = useMemo(() => {
        return items.map((_, idx) => {
            const seed = (idx * 9301 + 49297) % 233280;
            const r1 = seed / 233280;
            const r2 = ((idx * 4391 + 17389) % 233280) / 233280;
            const r3 = ((idx * 7919 + 11213) % 233280) / 233280;
            return {
                x: (r1 - 0.5) * 1400,
                y: (r2 - 0.5) * 900,
                rotation: (r3 - 0.5) * 160,
                scale: 0.65,
                opacity: 0,
            };
        });
    }, [items]);

    const [morphValue, setMorphValue] = useState(0);
    const [rotateValue, setRotateValue] = useState(0);
    const [parallaxValue, setParallaxValue] = useState(0);

    useEffect(() => {
        const unsubscribeMorph = smoothMorph.on("change", setMorphValue);
        const unsubscribeRotate = smoothScrollRotate.on("change", setRotateValue);
        const unsubscribeParallax = smoothMouseX.on("change", setParallaxValue);
        return () => {
            unsubscribeMorph();
            unsubscribeRotate();
            unsubscribeParallax();
        };
    }, [smoothMorph, smoothScrollRotate, smoothMouseX]);

    const contentOpacity = useTransform(smoothMorph, [0.75, 1], [0, 1]);
    const contentY = useTransform(smoothMorph, [0.75, 1], [20, 0]);

    return (
        <div
            ref={containerRef}
            className={`relative h-full w-full overflow-hidden bg-[#F4F1EC] text-[#141414] ${className}`}
            style={{
                backgroundImage:
                    "radial-gradient(circle at 50% 18%, rgba(255, 77, 41, 0.08), transparent 55%)",
            }}
        >
            {/* Top Editorial Bar */}
            <div className="pointer-events-auto absolute inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-4 px-6 py-6 sm:px-12">
                <div className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#141414] uppercase">
                    <span className="h-2 w-2 rounded-full bg-[#FF4D29]" />
                    <span>{eyebrow}</span>
                </div>
                {headerRight ? <div>{headerRight}</div> : null}
            </div>

            <div className="perspective-1000 flex h-full w-full flex-col items-center justify-center">
                {/* Intro Text (Fades out on scroll) */}
                <div className="pointer-events-none absolute top-1/2 z-0 flex -translate-y-1/2 flex-col items-center justify-center px-4 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                        animate={
                            introPhase === "circle" && morphValue < 0.5
                                ? { opacity: 1 - morphValue * 2, y: 0, filter: "blur(0px)" }
                                : { opacity: 0, filter: "blur(10px)" }
                        }
                        transition={{ duration: 0.9 }}
                        className="max-w-lg font-['Inter',sans-serif] text-2xl font-black tracking-tight text-[#141414] sm:text-4xl"
                    >
                        {introTitle}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={
                            introPhase === "circle" && morphValue < 0.5
                                ? { opacity: Math.max(0, 0.85 - morphValue * 1.5) }
                                : { opacity: 0 }
                        }
                        transition={{ duration: 0.9, delay: 0.15 }}
                        className="mt-3 font-mono text-[11px] font-semibold tracking-[0.22em] text-[#FF4D29] uppercase"
                    >
                        {introHint}
                    </motion.p>
                </div>

                {/* Arc Active Content (Fades in) */}
                <motion.div
                    style={{ opacity: contentOpacity, y: contentY }}
                    className="pointer-events-none absolute top-[12%] z-10 flex flex-col items-center justify-center px-4 text-center"
                >
                    <h2 className="mb-3 font-['Inter',sans-serif] text-3xl font-black tracking-tight text-[#141414] sm:text-5xl">
                        {arcTitle}
                    </h2>
                    <p className="max-w-xl text-sm leading-relaxed text-[#5C574F] sm:text-base">
                        {arcDescription}
                    </p>
                </motion.div>

                {/* Cards Stage */}
                <div className="relative flex h-full w-full items-center justify-center">
                    {items.map((item, i) => {
                        let target = { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1 };

                        if (introPhase === "scatter") {
                            target = scatterPositions[i] ?? target;
                        } else if (introPhase === "line") {
                            const lineSpacing = containerSize.width < 768 ? 64 : 112;
                            const lineTotalWidth = (totalItems - 1) * lineSpacing;
                            const lineX = i * lineSpacing - lineTotalWidth / 2;
                            target = { x: lineX, y: 0, rotation: 0, scale: 0.92, opacity: 1 };
                        } else {
                            const isMobile = containerSize.width < 768;
                            const minDimension = Math.min(containerSize.width || 1200, containerSize.height || 760);

                            const circleRadius = Math.min(minDimension * 0.36, 330);
                            const circleAngle = (i / Math.max(totalItems, 1)) * 360;
                            const circleRad = (circleAngle * Math.PI) / 180;
                            const circlePos = {
                                x: Math.cos(circleRad) * circleRadius,
                                y: Math.sin(circleRad) * circleRadius,
                                rotation: circleAngle + 90,
                            };

                            const baseRadius = Math.min(containerSize.width || 1200, (containerSize.height || 760) * 1.5);
                            const arcRadius = baseRadius * (isMobile ? 1.35 : 1.08);
                            const arcApexY = (containerSize.height || 760) * (isMobile ? 0.36 : 0.28);
                            const arcCenterY = arcApexY + arcRadius;

                            const spreadAngle = isMobile ? 96 : 124;
                            const startAngle = -90 - spreadAngle / 2;
                            const step = totalItems > 1 ? spreadAngle / (totalItems - 1) : 0;

                            const scrollProgress = Math.min(Math.max(rotateValue / 360, 0), 1);
                            const maxRotation = spreadAngle * 0.72;
                            const boundedRotation = -scrollProgress * maxRotation;

                            const currentArcAngle = startAngle + i * step + boundedRotation;
                            const arcRad = (currentArcAngle * Math.PI) / 180;

                            const arcPos = {
                                x: Math.cos(arcRad) * arcRadius + parallaxValue,
                                y: Math.sin(arcRad) * arcRadius + arcCenterY,
                                rotation: currentArcAngle + 90,
                                scale: isMobile ? 1.15 : 1.45,
                            };

                            target = {
                                x: lerp(circlePos.x, arcPos.x, morphValue),
                                y: lerp(circlePos.y, arcPos.y, morphValue),
                                rotation: lerp(circlePos.rotation, arcPos.rotation, morphValue),
                                scale: lerp(1, arcPos.scale, morphValue),
                                opacity: 1,
                            };
                        }

                        return (
                            <FlipCard
                                key={item.id ?? i}
                                item={item}
                                index={i}
                                target={target}
                                onSelect={onSelectItem}
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
