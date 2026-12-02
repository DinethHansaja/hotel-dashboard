import type { Metadata } from "next";
import Link from "next/link";
import { BadgePercent } from "lucide-react";
import PageHero from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Offers | Colombo Dining & Events Guide",
  description: "Current dining and hotel promotions in Colombo.",
};

export default function OffersPage() {
  return (
    <main className="min-h-screen bg-[#f8f6f1] text-[#0b1420]">
      <PageHero
        breadcrumbs={[{ label: "Offers" }]}
        eyebrow="Offers & promotions"
        title="Current Offers"
        description="Verified dining, buffet, and hotel promotions in Colombo will appear here when available."
      />

      <div className="page-container px-5 py-10 md:px-8">
        <Reveal>
          <section className="rounded-3xl border border-slate-200 bg-white p-8 text-center surface-card shadow-sm md:p-14">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#c79a45]/10 text-[#8b682b]">
              <BadgePercent className="h-6 w-6" />
            </span>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#8b682b]">
              Offers &amp; promotions
            </p>
            <h2 className="editorial-title mt-2 text-2xl font-semibold md:text-3xl">
              No current offers listed
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-500">
              There are no sourced promotions to display right now. When an offer is available, its terms and validity dates will be shown with it.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/buffet" className="ui-button ui-button-primary inline-flex items-center px-5 py-3 text-sm text-white">
                Explore buffet guide
              </Link>
              <Link href="/hotels" className="ui-button ui-button-secondary inline-flex items-center px-5 py-3 text-sm">
                Browse hotels
              </Link>
            </div>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
