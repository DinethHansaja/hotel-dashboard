"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, MapPin, Trash2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useSavedHotels } from "@/lib/useSavedHotels";
import { toImageSrc } from "@/lib/commercialData";
import PageHero from "@/components/layout/PageHero";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";

type Hotel = {
  hotel_id: number;
  hotel_name: string;
  image_url?: string | null;
  address?: string | null;
  location?: string | null;
  restaurant_name?: string | null;
};

export default function FavouritesPage() {
  const { savedHotelIds, toggleHotel } = useSavedHotels();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!savedHotelIds.length) return;
    let active = true;
    void supabase
      .from("hotels")
      .select("hotel_id, hotel_name, image_url, address, location, restaurant_name")
      .in("hotel_id", savedHotelIds)
      .then(({ data, error: requestError }) => {
        if (!active) return;
        setError(Boolean(requestError));
        setHotels((data ?? []) as Hotel[]);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [savedHotelIds]);

  const isLoading = savedHotelIds.length > 0 && loading;
  const visibleHotels = savedHotelIds.length
    ? hotels.filter((hotel) => savedHotelIds.includes(hotel.hotel_id))
    : [];

  return (
    <main className="min-h-screen bg-[#f8f6f1] text-[#0b1420]">
      <PageHero
        breadcrumbs={[{ label: "Saved hotels" }]}
        eyebrow="Your shortlist"
        title="Saved hotels"
        description="Hotels you save on this device appear here for quick access and comparison."
        rightSlot={
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm">
            <span className="font-semibold tabular-nums text-slate-900">
              {savedHotelIds.length}
            </span>{" "}
            {savedHotelIds.length === 1 ? "saved hotel" : "saved hotels"}
          </div>
        }
      />

      <div className="page-container px-5 py-8 md:px-8">
        {isLoading ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-64 animate-pulse rounded-2xl bg-white" />
            ))}
          </div>
        ) : error ? (
          <div role="alert" className="rounded-2xl border border-rose-200 bg-white p-8 text-center">
            <h2 className="font-semibold">Saved hotels could not be loaded</h2>
            <p className="mt-2 text-sm text-slate-500">Refresh the page to try again.</p>
          </div>
        ) : !savedHotelIds.length || !visibleHotels.length ? (
          <Reveal>
            <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center surface-card shadow-sm">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#c79a45]/10 text-[#8b682b]">
                <Heart className="h-6 w-6" />
              </span>
              <h2 className="editorial-title mt-5 text-2xl font-semibold">No saved hotels yet</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                Save a hotel from the buffet guide or hotel directory to build your personal shortlist.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/buffet" className="ui-button ui-button-primary inline-flex items-center px-5 py-3 text-sm text-white">
                  Explore buffets
                </Link>
                <Link href="/hotels" className="ui-button ui-button-secondary inline-flex items-center px-5 py-3 text-sm">
                  Browse hotels
                </Link>
              </div>
            </div>
          </Reveal>
        ) : (
          <StaggerGrid className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {visibleHotels.map((hotel) => (
              <StaggerItem key={hotel.hotel_id}>
                <article className="card-interactive flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white surface-card">
                  <div className="relative aspect-[16/9] bg-slate-100">
                    {toImageSrc(hotel.image_url) ? (
                      <Image
                        src={toImageSrc(hotel.image_url)!}
                        alt={hotel.hotel_name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-slate-400">
                        Image unavailable
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-lg font-semibold">{hotel.hotel_name}</h2>
                    {hotel.restaurant_name && (
                      <p className="mt-1 text-sm text-slate-500">{hotel.restaurant_name}</p>
                    )}
                    {(hotel.address || hotel.location) && (
                      <p className="mt-3 flex gap-2 text-sm text-slate-500">
                        <MapPin className="h-4 w-4 shrink-0 text-[#8b682b]" />
                        {hotel.address || hotel.location}
                      </p>
                    )}
                    <div className="mt-auto flex gap-2 pt-5">
                      <Link
                        href={`/hotels/${hotel.hotel_id}`}
                        className="ui-button ui-button-primary flex-1 px-3 py-2.5 text-center text-sm text-white"
                      >
                        View hotel
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleHotel(hotel.hotel_id)}
                        className="ui-button ui-button-secondary px-3 py-2.5 text-sm"
                        aria-label={`Remove ${hotel.hotel_name} from favourites`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        )}
      </div>
    </main>
  );
}
