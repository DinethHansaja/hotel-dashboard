import type { Metadata } from "next";
import EventsDirectory from "@/components/events/EventsDirectory";
import { getEventsHotels } from "@/lib/queries";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Events & Weddings | Colombo Dining & Events Guide",
  description: "Browse Colombo hotel contact details for weddings, banquets and private events.",
};

export default async function EventsPage() {
  const { hotels, error } = await getEventsHotels();

  return <EventsDirectory hotels={hotels} loadError={Boolean(error)} />;
}
