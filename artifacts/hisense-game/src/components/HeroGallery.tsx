import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export interface GallerySlide {
  id: string;
  image?: string;
  gradient: string;
  badge: string;
  badgeColor: string;
  headline: string;
  sub: string;
  tag?: string;
}

export const DEFAULT_SLIDES: GallerySlide[] = [
  {
    id: "ur9",
    image: "/ur9-miniled.jpg",
    gradient: "linear-gradient(135deg, #1a1200 0%, #3d2b00 50%, #7a5500 100%)",
    badge: "TV & Audio",
    badgeColor: "#FBBF24",
    headline: "Hisense UR9 RGB MiniLED",
    sub: "Beyond definition. Beyond color. · 4K UHD · Dolby Vision IQ · 144Hz",
    tag: "Flagship 2025",
  },
  {
    id: "px3pro",
    gradient: "linear-gradient(135deg, #1a0533 0%, #3d0d6e 50%, #7C3AED 100%)",
    badge: "Laser TV",
    badgeColor: "#A78BFA",
    headline: "PX3-PRO TriChroma Laser Cinema",
    sub: "100\" 4K · 3000 Lumens · UST · Android TV 11",
    tag: "Ultra Short Throw",
  },
  {
    id: "pureview",
    image: "/pureview-door.jpg",
    gradient: "linear-gradient(135deg, #0F2027 0%, #1a2e38 50%, #203A43 100%)",
    badge: "Home Appliances",
    badgeColor: "#4ADE80",
    headline: "Hisense PureView Side-by-Side",
    sub: "Motion-Activated Door · NoFrost · Wi-Fi Smart Control · 650L",
    tag: "PureView Collection",
  },
  {
    id: "xzone",
    image: "/xzone-master.jpg",
    gradient: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #2a2010 100%)",
    badge: "Washing Machines",
    badgeColor: "#D4A017",
    headline: "Hisense X-Zone Master",
    sub: "Modular Laundry System · Twin Drum · AI Wash · Steam Care",
    tag: "Premium Collection",
  },
  {
    id: "gorenje",
    gradient: "linear-gradient(135deg, #7f0000 0%, #c0392b 60%, #E63329 100%)",
    badge: "Gorenje",
    badgeColor: "#FCA5A5",
    headline: "Gorenje Retro Collection",
    sub: "Neo Classic Design · Full-Size Cooker · Bold Colours",
    tag: "Iconic Design",
  },
];

const SLIDE_INTERVAL = 5000;

interface HeroGalleryProps {
  slides?: GallerySlide[];
  onSlideClick?: (slide: GallerySlide) => void;
}

export default function HeroGallery({ slides = DEFAULT_SLIDES, onSlideClick }: HeroGalleryProps) {
  const [current, setCurrent]   = useState(0);
  const [paused,  setPaused]    = useState(false);
  const [dir,     setDir]       = useState<1 | -1>(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((idx: number, d: 1 | -1 = 1) => {
    setDir(d);
    setCurrent(idx);
  }, []);

  const next = useCallback(() => goTo((current + 1) % slides.length,  1), [current, slides.length, goTo]);
  const prev = useCallback(() => goTo((current - 1 + slides.length) % slides.length, -1), [current, slides.length, goTo]);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(next, SLIDE_INTERVAL);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [next, paused]);

  const slide = slides[current];

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:  (d: number) => ({ x: d > 0 ? "-100%" : "100%", opacity: 0 }),
  };

  return (
    <div className="relative w-full overflow-hidden rounded-2xl" style={{ height: "380px" }}>

      {/* ── Slides ── */}
      <AnimatePresence custom={dir} initial={false}>
        <motion.div
          key={slide.id}
          custom={dir}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
          className="absolute inset-0 flex flex-col justify-end cursor-pointer select-none"
          style={{ background: slide.gradient }}
          onClick={() => onSlideClick?.(slide)}
        >
          {/* Actual image (if provided) */}
          {slide.image && (
            <img
              src={slide.image}
              alt={slide.headline}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}

          {/* Decorative circles */}
          <div className="absolute top-[-60px] right-[-60px] w-72 h-72 rounded-full opacity-10 border border-white pointer-events-none" />
          <div className="absolute bottom-[-40px] left-[30%] w-48 h-48 rounded-full opacity-10 border border-white pointer-events-none" />

          {/* Gradient scrim for text */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)" }} />

          {/* Content */}
          <div className="relative px-7 pb-8 pt-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                style={{ backgroundColor: "rgba(0,0,0,0.4)", color: slide.badgeColor, border: `1px solid ${slide.badgeColor}40` }}>
                {slide.badge}
              </span>
              {slide.tag && (
                <span className="text-xs font-semibold text-white/60">{slide.tag}</span>
              )}
            </div>
            <h2 className="font-black text-white mb-1.5"
              style={{ fontSize: "clamp(1.25rem, 3vw, 1.8rem)", lineHeight: 1.15, textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>
              {slide.headline}
            </h2>
            <p className="text-sm text-white/70" style={{ textShadow: "0 1px 6px rgba(0,0,0,0.6)" }}>
              {slide.sub}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* ── Prev / Next buttons ── */}
      <button onClick={e => { e.stopPropagation(); prev(); }}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95 z-10"
        style={{ backgroundColor: "rgba(0,0,0,0.45)", backdropFilter: "blur(6px)", border: "1px solid rgba(255,255,255,0.15)" }}>
        <ChevronLeft className="w-4 h-4 text-white" />
      </button>
      <button onClick={e => { e.stopPropagation(); next(); }}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95 z-10"
        style={{ backgroundColor: "rgba(0,0,0,0.45)", backdropFilter: "blur(6px)", border: "1px solid rgba(255,255,255,0.15)" }}>
        <ChevronRight className="w-4 h-4 text-white" />
      </button>

      {/* ── Bottom bar: dots + pause ── */}
      <div className="absolute bottom-3 right-4 flex items-center gap-3 z-10">
        {/* Dots */}
        <div className="flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button key={i} onClick={e => { e.stopPropagation(); goTo(i, i > current ? 1 : -1); }}
              className="transition-all rounded-full"
              style={{
                width:  i === current ? "20px" : "6px",
                height: "6px",
                backgroundColor: i === current ? "#ffffff" : "rgba(255,255,255,0.4)",
              }} />
          ))}
        </div>

        {/* Pause/play */}
        <button onClick={e => { e.stopPropagation(); setPaused(p => !p); }}
          className="w-7 h-7 rounded-full flex items-center justify-center transition-all hover:scale-110"
          style={{ backgroundColor: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)", border: "1px solid rgba(255,255,255,0.15)" }}>
          {paused
            ? <Play  className="w-3 h-3 text-white" />
            : <Pause className="w-3 h-3 text-white" />}
        </button>
      </div>

      {/* ── Progress bar ── */}
      {!paused && (
        <motion.div
          key={`prog-${current}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: SLIDE_INTERVAL / 1000, ease: "linear" }}
          className="absolute bottom-0 left-0 h-0.5 z-10"
          style={{ originX: 0, backgroundColor: "#00AEF0", width: "100%" }}
        />
      )}
    </div>
  );
}
