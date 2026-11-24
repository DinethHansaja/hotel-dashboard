import type { Metadata } from "next";
import ReviewsClient, { type Review, type ReviewHotel } from "@/components/reviews/ReviewsClient";
import { getReviewsPageData } from "@/lib/queries";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Guest Reviews | Colombo Dining & Events Guide",
  description: "Read listed hotel ratings and visitor-submitted dining and stay reviews across Colombo.",
};

export default async function ReviewsPage() {
  const { hotels, hotelError, reviews, reviewError } = await getReviewsPageData();

  return (
    <ReviewsClient
      initialHotels={(hotels as ReviewHotel[]) ?? []}
      initialReviews={(reviews as Review[]) ?? []}
      initialError={hotelError ? "We couldn't load the hotel information right now." : ""}
      initialReviewsError={reviewError ? "Guest reviews are temporarily unavailable." : ""}
    />
  );
}
