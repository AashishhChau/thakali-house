import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatNPR } from "../utils/format";
import { IconStar, IconPlus } from "./Icons";

export default function MenuCard({ item }) {
  const { addItem } = useCart();

  return (
    <div className="card group flex flex-col overflow-hidden">
      <Link to={`/food/${item.id}`} className="block overflow-hidden">
        <img
          src={item.image}
          alt={`${item.name} — Nepali dish at Thakali House`}
          loading="lazy"
          className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/food/${item.id}`}>
            <h3 className="font-display text-lg font-semibold leading-snug hover:text-sindoor">{item.name}</h3>
          </Link>
          <span className="flex shrink-0 items-center gap-1 text-sm font-medium text-ink-soft">
            <IconStar className="h-3.5 w-3.5" />
            {item.rating.toFixed(1)}
          </span>
        </div>
        <p className="mt-1 text-sm text-ink-soft line-clamp-2">{item.description}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-display text-lg font-semibold text-sindoor">{formatNPR(item.price)}</span>
          {item.isAvailable ? (
            <button
              onClick={() => addItem(item)}
              className="flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-sm font-semibold text-rice transition-colors hover:bg-sindoor"
              aria-label={`Add ${item.name} to cart`}
            >
              <IconPlus className="h-3.5 w-3.5" />
              Add
            </button>
          ) : (
            <span className="rounded-full bg-rice-line px-3 py-1.5 text-xs font-semibold text-ink-soft">Sold out</span>
          )}
        </div>
      </div>
    </div>
  );
}
