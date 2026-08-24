import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import MenuCard from "../components/MenuCard";
import ReviewCard from "../components/ReviewCard";
import OpeningHours from "../components/OpeningHours";
import Location from "../components/Location";
import { WhatsAppCta } from "../components/WhatsAppButton";
import { LoadingState, ErrorState, EmptyState } from "../components/StateViews";
import { fetchFeaturedItems, fetchReviews } from "../api/mockApi";

const whyChooseUs = [
  { title: "Fresh Ingredients", desc: "Vegetables and meat sourced daily from local Kathmandu markets.", icon: "🌿" },
  { title: "Authentic Taste", desc: "Recipes passed down from Thakali and Newari home kitchens.", icon: "🍲" },
  { title: "Fast Service", desc: "Most orders reach your table — or your door — within 30 minutes.", icon: "⏱️" },
  { title: "Comfortable Dining", desc: "A calm, welcoming space for families, friends and solo diners.", icon: "🪑" },
  { title: "Friendly Staff", desc: "A team that treats every guest like they're visiting home.", icon: "🙏" },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [featuredState, setFeaturedState] = useState("loading");
  const [reviews, setReviews] = useState([]);
  const [reviewsState, setReviewsState] = useState("loading");

  function loadFeatured() {
    setFeaturedState("loading");
    fetchFeaturedItems()
      .then((data) => {
        setFeatured(data);
        setFeaturedState(data.length ? "ready" : "empty");
      })
      .catch(() => setFeaturedState("error"));
  }

  function loadReviews() {
    setReviewsState("loading");
    fetchReviews()
      .then((data) => {
        setReviews(data.slice(0, 3));
        setReviewsState(data.length ? "ready" : "empty");
      })
      .catch(() => setReviewsState("error"));
  }

  useEffect(() => {
    loadFeatured();
    loadReviews();
  }, []);

  return (
    <>
      <Seo
        title="Authentic Nepali Restaurant in Kathmandu"
        description="Thakali House is a Nepali restaurant in Kathmandu serving authentic momo, Thakali sets and dal bhat. Order online or reserve a table today."
        canonicalPath="/"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-rice">
        <div className="section grid items-center gap-10 py-14 lg:grid-cols-2 lg:py-20">
          <div className="animate-fade-up">
            <p className="eyebrow">Nepali Restaurant &middot; Kathmandu</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">
              Thakali House
            </h1>
            <p className="mt-4 max-w-md text-lg text-ink-soft">Authentic Nepali Flavors, Served With Love</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/menu" className="btn-primary">Order Now</Link>
              <Link to="/reservation" className="btn-secondary">Reserve a Table</Link>
            </div>
            <div className="mt-10 garland-tight w-40" />
          </div>
          <div className="relative">
            <img
              src="https://i.pinimg.com/originals/88/e7/ea/88e7ea3b89328685ea8f88edb60675f9.jpg"
              alt="A spread of Nepali dishes including momo and dal bhat at Thakali House"
              className="h-72 w-full rounded-xl2 object-cover shadow-lift sm:h-96 lg:h-[26rem]"
            />
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-16">
        <div className="section">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Fan Favourites</p>
              <h2 className="mt-2 text-3xl font-semibold">Featured Menu</h2>
            </div>
            <Link to="/menu" className="text-sm font-semibold text-sindoor hover:underline">
              View Full Menu →
            </Link>
          </div>

          <div className="mt-8">
            {featuredState === "loading" && <LoadingState label="Loading featured dishes..." />}
            {featuredState === "error" && <ErrorState message="Couldn't load featured dishes." onRetry={loadFeatured} />}
            {featuredState === "empty" && <EmptyState title="No featured dishes right now" />}
            {featuredState === "ready" && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {featured.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-rice-card py-16 border-y border-rice-line">
        <div className="section">
          <p className="eyebrow text-center">Why Thakali House</p>
          <h2 className="mt-2 text-center text-3xl font-semibold">Why Choose Us</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {whyChooseUs.map((f) => (
              <div key={f.title} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-marigold/20 text-2xl">
                  {f.icon}
                </div>
                <h3 className="mt-3 font-display font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-ink-soft">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16">
        <div className="section">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">From Our Guests</p>
              <h2 className="mt-2 text-3xl font-semibold">Customer Reviews</h2>
            </div>
            <Link to="/reviews" className="text-sm font-semibold text-sindoor hover:underline">
              Read All Reviews →
            </Link>
          </div>
          <div className="mt-8">
            {reviewsState === "loading" && <LoadingState label="Loading reviews..." />}
            {reviewsState === "error" && <ErrorState message="Couldn't load reviews." onRetry={loadReviews} />}
            {reviewsState === "empty" && <EmptyState title="No reviews yet" />}
            {reviewsState === "ready" && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {reviews.map((r) => (
                  <ReviewCard key={r.id} review={r} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Hours + Location */}
      <section className="bg-rice-card py-16 border-y border-rice-line">
        <div className="section grid gap-8 lg:grid-cols-2">
          <OpeningHours />
          <Location />
        </div>
      </section>

      {/* WhatsApp */}
      <section className="py-16">
        <div className="section flex flex-col items-center gap-4 text-center">
          <p className="eyebrow">Questions About Your Order?</p>
          <h2 className="text-2xl font-semibold">We're a message away</h2>
          <p className="max-w-md text-ink-soft">Chat with our team directly for quick help with orders, reservations or the menu.</p>
          <WhatsAppCta />
        </div>
      </section>
    </>
  );
}
