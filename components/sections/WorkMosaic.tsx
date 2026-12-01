"use client";

import React, { useCallback, useEffect, useReducer, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Images } from "lucide-react";
import type { JobPhoto } from "@/lib/images";

/**
 * A horizontally swipeable strip of mixed-size tiles. Each tile owns its own
 * small pool of photos and swaps between them on its own clock, so the strip
 * looks alive without ever showing the same photo twice at once.
 *
 *  - Touch: native momentum scrolling with snap points.
 *  - Mouse: click-and-drag, plus arrow buttons.
 *  - Reduced motion: tiles stay still; the strip is still scrollable.
 */

type Variant = "fade" | "zoom" | "slide";

interface TileSpec {
  /** Relative height inside its column (flex-grow). */
  grow: number;
  variant: Variant;
  /** Prefer a landscape photo in this slot. */
  wide?: boolean;
}

interface ColumnSpec {
  width: string;
  tiles: TileSpec[];
}

const COLUMNS: ColumnSpec[] = [
  { width: "w-[46vw] sm:w-[250px]", tiles: [{ grow: 1, variant: "zoom" }] },
  {
    width: "w-[42vw] sm:w-[240px]",
    tiles: [
      { grow: 1.15, variant: "slide" },
      { grow: 1, variant: "fade" },
    ],
  },
  {
    width: "w-[72vw] sm:w-[390px]",
    tiles: [
      { grow: 1, variant: "fade", wide: true },
      { grow: 1, variant: "zoom" },
    ],
  },
  { width: "w-[44vw] sm:w-[250px]", tiles: [{ grow: 1, variant: "slide" }] },
  {
    width: "w-[40vw] sm:w-[230px]",
    tiles: [
      { grow: 1, variant: "zoom" },
      { grow: 1.3, variant: "fade" },
    ],
  },
];

const isLandscape = (p: JobPhoto) => p.width > p.height;

const SLOTS = COLUMNS.flatMap((c) => c.tiles);

interface Deck {
  /** Photo currently on each tile. */
  shown: JobPhoto[];
  /** Photos waiting off-screen. Swapped-out photos rejoin at the back. */
  queue: JobPhoto[];
}

/** Landscape shots take the wide slots first; everything else fills in order. */
function deal(photos: JobPhoto[]): Deck {
  const remaining = [...photos];
  const shown: (JobPhoto | undefined)[] = SLOTS.map(() => undefined);
  SLOTS.forEach((slot, i) => {
    if (!slot.wide) return;
    const at = remaining.findIndex(isLandscape);
    if (at >= 0) shown[i] = remaining.splice(at, 1)[0];
  });
  SLOTS.forEach((_, i) => {
    if (!shown[i] && remaining.length) shown[i] = remaining.shift();
  });
  return { shown: shown.filter((p): p is JobPhoto => !!p), queue: remaining };
}

/** Swap the photo on one tile for the next one in the queue. */
function swap(deck: Deck, slot: number): Deck {
  if (deck.queue.length === 0 || slot >= deck.shown.length) return deck;
  const wantsWide = !!SLOTS[slot].wide;
  const preferred = deck.queue.findIndex((p) => isLandscape(p) === wantsWide);
  const at = preferred >= 0 ? preferred : 0;
  const next = deck.queue[at];
  const queue = [...deck.queue.slice(0, at), ...deck.queue.slice(at + 1), deck.shown[slot]];
  const shown = deck.shown.map((p, i) => (i === slot ? next : p));
  return { shown, queue };
}

const ENTER: Record<Variant, { opacity: number; scale?: number; x?: string }> = {
  fade: { opacity: 0 },
  zoom: { opacity: 0, scale: 1.12 },
  slide: { opacity: 0, x: "8%" },
};
const REST = { opacity: 1, scale: 1, x: "0%" };

function ShuffleTile({ photo, variant, reduce }: { photo: JobPhoto; variant: Variant; reduce: boolean }) {
  return (
    <div className="relative h-full min-h-0 overflow-hidden rounded-xl sm:rounded-2xl bg-slate-200">
      <AnimatePresence initial={false}>
        <motion.div
          key={photo.src}
          className="absolute inset-0"
          initial={reduce ? false : ENTER[variant]}
          animate={REST}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: reduce ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 640px) 390px, 72vw"
            className="object-cover"
            draggable={false}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 to-transparent p-2.5 pt-8 sm:p-3 sm:pt-10">
            <p className="text-[11px] sm:text-xs font-extrabold leading-tight text-white">
              <span className="mr-1.5 hidden sm:inline-block rounded-full bg-white/20 px-1.5 py-px text-[8px] uppercase tracking-widest backdrop-blur-sm">
                {photo.tag}
              </span>
              {photo.title}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function WorkMosaic({ photos, total }: { photos: JobPhoto[]; total: number }) {
  const reduce = useReducedMotion() ?? false;
  const trackRef = useRef<HTMLDivElement>(null);
  const inView = useInView(trackRef, { amount: 0.25 });
  const [tabVisible, setTabVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [edge, setEdge] = useState({ start: true, end: false });
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false });

  const [deck, dispatch] = useReducer(
    (d: Deck, slot: number) => swap(d, slot),
    photos,
    (p: JobPhoto[]) => deal(p),
  );
  const everInView = useInView(trackRef, { once: true });

  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: reduce ? "auto" : "smooth" });
  };

  // Mouse drag-to-scroll. Touch and pen use native scrolling, which already has momentum.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = trackRef.current!;
    drag.current = { active: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false };
    el.style.scrollSnapType = "none";
    el.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 4) d.moved = true;
    trackRef.current!.scrollLeft = d.startLeft - dx;
  };
  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    const el = trackRef.current!;
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    el.style.scrollSnapType = "";
  };

  const running = inView && tabVisible && !reduce;

  // Each tile swaps on its own clock so they never tick together.
  useEffect(() => {
    if (!running) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const clocks: ReturnType<typeof setInterval>[] = [];
    SLOTS.forEach((_, slot) => {
      const every = 3800 + ((slot * 1237) % 3100);
      const first = 900 + ((slot * 811) % 2600);
      timers.push(
        setTimeout(() => {
          dispatch(slot);
          clocks.push(setInterval(() => dispatch(slot), every));
        }, first),
      );
    });
    return () => {
      timers.forEach(clearTimeout);
      clocks.forEach(clearInterval);
    };
  }, [running]);

  return (
    <div className="relative">
      <div
        ref={trackRef}
        role="region"
        aria-label="Photo strip: scroll sideways to see more of our work"
        tabIndex={0}
        onScroll={() => {
          setScrolled(true);
          updateEdges();
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        className="flex gap-2.5 sm:gap-4 overflow-x-auto overscroll-x-contain snap-x snap-proximity pb-1 px-4 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))] scroll-px-4 sm:scroll-px-6 cursor-grab active:cursor-grabbing select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-500 h-[340px] sm:h-[440px]"
      >
        {(() => {
          let tileIndex = 0;
          return COLUMNS.map((col, ci) => (
            <div key={ci} className={`${col.width} shrink-0 snap-start flex flex-col gap-2.5 sm:gap-4`}>
              {col.tiles.map((tile) => {
                const photo = deck.shown[tileIndex++];
                if (!photo) return null;
                return (
                  <div key={tileIndex} className="min-h-0" style={{ flex: `${tile.grow} 1 0%` }}>
                    <ShuffleTile photo={photo} variant={tile.variant} reduce={reduce} />
                  </div>
                );
              })}
            </div>
          ));
        })()}

        {/* Final tile: the way into the full gallery */}
        <Link
          href="/gallery"
          className="group shrink-0 snap-start w-[46vw] sm:w-[250px] rounded-xl sm:rounded-2xl bg-sky-900 text-white p-5 flex flex-col justify-between overflow-hidden relative focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          draggable={false}
        >
          <span className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-sky-700/50 transition-transform duration-700 group-hover:scale-125" aria-hidden="true" />
          <Images className="relative h-7 w-7 text-sky-300" aria-hidden="true" focusable="false" />
          <span className="relative">
            <span className="block text-2xl font-extrabold leading-tight">
              See all {total} photos
            </span>
            <span className="mt-2 block text-xs text-sky-200 leading-snug">
              Kitchens, bathrooms, ovens, carpets &amp; more. Filter by room.
            </span>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-extrabold text-sky-900 transition-transform group-hover:translate-x-0.5">
              Open gallery <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" focusable="false" />
            </span>
          </span>
        </Link>
        <div className="shrink-0 w-px sm:w-2" aria-hidden="true" />

        {/* Warm the cache for photos waiting in the queue so swaps never pop in */}
        {everInView && (
          <div className="absolute h-0 w-0 overflow-hidden opacity-0" aria-hidden="true">
            {deck.queue.map((p) => (
              <Image key={p.src} src={p.src} alt="" width={p.width} height={p.height} sizes="(min-width: 640px) 390px, 72vw" loading="eager" />
            ))}
          </div>
        )}
      </div>

      {/* Edge fades */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-[#fffdf6] to-transparent transition-opacity duration-300 ${edge.start ? "opacity-0" : "opacity-100"}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-[#fffdf6] to-transparent transition-opacity duration-300 ${edge.end ? "opacity-0" : "opacity-100"}`}
      />

      {/* Desktop arrows */}
      <button
        type="button"
        onClick={() => scrollByPage(-1)}
        disabled={edge.start}
        aria-label="Scroll photos left"
        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-lg ring-1 ring-slate-200 transition hover:bg-white hover:scale-105 active:scale-95 disabled:pointer-events-none disabled:opacity-0 focus-visible:outline-2 focus-visible:outline-sky-500"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => scrollByPage(1)}
        disabled={edge.end}
        aria-label="Scroll photos right"
        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-lg ring-1 ring-slate-200 transition hover:bg-white hover:scale-105 active:scale-95 disabled:pointer-events-none disabled:opacity-0 focus-visible:outline-2 focus-visible:outline-sky-500"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Swipe hint, gone after the first scroll */}
      <AnimatePresence>
        {!scrolled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.8 }}
            className="pointer-events-none absolute bottom-3 right-4 sm:right-20 z-20 flex items-center gap-1.5 rounded-full bg-slate-950/70 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm"
          >
            <span className="sm:hidden">Swipe</span>
            <span className="hidden sm:inline">Drag or scroll</span>
            <motion.span
              animate={reduce ? undefined : { x: [0, 5, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
