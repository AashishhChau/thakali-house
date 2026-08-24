import { useEffect, useState } from "react";
import Seo from "../components/Seo";
import ReviewCard from "../components/ReviewCard";
import { LoadingState, ErrorState, EmptyState } from "../components/StateViews";
import { fetchReviews } from "../api/mockApi";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [status, setStatus] = useState("loading");

  function load() {
    setStatus("loading");
    fetchReviews()
      .then((data) => {
        setReviews(data);
        setStatus(data.length ? "ready" : "empty");
      })
      .catch(() => setStatus("error"));
  }

  useEffect(() => {
    load();
  }, []);

  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;

  return (
    <>
      <Seo
        title="Customer Reviews"
        description="Read what guests are saying about Thakali House — a Nepali restaurant in Kathmandu known for authentic momo and Thakali sets."
        canonicalPath="/reviews"
      />
      <section className="section py-12">
        <p className="eyebrow">From Our Guests</p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Customer Reviews</h1>
        {avgRating && (
          <p className="mt-2 text-ink-soft">
            Average rating <span className="font-semibold text-ink">{avgRating} / 5</span> from {reviews.length} reviews
          </p>
        )}

        <div className="mt-8">
          {status === "loading" && <LoadingState label="Loading reviews..." />}
          {status === "error" && <ErrorState message="Couldn't load reviews." onRetry={load} />}
          {status === "empty" && <EmptyState title="No reviews yet" description="Be the first to share your experience." />}
          {status === "ready" && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {reviews.map((r) => (
                <ReviewCard key={r.id} review={r} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
