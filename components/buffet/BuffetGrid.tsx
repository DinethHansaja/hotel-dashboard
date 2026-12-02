"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import BuffetCard from "./BuffetCard";
import { SmoothSwap, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";

type Buffet = {
  hotel_id: number;
  hotel_name: string;
  restaurant_name?: string | null;
  image_url?: string | null;
  price?: number | null;
  lunch_price?: number | null;
  dinner_price?: number | null;
  rating?: number | null;
  review_count?: number | null;
  buffet_time?: string | null;
  buffet_times?: string[];
  description?: string | null;
  cuisine?: string | null;

  // Phase 1
  meal_type?: string | null;
  google_review_url?: string | null;
  rate_verified_at?: string | null;

  // Cash Cow
  cash_cow_dish?: string | null;
  cash_cow_description?: string | null;

  // Community Reviews
  community_rating?: number | null;
  community_review_count?: number | null;
  latest_review?: string | null;
  latest_review_guest?: string | null;
  latest_review_rating?: number | null;
};

type BuffetGridProps = {
  buffets: Buffet[];
};

const ITEMS_PER_PAGE = 12;

export default function BuffetGrid({
  buffets,
}: BuffetGridProps) {
  const [currentPage, setCurrentPage] =
    useState(1);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setCurrentPage(1);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [buffets]);

  const totalPages = Math.ceil(
    buffets.length / ITEMS_PER_PAGE
  );

  const currentBuffets = useMemo(() => {
    const startIndex =
      (currentPage - 1) *
      ITEMS_PER_PAGE;

    return buffets.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );
  }, [buffets, currentPage]);

  const startItem =
    buffets.length === 0
      ? 0
      : (currentPage - 1) *
          ITEMS_PER_PAGE +
        1;

  const endItem = Math.min(
    currentPage * ITEMS_PER_PAGE,
    buffets.length
  );

  const goToPage = (page: number) => {
    if (
      page < 1 ||
      page > totalPages
    ) {
      return;
    }

    setCurrentPage(page);

    const scrollContainer = document.getElementById("main-content");
    if (scrollContainer) {
      scrollContainer.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  // ==================================================
  // NO RESULTS
  // ==================================================

  if (buffets.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white surface-card p-12 text-center shadow-sm">

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-2xl">
          🔍
        </div>

        <h3 className="mt-4 text-lg font-semibold text-slate-900">
          No hotels found
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Try changing your search or filters.
        </p>

      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* RESULTS COUNT */}

      <div className="flex items-center justify-between">

        <p className="text-sm text-slate-500">
          Showing{" "}
          <span className="font-semibold text-slate-800">
            {startItem}-{endItem}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-slate-800">
            {buffets.length}
          </span>{" "}
          hotels
        </p>

        {totalPages > 1 && (
          <p className="text-sm text-slate-400">
            Page{" "}
            <span className="font-medium text-slate-700">
              {currentPage}
            </span>{" "}
            of {totalPages}
          </p>
        )}

      </div>

      {/* HOTEL GRID */}

      <SmoothSwap swapKey={currentPage}>
        <StaggerGrid className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

          {currentBuffets.map(
            (buffet) => (
              <StaggerItem key={buffet.hotel_id}>
                <BuffetCard
                  hotelId={
                    buffet.hotel_id
                  }
              hotelName={
                buffet.hotel_name
              }
              restaurantName={
                buffet.restaurant_name
              }
              imageUrl={
                buffet.image_url
              }
              price={
                buffet.price
              }
              lunchPrice={buffet.lunch_price}
              dinnerPrice={buffet.dinner_price}
              rating={
                buffet.rating
              }
              reviewCount={
                buffet.review_count
              }
              buffetTime={
                buffet.buffet_time
              }
              buffetTimes={buffet.buffet_times}
              description={
                buffet.description
              }

              mealType={
                buffet.meal_type
              }

              googleReviewUrl={
                buffet.google_review_url
              }

              rateVerifiedAt={
                buffet.rate_verified_at
              }

              cashCowDish={
                buffet.cash_cow_dish
              }

              cashCowDescription={
                buffet.cash_cow_description
              }

              communityRating={
                buffet.community_rating
              }

              communityReviewCount={
                buffet.community_review_count
              }

              latestReview={
                buffet.latest_review
              }

              latestReviewGuest={
                buffet.latest_review_guest
              }

              latestReviewRating={
                buffet.latest_review_rating
              }
            />
              </StaggerItem>
            )
          )}

        </StaggerGrid>
      </SmoothSwap>

      {/* PAGINATION */}

      {totalPages > 1 && (
        <div className="flex items-center justify-center pt-4">

          <div className="flex items-center gap-2">

            {/* PREVIOUS */}

            <button
              type="button"
              disabled={
                currentPage === 1
              }
              aria-label="Previous page"
              onClick={() =>
                goToPage(
                  currentPage - 1
                )
              }
              className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 transition hover:border-[#c79a45] hover:text-[#8b682b] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />

              Previous
            </button>

            {/* PAGE NUMBERS */}

            <div className="flex items-center gap-1">

              {Array.from(
                {
                  length: totalPages,
                },
                (_, index) =>
                  index + 1
              ).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    aria-current={currentPage === page ? "page" : undefined}
                    aria-label={`Page ${page}`}
                    onClick={() =>
                      goToPage(page)
                    }
                    className={`flex h-10 w-10 items-center justify-center rounded-lg text-sm font-medium transition ${
                      currentPage === page
                        ? "bg-[#c79a45] text-[#0b1420] shadow-sm"
                        : "border border-slate-200 bg-white text-slate-600 hover:border-[#c79a45] hover:text-[#8b682b]"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

            </div>

            {/* NEXT */}

            <button
              type="button"
              disabled={
                currentPage ===
                totalPages
              }
              aria-label="Next page"
              onClick={() =>
                goToPage(
                  currentPage + 1
                )
              }
              className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 transition hover:border-[#c79a45] hover:text-[#8b682b] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next

              <ChevronRight className="h-4 w-4" />
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
