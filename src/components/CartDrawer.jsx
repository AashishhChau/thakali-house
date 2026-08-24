import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatNPR } from "../utils/format";
import { IconClose, IconMinus, IconPlus, IconTrash } from "./Icons";

export default function CartDrawer() {
  const { items, subtotal, delivery, total, isDrawerOpen, closeDrawer, increaseQty, decreaseQty, removeItem, clearCart } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 bg-ink/40" onClick={closeDrawer} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-rice shadow-lift flex flex-col animate-slide-in">
        <div className="flex items-center justify-between border-b border-rice-line px-5 py-4">
          <h2 className="font-display text-xl font-semibold">Your Cart</h2>
          <button onClick={closeDrawer} aria-label="Close cart" className="rounded-full p-2 hover:bg-rice-line/60">
            <IconClose />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="text-ink-soft">Your cart is empty. Add something delicious from the menu.</p>
            <Link to="/menu" onClick={closeDrawer} className="btn-primary">
              Browse Menu
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto divide-y divide-rice-line px-5">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 py-4">
                  <img src={item.image} alt={item.name} className="h-16 w-16 rounded-lg object-cover" loading="lazy" />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium leading-snug">{item.name}</p>
                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="text-ink-soft hover:text-sindoor"
                      >
                        <IconTrash />
                      </button>
                    </div>
                    <p className="text-sm text-ink-soft">{formatNPR(item.price)}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/15 hover:border-sindoor hover:text-sindoor"
                      >
                        <IconMinus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-5 text-center text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => increaseQty(item.id)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-full border border-ink/15 hover:border-sindoor hover:text-sindoor"
                      >
                        <IconPlus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-rice-line px-5 py-4">
              <button onClick={clearCart} className="mb-3 text-sm font-medium text-ink-soft underline-offset-2 hover:text-sindoor hover:underline">
                Clear cart
              </button>
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Subtotal</dt>
                  <dd>{formatNPR(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Delivery</dt>
                  <dd>{formatNPR(delivery)}</dd>
                </div>
                <div className="flex justify-between border-t border-rice-line pt-1.5 text-base font-semibold">
                  <dt>Total</dt>
                  <dd>{formatNPR(total)}</dd>
                </div>
              </dl>
              <Link to="/cart" onClick={closeDrawer} className="btn-primary mt-4 w-full">
                Proceed to Order
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
