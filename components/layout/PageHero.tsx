import type { ReactNode } from "react";
import Breadcrumbs, { type BreadcrumbItem } from "@/components/layout/Breadcrumbs";
import { HeroContentItem } from "@/components/motion/MotionPrimitives";

export default function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  description,
  note,
  rightSlot,
  tone = "light",
}: {
  breadcrumbs?: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  note?: string;
  rightSlot?: ReactNode;
  tone?: "light" | "dark";
}) {
  if (tone === "dark") {
    return (
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0b1420] text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#c79a45]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-[#1a314d]/40 blur-3xl" />
        <HeroContentItem className="page-container relative px-5 py-10 md:px-8 md:py-14">
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d2a64d]">
                {eyebrow}
              </p>
              <h1 className="editorial-title mt-3 text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
                {title}
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
                {description}
              </p>
              {note && <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-400">{note}</p>}
            </div>
            {rightSlot && <div className="shrink-0">{rightSlot}</div>}
          </div>
        </HeroContentItem>
      </section>
    );
  }

  return (
    <section className="border-b border-slate-200 bg-white">
      <HeroContentItem className="page-container px-5 py-8 md:px-8 md:py-11">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#c79a45]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b682b]">
                {eyebrow}
              </p>
            </div>
            <h1 className="editorial-title mt-2.5 text-3xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem]">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 md:text-base">
              {description}
            </p>
            {note && <p className="mt-2 max-w-2xl text-xs leading-5 text-slate-400">{note}</p>}
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </HeroContentItem>
    </section>
  );
}
