import React from "react";
import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";
import type { Metadata } from "next";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { Reveal } from "@/components/motion/Reveal";
import { composeGallery } from "@/lib/images";
import { getApprovedPhotos } from "@/lib/job-photos";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Gallery: Our Cleaning Work",
  description:
    "Real photos from Sparkly Space cleans across Bournemouth, Poole and Christchurch: kitchens, bathrooms, ovens, carpets, offices and before-and-after results.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const gallery = composeGallery(await getApprovedPhotos());
  const galleryJsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Sparkly Space cleaning gallery",
    url: "https://sparklyspace.co.uk/gallery",
    image: gallery.photos.map((p) => ({
      "@type": "ImageObject",
      contentUrl: p.src.startsWith("http") ? p.src : `https://sparklyspace.co.uk${p.src}`,
      description: p.alt,
      name: p.title,
    })),
  };

  return (
    <div className="bg-[#fffdf6] min-h-screen py-10 sm:py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-100 text-sky-800 border border-sky-200">
            <Camera className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" focusable="false" />
            <span>Gallery</span>
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">Our work, up close</h1>
          <p className="mt-3 text-slate-500 text-sm sm:text-base leading-relaxed">
            Every photo here was taken on one of our own cleans. Tap any photo to see it full size.
          </p>
        </Reveal>

        <GalleryGrid photos={gallery.photos} tags={gallery.tags} />

        <Reveal className="mt-12 sm:mt-16 rounded-3xl bg-sky-900 px-6 py-10 text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Want results like these at your place?</h2>
          <p className="mt-2 text-sm text-sky-200">Request a quote in under two minutes.</p>
          <Link
            href="/book"
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-3.5 text-sm font-extrabold text-sky-900 transition hover:scale-[1.02] active:scale-[0.98] min-h-[48px]"
          >
            Request a Quote <ArrowRight className="h-4 w-4" aria-hidden="true" focusable="false" />
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
