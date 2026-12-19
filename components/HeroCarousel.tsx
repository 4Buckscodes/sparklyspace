"use client";

import React, { useState } from "react";
import Image from "next/image";
import { heroSlides } from "@/lib/images";

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slide = heroSlides[currentIndex];

  return (
    <div
      className="absolute inset-0 h-full w-full select-none overflow-hidden bg-sky-950"
      role="region"
      aria-roledescription="carousel"
      aria-label="Cleaning work photographs"
    >
      <Image
        key={slide.src}
        src={slide.src}
        alt={slide.alt}
        fill
        priority={currentIndex === 0}
        fetchPriority={currentIndex === 0 ? "high" : "auto"}
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-10 h-1/3 bg-gradient-to-t from-slate-900/45 to-transparent" />
      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-3" aria-label="Choose a cleaning photograph">
        {heroSlides.map((item, index) => (
          <button
            key={item.src}
            type="button"
            aria-label={`Show photo ${index + 1} of ${heroSlides.length}: ${item.alt}`}
            aria-pressed={currentIndex === index}
            onClick={() => setCurrentIndex(index)}
            className={`min-h-11 min-w-11 rounded-full p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
          >
            <span aria-hidden="true" className={`block h-2.5 rounded-full transition-colors ${currentIndex === index ? "w-8 bg-sky-300" : "w-2.5 bg-white/80"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
