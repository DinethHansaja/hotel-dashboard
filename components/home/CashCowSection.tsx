import Image from "next/image";
import Link from "next/link";
import { ArrowRight, UtensilsCrossed } from "lucide-react";
import { toImageSrc } from "@/lib/commercialData";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";

type CashCowHotel = {
  hotel_id: number;
  hotel_name: string;
  restaurant_name?: string | null;
  image_url?: string | null;
  cash_cow_dish?: string | null;
  cash_cow_description?: string | null;
};

type CashCowSectionProps = {
  hotels: CashCowHotel[];
};

export default function CashCowSection({
  hotels,
}: CashCowSectionProps) {
  const cashCowHotels = hotels.filter(
    (hotel) =>
      hotel.cash_cow_dish &&
      hotel.cash_cow_dish.trim() !== ""
  );

  if (cashCowHotels.length === 0) {
    return null;
  }

  return (
    <section className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
      {/* Section Header */}
      <Reveal className="mb-7 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#8b682b]">
            From hotel listings
          </p>

          <h2 className="section-title mt-1">
            Hotel dining highlights
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 md:text-base">
            Explore dining highlights listed by hotels.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5">
          <UtensilsCrossed
            size={18}
            className="text-[#c79a45]"
          />

          <span className="text-sm font-semibold text-slate-700">
            {cashCowHotels.length} featured
          </span>
        </div>
      </Reveal>

      {/* CashCow Cards */}
      <StaggerGrid className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {cashCowHotels.slice(0, 6).map((hotel) => (
          <StaggerItem key={hotel.hotel_id}>
          <article
            className="group h-full overflow-hidden rounded-[20px] border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden bg-slate-100">
              {toImageSrc(hotel.image_url) ? (
                <Image
                  src={toImageSrc(hotel.image_url)!}
                  alt={hotel.hotel_name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-slate-400">
                  No image available
                </div>
              )}

              <div className="ui-badge absolute left-4 top-4 bg-white/95">
                Hotel highlight
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {hotel.restaurant_name || "Restaurant"}
              </p>

              <h3 className="mt-1 line-clamp-1 text-lg font-bold text-slate-900">
                {hotel.hotel_name}
              </h3>

              <div className="mt-4 rounded-2xl bg-[#f3eee4] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#8b682b]">
                  Featured dish
                </p>

                <p className="mt-1 text-base font-bold text-slate-900">
                  {hotel.cash_cow_dish}
                </p>

                {hotel.cash_cow_description && (
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                    {hotel.cash_cow_description}
                  </p>
                )}
              </div>

              {/* View Hotel */}
              <Link
                href={`/hotels/${hotel.hotel_id}`}
                className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#c79a45] hover:text-[#8b682b]"
              >
                <span>View Hotel</span>

                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </article>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
