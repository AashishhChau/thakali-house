import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Seo from "../components/Seo";
import { useCart } from "../context/CartContext";
import { formatNPR } from "../utils/format";
import { LoadingState, ErrorState } from "../components/StateViews";
import { IconStar, IconPlus, IconMinus } from "../components/Icons";
import { fetchMenuItemById } from "../api/mockApi";

export default function FoodDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [status, setStatus] = useState("loading");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  function load() {
    setStatus("loading");
    setAdded(false);
    setQty(1);
    fetchMenuItemById(id)
      .then((data) => {
        setItem(data);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (status === "loading") return <LoadingState label="Loading dish..." />;
  if (status === "error") return <ErrorState message="Couldn't load this dish." onRetry={load} />;
  if (!item) return null;

  return (
    <>
      <Seo title={item.name} description={item.description} canonicalPath={`/food/${item.id}`} />
      <section className="section py-12">
        <Link to="/menu" className="text-sm font-semibold text-sindoor hover:underline">
          ← Back to Menu
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-2">
          <img
            src={item.image}
            alt={`${item.name} — Nepali dish at Thakali House`}
            className="h-72 w-full rounded-xl2 object-cover shadow-card sm:h-96"
          />
          <div>
            <p className="eyebrow">{categoryLabel(item.category)}</p>
            <h1 className="mt-2 font-display text-3xl font-semibold">{item.name}</h1>
            <span className="mt-2 flex items-center gap-1 text-sm font-medium text-ink-soft">
              <IconStar className="h-4 w-4" /> {item.rating.toFixed(1)} rating
            </span>
            <p className="mt-4 text-ink-soft">{item.description}</p>
            <p className="mt-6 font-display text-2xl font-semibold text-sindoor">{formatNPR(item.price)}</p>

            {item.isAvailable ? (
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-3 rounded-full border border-ink/15 px-2 py-1">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-rice-line"
                  >
                    <IconMinus />
                  </button>
                  <span className="w-6 text-center font-semibold">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-rice-line"
                  >
                    <IconPlus />
                  </button>
                </div>
                <button
                  onClick={() => {
                    addItem(item, qty);
                    setAdded(true);
                  }}
                  className="btn-primary"
                >
                  Add to Cart
                </button>
                {added && <span className="text-sm font-medium text-pine">Added to cart ✓</span>}
              </div>
            ) : (
              <p className="mt-6 inline-block rounded-full bg-rice-line px-4 py-2 text-sm font-semibold text-ink-soft">
                Currently sold out
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function categoryLabel(id) {
  const map = {
    momos: "Momos",
    chowmein: "Chowmein",
    thakali: "Thakali / Nepali Meals",
    snacks: "Snacks",
    drinks: "Drinks",
  };
  return map[id] || id;
}
