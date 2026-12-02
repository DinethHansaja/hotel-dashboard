import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { toImageSrc } from "@/lib/commercialData";
import {
  HeroContentItem,
  ImageMaskReveal,
  ParallaxFrame,
} from "@/components/motion/MotionPrimitives";

export default function HeroSection({ heroImage }: { heroImage?: string | null }) {
  const safeHeroImage = toImageSrc(heroImage);

  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-[#c79a45]/20 bg-[#0b1420] px-6 py-14 text-white shadow-xl md:px-12 md:py-20 lg:px-16 lg:py-24">
      {safeHeroImage && (
        <ImageMaskReveal className="absolute inset-0 -z-20">
          <ParallaxFrame offset={20} className="h-full w-full">
            <Image
              src={safeHeroImage}
              alt=""
              aria-hidden="true"
              fill
              priority
              sizes="(max-width: 1500px) 100vw, 1500px"
              className="scale-105 object-cover"
            />
          </ParallaxFrame>
        </ImageMaskReveal>
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b1420]/90 via-[#0b1420]/75 to-[#0b1420]/45" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#0b1420]/70 to-transparent" />

      <div className="relative max-w-4xl">
        <HeroContentItem delay={0.04}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#c79a45]/40 bg-[#0c1725]/70 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c79a45]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e5d2b1]">
              Colombo, Sri Lanka
            </span>
          </div>
        </HeroContentItem>

        <HeroContentItem delay={0.12}>
          <h1 className="editorial-title max-w-3xl text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            Find your next place to eat, stay, or celebrate.
          </h1>
        </HeroContentItem>

        <HeroContentItem delay={0.2}>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200/95 md:text-lg">
            Compare hotel buffets, discover restaurants and cafés, contact hotels about events, and read guest reviews in one curated local guide.
          </p>
        </HeroContentItem>

        <HeroContentItem delay={0.28}>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/buffet"
              className="ui-button inline-flex items-center justify-center gap-2 bg-[#c79a45] px-6 py-3.5 text-sm font-semibold text-[#0b1420] shadow-md transition hover:bg-[#d2a64d]"
            >
              Browse buffets
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/restaurants"
              className="ui-button inline-flex items-center justify-center border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-[#c79a45] hover:bg-white/10"
            >
              Explore restaurants
            </Link>
          </div>
        </HeroContentItem>

        <HeroContentItem delay={0.34}>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-sm text-slate-300">
            <Link href="/hotels" className="transition hover:text-[#e5d2b1]">Hotels</Link>
            <Link href="/cafes" className="transition hover:text-[#e5d2b1]">Cafés</Link>
            <Link href="/events" className="transition hover:text-[#e5d2b1]">Events &amp; weddings</Link>
            <Link href="/reviews" className="transition hover:text-[#e5d2b1]">Guest reviews</Link>
          </div>
        </HeroContentItem>
      </div>
    </section>
  );
}
