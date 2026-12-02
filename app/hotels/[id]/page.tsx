import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { getHotelDetails } from "@/lib/queries";
import FavoriteDishForm from "@/components/hotels/FavoriteDishForm";
import SaveHotelButton from "@/components/hotels/SaveHotelButton";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { HeroContentItem, ImageMaskReveal, Reveal } from "@/components/motion/MotionPrimitives";
import type { FavoriteDish } from "@/types/database";
import { formatDataDate, toExternalUrl, toImageSrc } from "@/lib/commercialData";

export const revalidate = 300;

import {
  Star,
  MapPin,
  Phone,
  Globe,
  UtensilsCrossed,
  CalendarDays,
  Clock3,
  Info,
  CheckCircle2,
} from "lucide-react";

type HotelPageProps = {
  params: Promise<{
    id: string;
  }>;
};



export async function generateMetadata({
  params,
}: HotelPageProps): Promise<Metadata> {
  const { id } = await params;
  const hotelId = Number(id);
  if (Number.isNaN(hotelId)) {
    return { title: "Hotel Details | Colombo Dining & Events Guide" };
  }
  const { hotel } = await getHotelDetails(hotelId);
  if (!hotel) {
    return { title: "Hotel Not Found | Colombo Dining & Events Guide" };
  }
  return {
    title: `${hotel.hotel_name} | Colombo Dining & Events Guide`,
    description:
      hotel.description?.slice(0, 155) ||
      `Explore dining, buffet schedules and details for ${hotel.hotel_name} in Colombo.`,
  };
}

export default async function HotelDetailsPage({
  params,
}: HotelPageProps) {
  const { id } = await params;

  const hotelId = Number(id);

  // ------------------------------------------------------------
  // INVALID HOTEL ID
  // ------------------------------------------------------------

  if (Number.isNaN(hotelId)) {
    notFound();
  }

  const { hotel, hotelError, schedules, features, favoriteDishes } =
    await getHotelDetails(hotelId);

  // ------------------------------------------------------------
  // HOTEL NOT FOUND
  // ------------------------------------------------------------

  if (hotelError || !hotel) {
    notFound();
  }

  // ------------------------------------------------------------
  // SEPARATE NORMAL FEATURES FROM HOTEL NOTES
  // ------------------------------------------------------------

  const hotelFeatures =
    features?.filter(
      (feature) => feature.feature_name !== "Hotel Note"
    ) ?? [];

  const featureNotes =
    features?.filter(
      (feature) => feature.feature_name === "Hotel Note"
    ) ?? [];

  // ------------------------------------------------------------
  // FORMAT RATING
  // ------------------------------------------------------------

  const rating =
    hotel.Rating !== null &&
    hotel.Rating !== undefined
      ? Number(hotel.Rating).toFixed(1)
      : "N/A";

  // ------------------------------------------------------------
  // CUSTOMER FAVORITE DISHES
  // ------------------------------------------------------------

  const customerFavorites: FavoriteDish[] =
    (favoriteDishes as FavoriteDish[] | null) ?? [];
  const websiteUrl = toExternalUrl(hotel.website);
  const googleReviewUrl = toExternalUrl(hotel.google_review_url);
  const mapQuery = hotel.latitude != null && hotel.longitude != null
    ? `${hotel.latitude},${hotel.longitude}`
    : hotel.address || hotel.location || hotel.hotel_name;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">

      {/* ========================================================
          BACK BUTTON
      ========================================================= */}

      <div className="px-6 pt-6">
        <Breadcrumbs items={[{ label: "Hotels", href: "/hotels" }, { label: hotel.hotel_name }]} />
      </div>

      {/* ========================================================
          HERO SECTION
      ========================================================= */}

      <section className="mx-6 mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white surface-card shadow-sm">

        <div className="relative h-64 w-full overflow-hidden sm:h-[360px]">

          {toImageSrc(hotel.image_url) ? (
            <ImageMaskReveal className="absolute inset-0">
              <Image
                src={toImageSrc(hotel.image_url)!}
                alt={hotel.hotel_name}
                fill
                priority
                sizes="(max-width: 1500px) 100vw, 1500px"
                className="object-cover"
              />
            </ImageMaskReveal>
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400">
              No hotel image available
            </div>
          )}

          {/* Image overlay */}

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

          {/* Hotel name */}

          <HeroContentItem delay={0.1} className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-5 text-white sm:p-8">

            <div className="min-w-0">
            <h1 className="page-title text-white">
              {hotel.hotel_name}
            </h1>

            {hotel.restaurant_name && (
              <p className="mt-2 flex items-center gap-2 text-white/90">
                <UtensilsCrossed className="h-4 w-4" />
                {hotel.restaurant_name}
              </p>
            )}
            </div>
            <SaveHotelButton hotelId={hotel.hotel_id} hotelName={hotel.hotel_name} />

          </HeroContentItem>
        </div>

        {/* ======================================================
            HOTEL SUMMARY
        ======================================================= */}

        <div className="grid gap-6 p-6 md:grid-cols-2 lg:grid-cols-4">

          {/* Rating */}

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c79a45]/10">
              <Star className="h-5 w-5 fill-[#c79a45] text-[#c79a45]" />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Listed hotel rating
              </p>

              <p className="font-semibold text-slate-900">
                {rating}
              </p>
              {formatDataDate(hotel.rate_verified_at) && <p className="text-xs text-slate-500">Rating information last checked {formatDataDate(hotel.rate_verified_at)}</p>}
              {googleReviewUrl && <a href={googleReviewUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#8b682b] hover:underline">Google Reviews <Globe className="h-3 w-3" /></a>}
            </div>

          </div>

          {/* Location */}

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c79a45]/10">
              <MapPin className="h-5 w-5 text-[#c79a45]" />
            </div>

            <div className="min-w-0">

              <p className="text-sm text-slate-500">
                Location
              </p>

              <p className="truncate font-semibold text-slate-900">
                {hotel.location || "Colombo"}
              </p>
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#8b682b] hover:underline"><MapPin className="h-3 w-3" />Google Maps</a>

            </div>

          </div>

          {/* Telephone */}

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c79a45]/10">
              <Phone className="h-5 w-5 text-[#c79a45]" />
            </div>

            <div className="min-w-0">

              <p className="text-sm text-slate-500">
                Telephone
              </p>

              {hotel.contact_number?.trim() ? <a href={`tel:${hotel.contact_number.trim()}`} className="block truncate font-semibold text-[#8b682b] hover:underline">{hotel.contact_number.trim()}</a> : <p className="font-semibold text-slate-900">Not available</p>}

            </div>

          </div>

          {/* Website */}

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c79a45]/10">
              <Globe className="h-5 w-5 text-[#c79a45]" />
            </div>

            <div className="min-w-0">

              <p className="text-sm text-slate-500">
                Website
              </p>

              {websiteUrl ? (
                <a
                  href={websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate font-semibold text-[#8b682b] hover:underline"
                >
                  Visit Website
                </a>
              ) : (
                <p className="font-semibold text-slate-900">
                  Not available
                </p>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================
          MAIN CONTENT
      ========================================================= */}

      <Reveal>
      <div className="mx-6 mt-6 grid gap-6 lg:grid-cols-3">

        {/* ======================================================
            ABOUT HOTEL
        ======================================================= */}

        <section className="rounded-2xl border border-slate-200 bg-white surface-card p-6 shadow-sm lg:col-span-2">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c79a45]/10">
              <Info className="h-5 w-5 text-[#c79a45]" />
            </div>

            <div>

              <h2 className="text-xl font-bold">
                About {hotel.hotel_name}
              </h2>

              <p className="text-sm text-slate-500">
                Hotel information
              </p>

            </div>

          </div>

          <div className="mt-6 space-y-5">

            {hotel.description ? (
              <p className="whitespace-pre-line leading-7 text-slate-600">
                {hotel.description}
              </p>
            ) : (
              <p className="text-slate-400">
                Hotel description is currently unavailable.
              </p>
            )}

            {hotel.address && (
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">

                <div className="flex items-start gap-3">

                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#c79a45]" />

                  <div>

                    <p className="text-sm font-semibold text-slate-900">
                      Address
                    </p>

                    <p className="mt-1 text-sm leading-6 text-slate-600">{hotel.address}</p>
                    <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#8b682b] hover:underline"><MapPin className="h-4 w-4" />View on Google Maps</a>

                  </div>

                </div>

              </div>
            )}

          </div>
        </section>

        {/* ======================================================
            BUFFET EXPERIENCE
        ======================================================= */}

        <section className="rounded-2xl border border-slate-200 bg-white surface-card p-6 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c79a45]/10">
              <UtensilsCrossed className="h-5 w-5 text-[#c79a45]" />
            </div>

            <div>

              <h2 className="text-xl font-bold">
                Buffet Experience
              </h2>

              <p className="text-sm text-slate-500">
                Dining information
              </p>

            </div>

          </div>

          <p className="mt-4 text-xs leading-5 text-slate-500">Prices and schedules are listing information and may change. Contact the hotel to confirm current details.</p>

          <div className="mt-6 space-y-3">

            {schedules && schedules.length > 0 ? (
              schedules.slice(0, 5).map((schedule) => (

                <div
                  key={schedule.schedule_id}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                >

                  <div className="flex items-start justify-between gap-3">

                    <div>

                      <p className="font-semibold text-slate-900">
                        {schedule.meal_type || "Buffet"}
                      </p>

                      <p className="mt-1 text-xs font-medium text-[#8b682b]">
                        {schedule.day_group}
                      </p>

                    </div>

                    {schedule.price_lkr ? (
                      <p className="shrink-0 text-sm font-bold text-slate-900">
                        LKR{" "}
                        {Number(
                          schedule.price_lkr
                        ).toLocaleString()}
                      </p>
                    ) : null}

                  </div>

                  {schedule.buffet_time && (
                    <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">

                      <Clock3 className="h-4 w-4 text-[#c79a45]" />

                      {schedule.buffet_time}

                    </div>
                  )}

                  {schedule.buffet_name && (
                    <p className="mt-2 text-sm text-slate-500">
                      {schedule.buffet_name}
                    </p>
                  )}

                </div>

              ))
            ) : (

              <div className="rounded-xl border border-slate-100 bg-slate-50 p-5 text-center">

                <CalendarDays className="mx-auto h-6 w-6 text-slate-300" />

                <p className="mt-2 text-sm text-slate-400">
                  No buffet schedule available.
                </p>

              </div>

            )}

            {schedules && schedules.length > 5 && (
              <p className="pt-1 text-center text-xs text-slate-400">
                Showing 5 of {schedules.length} buffet schedules
              </p>
            )}

          </div>
        </section>

      </div>
      </Reveal>

      {/* ========================================================
          FEATURES
      ========================================================= */}

      {hotelFeatures.length > 0 && (
        <section className="mx-6 mt-6 rounded-2xl border border-slate-200 bg-white surface-card p-6 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c79a45]/10">
              <CheckCircle2 className="h-5 w-5 text-[#c79a45]" />
            </div>

            <div>

              <h2 className="text-xl font-bold">
                Special Features
              </h2>

              <p className="text-sm text-slate-500">
                Available dining features and benefits
              </p>

            </div>

          </div>

          <div className="mt-5 flex flex-wrap gap-3">

            {hotelFeatures.map((feature) => (

              <div
                key={feature.feature_id}
                className="rounded-xl border border-[#c79a45]/20 bg-[#c79a45]/5 px-4 py-3"
              >

                <p className="text-sm font-semibold text-slate-800">
                  {feature.feature_name}
                </p>

                {feature.feature_description && (
                  <p className="mt-1 text-xs text-slate-500">
                    {feature.feature_description}
                  </p>
                )}

              </div>

            ))}

          </div>

        </section>
      )}

      {/* ========================================================
          CASH COW DISH
      ========================================================= */}

      <section className="mx-6 mt-6 rounded-2xl border border-amber-200 bg-amber-50/50 p-6 shadow-sm">

        <div className="flex items-start gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c79a45]/10 text-lg">
            🐄
          </div>

          <div className="min-w-0">

            <h2 className="text-xl font-bold text-slate-900">
              Hotel dining highlight
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              A featured dish listed for this property.
            </p>

          </div>

        </div>

        {hotel.cash_cow_dish ? (

          <div className="mt-5 rounded-xl border border-amber-200 bg-white p-4">

            <p className="text-base font-bold text-[#8b682b]">
              {hotel.cash_cow_dish}
            </p>

            {hotel.cash_cow_description && (
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {hotel.cash_cow_description}
              </p>
            )}

          </div>

        ) : (

          <div className="mt-5 rounded-xl border border-amber-100 bg-white p-4">

            <p className="text-sm text-slate-500">
              No featured dish is listed for this property.
            </p>

          </div>

        )}

      </section>

      {/* ========================================================
          SPECIAL NOTES
      ========================================================= */}

      <section className="mx-6 mb-6 mt-6 rounded-2xl border border-slate-200 bg-white surface-card p-6 shadow-sm">

        <h2 className="text-xl font-bold">
          Special Notes
        </h2>

        <div className="mt-4 space-y-3">

          {hotel.special_notes && (
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">

              <p className="whitespace-pre-line text-sm leading-6 text-slate-600">
                {hotel.special_notes}
              </p>

            </div>
          )}

          {featureNotes.map((note) => (

            <div
              key={note.feature_id}
              className="rounded-xl border border-slate-100 bg-slate-50 p-4"
            >

              <p className="text-sm font-semibold text-slate-800">
                {note.feature_name}
              </p>

              <p className="mt-1 whitespace-pre-line text-sm leading-6 text-slate-600">
                {note.feature_description}
              </p>

            </div>

          ))}

          {!hotel.special_notes &&
            featureNotes.length === 0 && (
              <p className="text-sm text-slate-400">
                No special notes available for this hotel.
              </p>
            )}

        </div>

      </section>

      {/* ========================================================
          FAVORITE DISH FORM
      ========================================================= */}

      <div className="mb-6">
        <FavoriteDishForm
          hotelId={hotel.hotel_id}
          hotelName={hotel.hotel_name}
        />
      </div>

      {/* ========================================================
          CUSTOMER FAVORITE DISHES
      ========================================================= */}

      <section className="mx-6 mb-10 rounded-2xl border border-slate-200 bg-white surface-card p-6 shadow-sm">

        <div className="flex items-start gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c79a45]/10">
            <UtensilsCrossed className="h-5 w-5 text-[#c79a45]" />
          </div>

          <div>

            <h2 className="text-xl font-bold text-slate-900">
              Customer Favorite Dishes
            </h2>

            <p className="text-sm text-slate-500">
              Dishes recommended by visitors to{" "}
              {hotel.hotel_name}
            </p>

          </div>

        </div>

        {/* ======================================================
            NO SUBMISSIONS
        ======================================================= */}

        {customerFavorites.length === 0 ? (

          <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-6 text-center">

            <UtensilsCrossed className="mx-auto h-7 w-7 text-slate-300" />

            <p className="mt-3 text-sm font-medium text-slate-600">
              No customer favorites yet.
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Be the first person to recommend a dish.
            </p>

          </div>

        ) : (

          /* ====================================================
             SUBMISSIONS
          ===================================================== */

          <div className="mt-5 space-y-3">

            {customerFavorites.map((favorite) => (

              <div
                key={favorite.favorite_id}
                className="rounded-xl border border-slate-100 bg-slate-50 p-4"
              >

                <div className="flex items-start justify-between gap-4">

                  <div className="min-w-0">

                    <p className="text-base font-semibold text-slate-900">
                      {favorite.dish_name}
                    </p>

                    <p className="mt-1 text-sm text-slate-500">

                      {favorite.customer_name?.trim()
                        ? `Recommended by ${favorite.customer_name}`
                        : "Recommended by a guest"}

                    </p>

                  </div>

                  <div className="shrink-0 text-right">

                    <p className="text-xs text-slate-400">
                      {new Date(
                        favorite.created_at
                      ).toLocaleDateString("en-LK", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </main>
  );
}
