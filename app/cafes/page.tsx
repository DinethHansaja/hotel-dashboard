
import type { Metadata } from "next";
import CafeDirectory from "@/components/cafes/CafeDirectory";
import { getCafesListing } from "@/lib/queries";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Cafés | Colombo Dining & Events Guide",
  description: "Discover cafés around Colombo with areas, specialties, ratings and contact details.",
};

export default async function CafesPage({
  searchParams,
}: {
  searchParams: Promise<{ area?: string | string[]; search?: string | string[] }>;
}) {
  const params = await searchParams;
  const initialArea = Array.isArray(params.area) ? params.area[0] : params.area;
  const initialSearch = Array.isArray(params.search) ? params.search[0] : params.search;
  const { cafes, error } = await getCafesListing();

  if (error) {
    console.error("Unable to load cafes:", error);

    return (
      <main className="min-h-screen bg-slate-50 p-5 text-slate-900 md:p-8">
        <div className="mx-auto max-w-[1600px] rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
          <h1 className="font-semibold">
            Unable to load cafes
          </h1>
          <p className="mt-2 text-sm">Café listings could not be loaded. Please try again later.</p>
        </div>
      </main>
    );
  }

  return <CafeDirectory cafes={cafes} initialArea={initialArea} initialSearch={initialSearch} />;
}
