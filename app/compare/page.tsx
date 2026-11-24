import type { Metadata } from "next";
import CompareClient, { type HotelWithSchedule } from "@/components/compare/CompareClient";
import { getComparePageData } from "@/lib/queries";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Compare Hotels | Colombo Dining & Events Guide",
  description: "Compare Colombo hotels, buffet prices, meal times, ratings and contact details side by side.",
};

function normalizeId(value: number | string | null | undefined) {
  if (value === null || value === undefined) return "";
  return String(value);
}

export default async function ComparePage() {
  const { hotels, schedules, error } = await getComparePageData();

  const schedulesByHotel = new Map<string, typeof schedules>();
  for (const schedule of schedules) {
    const key = normalizeId(schedule.hotel_id);
    const list = schedulesByHotel.get(key) ?? [];
    list.push(schedule);
    schedulesByHotel.set(key, list);
  }

  const combinedHotels: HotelWithSchedule[] = error
    ? []
    : hotels.map((hotel) => ({
        ...hotel,
        schedules: schedulesByHotel.get(normalizeId(hotel.hotel_id)) ?? [],
      }));

  return (
    <CompareClient
      initialHotels={combinedHotels}
      initialError={error ? "Unable to load hotel comparison data. Please try again." : null}
    />
  );
}
