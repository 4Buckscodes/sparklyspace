import React from "react";
import Link from "next/link";
import { Camera, ArrowRight } from "lucide-react";
import type { JobPhoto } from "@/lib/images";
import WorkMosaic from "./WorkMosaic";
import { Reveal } from "@/components/motion/Reveal";

interface WorkGalleryProps {
  /** Photos the strip deals across its tiles (before/after frames have their own section). */
  photos: JobPhoto[];
  /** Size of the full gallery, shown on the "View all" buttons. */
  total?: number;
  heading?: string;
  subheading?: string;
}

/**
 * Second proof layer: real job photography, kept compact on the homepage.
 *
 * A swipeable strip of mixed-size tiles that quietly shuffle between photos
 * shows there is a lot of work to see without taking over the page. The full,
 * uncropped set lives at /gallery.
 */
export default function WorkGallery({
  photos,
  total = photos.length,
  heading = "Real jobs. Real results.",
  subheading = "Photographed on our own cleans across Bournemouth, Poole and Christchurch. No stock photos.",
}: WorkGalleryProps) {
  if (photos.length === 0) return null;

  return (
    <section
      id="our-work"
      aria-labelledby="our-work-heading"
      className="bg-[#fffdf6] py-8 sm:py-14 scroll-mt-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5 sm:mb-8">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 border border-sky-200">
              <Camera className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" focusable="false" />
              <span>Our Standard</span>
            </span>
            <h2
              id="our-work-heading"
              className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900"
            >
              {heading}
            </h2>
            <p className="mt-2 text-slate-500 text-sm sm:text-base leading-relaxed">{subheading}</p>
          </div>
          <Link
            href="/gallery"
            className="group inline-flex items-center justify-center gap-1.5 self-start sm:self-auto rounded-full bg-sky-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-sky-200 transition hover:bg-sky-700 active:scale-95 min-h-[44px] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            <span>View all {total} photos</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" focusable="false" />
          </Link>
        </Reveal>
      </div>

      <Reveal distance={32} delay={0.1}>
        <WorkMosaic photos={photos} total={total} />
      </Reveal>
    </section>
  );
}
