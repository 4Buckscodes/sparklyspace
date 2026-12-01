"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { JobPhoto } from "@/lib/images";

const ALL = "All";

export default function GalleryGrid({ photos, tags }: { photos: JobPhoto[]; tags: string[] }) {
  const reduce = useReducedMotion() ?? false;
  const [filter, setFilter] = useState(ALL);
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const visible = filter === ALL ? photos : photos.filter((p) => p.tag === filter);
  const count = (t: string) => (t === ALL ? photos.length : photos.filter((p) => p.tag === t).length);

  const step = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const trigger = lastFocus.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      trigger?.focus();
    };
  }, [open === null, step]); // eslint-disable-line react-hooks/exhaustive-deps

  const current = open === null ? null : visible[open];

  return (
    <>
      {/* Filter chips: swipeable on a phone */}
      <div className="sticky top-16 z-30 -mx-4 sm:mx-0 bg-[#fffdf6]/90 backdrop-blur-md py-3 mb-6 sm:mb-8 border-b border-slate-100 sm:border-0 sm:rounded-2xl">
        <div
          role="group"
          aria-label="Filter photos by room or service"
          className="flex gap-2 overflow-x-auto px-4 sm:px-0 sm:flex-wrap sm:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {[ALL, ...tags].map((t) => {
            const active = t === filter;
            return (
              <button
                key={t}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setFilter(t);
                  setOpen(null);
                }}
                className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-bold min-h-[40px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
                  active ? "text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-sky-300 hover:text-sky-700"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gallery-chip"
                    className="absolute inset-0 rounded-full bg-sky-600"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">
                  {t} <span className={active ? "text-sky-200" : "text-slate-400"}>{count(t)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout={!reduce} className="columns-2 md:columns-3 lg:columns-4 gap-2.5 sm:gap-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((photo, i) => (
            <motion.figure
              key={photo.src}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.94, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.94 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: reduce ? 0 : (i % 4) * 0.05 }}
              className="mb-2.5 sm:mb-4 break-inside-avoid"
            >
              <button
                type="button"
                onClick={(e) => {
                  lastFocus.current = e.currentTarget;
                  setOpen(i);
                }}
                aria-label={`Open photo: ${photo.title}`}
                className="group relative block w-full overflow-hidden rounded-xl sm:rounded-2xl bg-slate-200 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="w-full h-auto transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.05]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent p-2.5 pt-10 sm:p-4 sm:pt-12 sm:translate-y-2 sm:opacity-0 transition duration-300 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <span className="block text-[11px] sm:text-sm font-extrabold text-white leading-tight">{photo.title}</span>
                  <span className="hidden sm:block mt-0.5 text-xs text-slate-200 leading-snug">{photo.detail}</span>
                </span>
              </button>
            </motion.figure>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            className="fixed inset-0 z-[70] flex flex-col bg-slate-950/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(null)}
          >
            <div className="flex items-center justify-between p-3 sm:p-5 text-white" onClick={(e) => e.stopPropagation()}>
              <p className="text-xs font-bold text-slate-300 tabular-nums">
                {(open ?? 0) + 1} / {visible.length}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(null)}
                aria-label="Close photo"
                className="h-11 w-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex-1 min-h-0 flex items-center justify-center px-2 sm:px-16">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.src}
                  className="relative h-full w-full max-w-3xl touch-pan-y"
                  initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22 }}
                  drag={reduce ? false : "x"}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -70 || info.velocity.x < -500) step(1);
                    else if (info.offset.x > 70 || info.velocity.x > 500) step(-1);
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="(min-width: 768px) 768px, 100vw"
                    className="object-contain pointer-events-none"
                    priority
                  />
                </motion.div>
              </AnimatePresence>

              {visible.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      step(-1);
                    }}
                    aria-label="Previous photo"
                    className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      step(1);
                    }}
                    aria-label="Next photo"
                    className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <ChevronRight className="h-6 w-6" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 pb-6 sm:p-6 text-center text-white" onClick={(e) => e.stopPropagation()}>
              <p className="text-base font-extrabold">{current.title}</p>
              <p className="mt-1 text-sm text-slate-300 max-w-xl mx-auto">{current.detail}</p>
              <p className="mt-2 text-[11px] text-slate-500 sm:hidden">Swipe to see more</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
