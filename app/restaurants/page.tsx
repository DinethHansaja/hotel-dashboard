import type { Metadata } from "next";
import RestaurantDirectory from "@/components/restaurants/RestaurantDirectory";
import { getRestaurantsListing } from "@/lib/queries";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Restaurants | Colombo Dining & Events Guide",
  description: "Discover restaurants around Colombo with areas, specialties, ratings and contact details.",
};

export default async function RestaurantsPage({
  searchParams,
}: {
  searchParams: Promise<{ area?: string | string[]; search?: string | string[] }>;
}) {
  const params = await searchParams;
  const initialArea = Array.isArray(params.area) ? params.area[0] : params.area;
  const initialSearch = Array.isArray(params.search) ? params.search[0] : params.search;
  const { restaurants, error } = await getRestaurantsListing();

  if (error) {
    console.error("Unable to load restaurants:", error);

    return (
      <main className="min-h-screen bg-slate-50 p-5 text-slate-900 md:p-8">
        <div className="mx-auto max-w-[1600px] rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
          <h1 className="font-semibold">Unable to load restaurants</h1>
          <p className="mt-2 text-sm">Restaurant listings could not be loaded. Please try again later.</p>
        </div>
      </main>
    );
  }

  return <RestaurantDirectory restaurants={restaurants} initialArea={initialArea} initialSearch={initialSearch} />;
}
