import { unstable_cache } from "next/cache";
import { supabase } from "@/lib/supabase";
import { isActiveColomboBusiness } from "@/lib/commercialData";
import type { DirectoryBusiness } from "@/types/database";

const REVALIDATE_SECONDS = 300;

export const getHomePageData = unstable_cache(
  async () => {
    const [hotelResult, cashCowResult, restaurantResult, cafeResult, reviewResult] =
      await Promise.all([
        supabase
          .from("hotels")
          .select(
            "hotel_id, hotel_name, restaurant_name, image_url, location, latitude, longitude, Rating",
            { count: "exact" }
          )
          .order("hotel_id"),
        supabase
          .from("hotels")
          .select(
            "hotel_id, hotel_name, restaurant_name, image_url, cash_cow_dish, cash_cow_description"
          )
          .not("cash_cow_dish", "is", null)
          .neq("cash_cow_dish", "")
          .limit(6),
        supabase
          .from("restaurants")
          .select(
            "business_id, restaurant_name, cuisine_or_category, area, image_url, rating, review_count, price_range, verification_status, notes"
          )
          .order("rating", { ascending: false, nullsFirst: false })
          .order("review_count", { ascending: false, nullsFirst: false }),
        supabase
          .from("cafes")
          .select(
            "business_id, cafe_name, business_type, area, image_url, rating, review_count, price_range, verification_status, notes"
          )
          .order("rating", { ascending: false, nullsFirst: false })
          .order("review_count", { ascending: false, nullsFirst: false }),
        supabase.from("reviews").select("review_id", { count: "exact", head: true }),
      ]);

    return {
      hotels: hotelResult.data ?? [],
      hotelCount: hotelResult.count ?? null,
      hotelError: hotelResult.error?.message ?? null,
      cashCowHotels: cashCowResult.data ?? [],
      restaurants: restaurantResult.data ?? [],
      restaurantError: restaurantResult.error?.message ?? null,
      cafes: cafeResult.data ?? [],
      cafeError: cafeResult.error?.message ?? null,
      reviewCount: reviewResult.count ?? 0,
      reviewError: reviewResult.error?.message ?? null,
    };
  },
  ["home-page-data"],
  { revalidate: REVALIDATE_SECONDS }
);

export const getHotelsListing = unstable_cache(
  async () => {
    const { data, error } = await supabase
      .from("hotels")
      .select(
        `
        hotel_id,
        hotel_name,
        restaurant_name,
        image_url,
        Rating,
        google_review_url,
        address,
        location
      `
      )
      .order("hotel_id");

    return {
      hotels: data ?? [],
      error: error?.message ?? null,
    };
  },
  ["hotels-listing"],
  { revalidate: REVALIDATE_SECONDS }
);

export async function getHotelDetails(hotelId: number) {
  return unstable_cache(
    async () => {
      const [
        { data: hotel, error: hotelError },
        { data: schedules },
        { data: features },
        { data: favoriteDishes },
      ] = await Promise.all([
        supabase
          .from("hotels")
          .select(
            `
            hotel_id,
            hotel_name,
            restaurant_name,
            location,
            address,
            website,
            contact_number,
            image_url,
            description,
            special_notes,
            buffet_status,
            latitude,
            longitude,
            Rating,
            google_review_url,
            rate_verified_at,
            cash_cow_dish,
            cash_cow_description
          `
          )
          .eq("hotel_id", hotelId)
          .single(),
        supabase
          .from("buffet_schedules")
          .select(
            `
            schedule_id,
            hotel_id,
            day_group,
            meal_type,
            buffet_name,
            price_lkr,
            buffet_time,
            breakfast_included,
            special_note,
            source_value
          `
          )
          .eq("hotel_id", hotelId)
          .order("schedule_id"),
        supabase
          .from("features")
          .select(
            `
            feature_id,
            hotel_id,
            schedule_id,
            feature_name,
            feature_description
          `
          )
          .eq("hotel_id", hotelId)
          .order("feature_id"),
        supabase
          .from("favorite_dishes")
          .select(
            `
            favorite_id,
            hotel_id,
            dish_name,
            customer_name,
            created_at
          `
          )
          .eq("hotel_id", hotelId)
          .order("created_at", { ascending: false }),
      ]);

      return {
        hotel,
        hotelError: hotelError?.message ?? null,
        schedules: schedules ?? [],
        features: features ?? [],
        favoriteDishes: favoriteDishes ?? [],
      };
    },
    [`hotel-details-${hotelId}`],
    { revalidate: REVALIDATE_SECONDS }
  )();
}

export const getBuffetPageData = unstable_cache(
  async () => {
    const [
      { data: hotels, error: hotelError },
      { data: schedules, error: scheduleError },
      { data: reviews, error: reviewError },
    ] = await Promise.all([
      supabase.from("hotels").select("*").order("hotel_id"),
      supabase
        .from("buffet_schedules")
        .select("schedule_id, hotel_id, price_lkr, buffet_time, meal_type")
        .order("schedule_id"),
      supabase
        .from("reviews")
        .select("hotel_id, rating, review_text, guest_name, visit_date, created_at")
        .order("visit_date", { ascending: false, nullsFirst: false }),
    ]);

    return {
      hotels: hotels ?? [],
      hotelError: hotelError?.message ?? null,
      schedules: schedules ?? [],
      scheduleError: scheduleError?.message ?? null,
      reviews: reviews ?? [],
      reviewError: reviewError?.message ?? null,
    };
  },
  ["buffet-page-data"],
  { revalidate: REVALIDATE_SECONDS }
);

export const getRestaurantsListing = unstable_cache(
  async (): Promise<{ restaurants: DirectoryBusiness[]; error: string | null }> => {
    const { data, error } = await supabase
      .from("restaurants")
      .select(
        "business_id, restaurant_name, cuisine_or_category, address, area, telephone, email, website, google_maps_url, image_url, latitude, longitude, rating, review_count, price_range, opening_hours, signature_dishes, source_url, verification_status, last_checked, notes"
      )
      .order("restaurant_name", { ascending: true });

    if (error) {
      return { restaurants: [], error: error.message };
    }

    const restaurants: DirectoryBusiness[] = (data ?? [])
      .filter((row) =>
        isActiveColomboBusiness({
          verificationStatus: row.verification_status,
          notes: row.notes,
        })
      )
      .map((row) => ({
        id: String(row.business_id),
        name: row.restaurant_name?.trim() || "Unnamed restaurant",
        category: row.cuisine_or_category ?? null,
        address: row.address ?? null,
        area: row.area ?? null,
        telephone: row.telephone ?? null,
        email: row.email ?? null,
        website: row.website ?? null,
        imageUrl: row.image_url ?? null,
        mapsUrl: row.google_maps_url ?? null,
        latitude: row.latitude == null ? null : Number(row.latitude),
        longitude: row.longitude == null ? null : Number(row.longitude),
        rating: row.rating == null ? null : Number(row.rating),
        reviewCount: row.review_count == null ? null : Number(row.review_count),
        priceRange: row.price_range ?? null,
        openingHours: row.opening_hours ?? null,
        specialties: row.signature_dishes ?? null,
        sourceUrl: row.source_url ?? null,
        verificationStatus: row.verification_status ?? null,
        lastChecked: row.last_checked ?? null,
        notes: row.notes ?? null,
      }));

    return { restaurants, error: null };
  },
  ["restaurants-listing"],
  { revalidate: REVALIDATE_SECONDS }
);

export const getCafesListing = unstable_cache(
  async (): Promise<{ cafes: DirectoryBusiness[]; error: string | null }> => {
    const { data, error } = await supabase
      .from("cafes")
      .select(
        `
        business_id,
        cafe_name,
        business_type,
        address,
        area,
        telephone,
        email,
        website,
        image_url,
        google_maps_url,
        latitude,
        longitude,
        rating,
        review_count,
        price_range,
        opening_hours,
        specialties,
        source_url,
        verification_status,
        last_checked,
        notes
      `
      )
      .order("cafe_name", { ascending: true });

    if (error) {
      return { cafes: [], error: error.message };
    }

    const cafes: DirectoryBusiness[] = (data ?? [])
      .filter((row) =>
        isActiveColomboBusiness({
          verificationStatus: row.verification_status,
          notes: row.notes,
        })
      )
      .map((row) => ({
        id: String(row.business_id),
        name: row.cafe_name?.trim() || "Unnamed cafe",
        category: row.business_type ?? null,
        address: row.address ?? null,
        area: row.area ?? null,
        telephone: row.telephone ?? null,
        email: row.email ?? null,
        website: row.website ?? null,
        imageUrl:
          typeof row.image_url === "string" && row.image_url.trim() !== ""
            ? row.image_url.trim()
            : null,
        mapsUrl: row.google_maps_url ?? null,
        latitude: row.latitude == null ? null : Number(row.latitude),
        longitude: row.longitude == null ? null : Number(row.longitude),
        rating: row.rating == null ? null : Number(row.rating),
        reviewCount: row.review_count == null ? null : Number(row.review_count),
        priceRange: row.price_range ?? null,
        openingHours: row.opening_hours ?? null,
        specialties: row.specialties ?? null,
        sourceUrl: row.source_url ?? null,
        verificationStatus: row.verification_status ?? null,
        lastChecked: row.last_checked ?? null,
        notes: row.notes ?? null,
      }));

    return { cafes, error: null };
  },
  ["cafes-listing"],
  { revalidate: REVALIDATE_SECONDS }
);

export const getEventsHotels = unstable_cache(
  async () => {
    const { data, error } = await supabase
      .from("hotels")
      .select("hotel_id, hotel_name, image_url, address, location, contact_number, website")
      .order("hotel_name");

    return {
      hotels: data ?? [],
      error: error?.message ?? null,
    };
  },
  ["events-hotels"],
  { revalidate: REVALIDATE_SECONDS }
);

export const getComparePageData = unstable_cache(
  async () => {
    const [
      { data: hotels, error: hotelError },
      { data: schedules, error: scheduleError },
    ] = await Promise.all([
      supabase.from("hotels").select("*").order("hotel_name", { ascending: true }),
      supabase
        .from("buffet_schedules")
        .select("schedule_id, hotel_id, buffet_time, price_lkr"),
    ]);

    return {
      hotels: hotels ?? [],
      schedules: schedules ?? [],
      error: hotelError?.message || scheduleError?.message || null,
    };
  },
  ["compare-page-data"],
  { revalidate: REVALIDATE_SECONDS }
);

export const getReviewsPageData = unstable_cache(
  async () => {
    const [
      { data: hotels, error: hotelError },
      { data: reviews, error: reviewError },
    ] = await Promise.all([
      supabase.from("hotels").select("*").order("hotel_name", { ascending: true }),
      supabase
        .from("reviews")
        .select("review_id, hotel_id, review_type, guest_name, rating, review_text, visit_date, created_at")
        .order("created_at", { ascending: false }),
    ]);

    return {
      hotels: hotels ?? [],
      hotelError: hotelError?.message ?? null,
      reviews: reviews ?? [],
      reviewError: reviewError?.message ?? null,
    };
  },
  ["reviews-page-data"],
  { revalidate: REVALIDATE_SECONDS }
);
