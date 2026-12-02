import type { Metadata } from "next";
import Image from "next/image";
import { getHotelsListing } from "@/lib/queries";
import Link from "next/link";
import {
  Star,
  MapPin,
  UtensilsCrossed,
  ArrowRight,
} from "lucide-react";
import SaveHotelButton from "@/components/hotels/SaveHotelButton";
import RetryHotelsButton from "@/components/hotels/RetryHotelsButton";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { toExternalUrl, toImageSrc } from "@/lib/commercialData";
import { HeroContentItem, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Hotels | Colombo Dining & Events Guide",
  description: "Explore hotels, restaurants and buffet dining experiences across Colombo.",
};

export default async function HotelsPage() {
  const { hotels, error } = await getHotelsListing();

  // Handle Supabase errors
  if (error) {
    console.error("Unable to load hotel listings:", error);

    return (
      <main className="min-h-screen bg-slate-50 px-6 py-8">
        <div className="mx-auto max-w-[1500px]">
          <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
            <h2 className="font-semibold">
              Unable to load hotels
            </h2>

            <p className="mt-2 text-sm">Hotel listings could not be loaded. Please try again.</p>
            <RetryHotelsButton />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* =========================
          PAGE HEADER
      ========================== */}
      <section className="border-b border-slate-200 bg-white">
        <HeroContentItem className="mx-auto max-w-[1500px] px-6 py-10 md:px-8">
          <Breadcrumbs items={[{ label: "Hotels" }]} />
          <p className="text-sm font-semibold text-[#8b682b]">
            Colombo Hotels
          </p>

          <h1 className="page-title mt-2">
            Explore Hotels
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 md:text-base">
            Explore hotels, restaurants and buffet dining
            experiences across Colombo.
          </p>

          {/* Hotel Count */}
          <div className="mt-5 inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 py-2">
            <span className="text-lg font-bold text-slate-900">
              {hotels?.length ?? 0}
            </span>

            <span className="ml-2 text-sm text-slate-500">
              hotels available
            </span>
          </div>
        </HeroContentItem>
      </section>

      {/* =========================
          HOTEL GRID
      ========================== */}
      <section className="mx-auto max-w-[1500px] px-6 py-8 md:px-8">
        {hotels && hotels.length > 0 ? (
          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {hotels.map((hotel) => (
              <StaggerItem key={hotel.hotel_id}>
              <article
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white surface-card card-interactive shadow-sm"
              >
                {/* =========================
                    HOTEL IMAGE
                ========================== */}
                <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                  {toImageSrc(hotel.image_url) ? (
                    <Image
                      src={toImageSrc(hotel.image_url)!}
                      alt={hotel.hotel_name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-slate-400">
                      No hotel image available
                    </div>
                  )}

                </div>

                {/* =========================
                    HOTEL CONTENT
                ========================== */}
                <div className="p-5">
                  {/* Hotel Name */}
                  <h2 className="line-clamp-2 text-xl font-bold text-slate-900">
                    {hotel.hotel_name}
                  </h2>

                  {/* Restaurant */}
                  {hotel.restaurant_name && (
                    <div className="mt-2 flex items-start gap-2 text-sm text-slate-500">
                      <UtensilsCrossed className="mt-0.5 h-4 w-4 shrink-0 text-[#c79a45]" />

                      <span className="line-clamp-2">
                        {hotel.restaurant_name}
                      </span>
                    </div>
                  )}

                  {/* Location */}
                  {(hotel.location || hotel.address) && <div className="mt-3 flex items-start gap-2 text-sm text-slate-500"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c79a45]" /><span className="line-clamp-2">{hotel.location || hotel.address}</span></div>}

                  {/* Rating + Price */}
                  <div className="mt-4 flex items-center justify-between">
                    {/* Rating */}
                    <div className="flex items-center gap-2">
                      {hotel.Rating !== null && hotel.Rating !== undefined && <Star className="h-4 w-4 fill-[#c79a45] text-[#c79a45]" />}
                      <span className="text-sm font-semibold text-slate-800" aria-label={hotel.Rating != null ? `Listed hotel rating ${Number(hotel.Rating).toFixed(1)}` : undefined}>
                        {hotel.Rating !== null &&
                        hotel.Rating !== undefined
                          ? Number(hotel.Rating).toFixed(1)
                          : "Rating not listed"}
                      </span>
                    </div>

                    {/* Price */}
                  </div>
                  {toExternalUrl(hotel.google_review_url) && <a href={toExternalUrl(hotel.google_review_url)!} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#8b682b] hover:underline">Google Reviews <ArrowRight className="h-3 w-3" /></a>}

                  {/* View Hotel Button */}
                  <div className="mt-5 flex gap-2">
                  <Link
                    href={`/hotels/${hotel.hotel_id}`}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    View Hotel

                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <SaveHotelButton hotelId={hotel.hotel_id} hotelName={hotel.hotel_name} />
                  </div>
                </div>
              </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        ) : (
          /* =========================
             NO HOTELS
          ========================== */
          <div className="rounded-2xl border border-slate-200 bg-white surface-card p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">
              No hotels available
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              There are currently no hotels available to display.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
