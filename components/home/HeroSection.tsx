import Image from "next/image";
import Link from "next/link";
import { toImageSrc } from "@/lib/commercialData";
import { HeroBackdrop, HeroContentItem } from "@/components/motion/MotionPrimitives";

export default function HeroSection({ heroImage }: { heroImage?: string | null }) {
  const safeHeroImage = toImageSrc(heroImage);

  return (
    <section className="relative isolate overflow-hidden rounded-3xl bg-[#0b1420] px-6 py-12 text-white md:px-12 md:py-16 lg:px-16 lg:py-20">
      {safeHeroImage && (
        <HeroBackdrop className="absolute inset-0 -z-20">
          <Image
            src={safeHeroImage}
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="(max-width: 1500px) 100vw, 1500px"
            className="object-cover"
          />
        </HeroBackdrop>
      )}
      <div className="absolute inset-0 -z-10 bg-[#0b1420]/75" />

      <div className="relative max-w-4xl">
        <HeroContentItem delay={0.04}>
          <div className="mb-5 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1.5 backdrop-blur-sm">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#e5d2b1]">
              Colombo, Sri Lanka
            </span>
          </div>
        </HeroContentItem>

        <HeroContentItem delay={0.12}>
          <h1 className="editorial-title max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Find your next place to eat, stay, or celebrate.
          </h1>
        </HeroContentItem>

        <HeroContentItem delay={0.2}>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200 md:text-lg">
            Compare hotel buffets, discover restaurants and cafés, contact hotels about events, and read guest reviews in one local guide.
          </p>
        </HeroContentItem>

        <HeroContentItem delay={0.28}>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/buffet"
              className="ui-button inline-flex items-center justify-center bg-[#c79a45] px-6 py-3.5 text-sm font-semibold text-[#0b1420] shadow-sm transition hover:bg-[#a97f36] hover:shadow-md"
            >
              Browse buffets
            </Link>
            <Link
              href="/restaurants"
              className="ui-button inline-flex items-center justify-center border border-white/50 bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Explore restaurants
            </Link>
          </div>
        </HeroContentItem>

        <HeroContentItem delay={0.34}>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
            <Link href="/hotels" className="transition hover:text-white">Hotels</Link>
            <Link href="/cafes" className="transition hover:text-white">Cafés</Link>
            <Link href="/events" className="transition hover:text-white">Events &amp; weddings</Link>
            <Link href="/reviews" className="transition hover:text-white">Guest reviews</Link>
          </div>
        </HeroContentItem>
      </div>
    </section>
  );
}
