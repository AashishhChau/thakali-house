import { useEffect, useState } from "react";
import Seo from "../components/Seo";
import MenuCard from "../components/MenuCard";
import CategoryFilter from "../components/CategoryFilter";
import { LoadingState, ErrorState, EmptyState } from "../components/StateViews";
import { fetchCategories, fetchMenuItems } from "../api/mockApi";

export default function Menu() {
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetchCategories().then(setCategories).catch(() => {});
  }, []);

  function load(category) {
    setStatus("loading");
    fetchMenuItems({ category })
      .then((data) => {
        setItems(data);
        setStatus(data.length ? "ready" : "empty");
      })
      .catch(() => setStatus("error"));
  }

  useEffect(() => {
    load(activeCategory);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory]);

  return (
    <>
      <Seo
        title="Menu"
        description="Explore the full Thakali House menu: momo, chowmein, Thakali sets, dal bhat, snacks and drinks. Best momos in Kathmandu."
        canonicalPath="/menu"
      />
      <section className="section py-12">
        <p className="eyebrow">Our Menu</p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Browse the Full Menu</h1>
        <p className="mt-2 max-w-2xl text-ink-soft">
          From steamed momo to a full Thakali set — everything is prepared fresh to order.
        </p>

        <div className="mt-8">
          <CategoryFilter categories={categories} activeCategory={activeCategory} onChange={setActiveCategory} />
        </div>

        <div className="mt-8">
          {status === "loading" && <LoadingState label="Loading menu..." />}
          {status === "error" && <ErrorState message="Couldn't load the menu." onRetry={() => load(activeCategory)} />}
          {status === "empty" && <EmptyState title="No dishes in this category yet" description="Try another category from the list above." />}
          {status === "ready" && (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((item) => (
                <MenuCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
