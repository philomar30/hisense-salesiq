import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export interface GallerySlide {
  id: string;
  image?: string;
  objectFit?: "cover" | "contain";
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
    image: "/ur9-tv.jpg",
    objectFit: "contain",
    gradient: "linear-gradient(135deg, #c8a882 0%, #d4b896 40%, #e8d5b8 100%)",
    badge: "TV & Audio",
    badgeColor: "#92400E",
    headline: "Hisense UR9 RGB MiniLED",
    sub: "Beyond definition. Beyond color. · 4K UHD · Dolby Vision IQ · 144Hz",
    tag: "Flagship 2025",
  },
  {
    id: "l9q",
    image: "/l9q-laser.jpg",
    objectFit: "contain",
    gradient: "linear-gradient(135deg, #1a1008 0%, #2d1e0a 50%, #1a1008 100%)",
    badge: "Laser TV",
    badgeColor: "#92400E",
    headline: "Hisense L9Q TriChroma Laser",
    sub: "4K · Triple Laser · 3000 ANSI Lumens · IMAX Enhanced · Dolby Vision",
    tag: "Ultra Short Throw",
  },
  {
    id: "pureview",
    image: "/pureview-door.jpg",
    objectFit: "contain",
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
    objectFit: "contain",
    gradient: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #2a2010 100%)",
    badge: "Washing Machines",
    badgeColor: "#D4A017",
    headline: "Hisense X-Zone Master",
    sub: "Modular Laundry System · Twin Drum · AI Wash · Steam Care",
    tag: "Premium Collection",
  },
  {
    id: "gorenje",
    image: "/gorenje-g800.jpg",
    objectFit: "contain",
    gradient: "linear-gradient(135deg, #f5f0eb 0%, #e8e0d5 60%, #d4c9b8 100%)",
    badge: "Gorenje",
    badgeColor: "#92400E",
    headline: "Gorenje G800 Cooker",
    sub: "Air Fry Technology · Multi-Function Oven · SteamBake · PyroClean",
    tag: "Premium Kitchen",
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
          className="absolute inset-0 cursor-pointer select-none"
          style={{ background: slide.gradient }}
          onClick={() => onSlideClick?.(slide)}
        >
          {/* Full-bleed image */}
          {slide.image ? (
            <img
              src={slide.image}
              alt={slide.headline}
              className="absolute inset-0 w-full h-full"
              style={{ objectFit: slide.objectFit ?? "contain", objectPosition: "center center" }}
            />
          ) : (
            /* Decorative circles for gradient-only slides */
            <>
              <div className="absolute top-[-60px] right-[-60px] w-72 h-72 rounded-full opacity-10 border border-white pointer-events-none" />
              <div className="absolute bottom-[-40px] left-[30%] w-48 h-48 rounded-full opacity-10 border border-white pointer-events-none" />
            </>
          )}

          {/* Top-right info card */}
          <div className="absolute top-4 right-4 max-w-[220px] z-10 pointer-events-none">
            <div className="rounded-xl px-3 py-2.5"
              style={{
                backgroundColor: "rgba(0,0,0,0.55)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}>
              {/* Badge + tag row */}
              <div className="flex items-center gap-1.5 mb-1.5 flex-wrap">
                <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: `${slide.badgeColor}22`, color: slide.badgeColor, border: `1px solid ${slide.badgeColor}55` }}>
                  {slide.badge}
                </span>
                {slide.tag && (
                  <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.5)" }}>{slide.tag}</span>
                )}
              </div>
              {/* Headline */}
              <p className="font-black text-white text-sm leading-tight mb-1">
                {slide.headline}
              </p>
              {/* Specs */}
              <p className="text-xs leading-snug" style={{ color: "rgba(255,255,255,0.6)" }}>
                {slide.sub}
              </p>
            </div>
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
