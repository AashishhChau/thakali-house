import { useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { useCart } from "../context/CartContext";
import { formatNPR } from "../utils/format";
import { IconMinus, IconPlus, IconTrash, IconCheck } from "../components/Icons";
import { submitOrder } from "../api/mockApi";

export default function Cart() {
  const { items, subtotal, delivery, total, increaseQty, decreaseQty, removeItem, clearCart } = useCart();
  const [showForm, setShowForm] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [orderResult, setOrderResult] = useState(null);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    notes: "",
    payment: "cod",
  });
  const [errors, setErrors] = useState({});

  function updateField(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function validate() {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required.";
    if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number.";
    if (!form.address.trim()) e.address = "Delivery address is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    try {
      const result = await submitOrder({
        items,
        subtotal,
        delivery,
        total,
        customer: form,
      });
      setOrderResult(result);
      setStatus("success");
      clearCart();
    } catch {
      setStatus("idle");
      setErrors({ submit: "Something went wrong submitting your order. Please try again." });
    }
  }

  if (status === "success") {
    return (
      <>
        <Seo title="Order Confirmed" description="Your order at Thakali House has been received." canonicalPath="/cart" />
        <section className="section flex flex-col items-center py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-pine/15 text-pine">
            <IconCheck className="h-8 w-8" />
          </div>
          <h1 className="mt-6 font-display text-3xl font-semibold">Your order has been received successfully.</h1>
          <p className="mt-3 max-w-md text-ink-soft">
            Order reference <span className="font-semibold text-ink">{orderResult.orderId}</span>. This is a frontend
            demonstration — no real order has been placed or charged.
          </p>
          <Link to="/menu" className="btn-primary mt-8">
            Back to Menu
          </Link>
        </section>
      </>
    );
  }

  if (items.length === 0 && !showForm) {
    return (
      <>
        <Seo title="Your Cart" description="Review items in your Thakali House cart." canonicalPath="/cart" />
        <section className="section flex flex-col items-center gap-4 py-24 text-center">
          <h1 className="font-display text-2xl font-semibold">Your cart is empty</h1>
          <p className="text-ink-soft">Browse the menu and add a few Nepali favourites to get started.</p>
          <Link to="/menu" className="btn-primary">
            Browse Menu
          </Link>
        </section>
      </>
    );
  }

  return (
    <>
      <Seo title="Your Cart" description="Review items in your Thakali House cart and place your order." canonicalPath="/cart" />
      <section className="section py-12">
        <h1 className="font-display text-3xl font-semibold">Your Cart</h1>

        <div className="mt-8 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ul className="divide-y divide-rice-line card">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 p-4 sm:p-5">
                  <img src={item.image} alt={item.name} className="h-20 w-20 shrink-0 rounded-lg object-cover" loading="lazy" />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display font-semibold">{item.name}</p>
                      <button onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name}`} className="text-ink-soft hover:text-sindoor">
                        <IconTrash />
                      </button>
                    </div>
                    <p className="text-sm text-ink-soft">{formatNPR(item.price)} each</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 hover:border-sindoor hover:text-sindoor"
                        >
                          <IconMinus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => increaseQty(item.id)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/15 hover:border-sindoor hover:text-sindoor"
                        >
                          <IconPlus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="font-semibold">{formatNPR(item.price * item.quantity)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <button onClick={clearCart} className="mt-4 text-sm font-medium text-ink-soft underline-offset-2 hover:text-sindoor hover:underline">
              Clear cart
            </button>
          </div>

          <div>
            <div className="card sticky top-24 p-6">
              <h2 className="font-display text-lg font-semibold">Order Summary</h2>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Subtotal</dt>
                  <dd>{formatNPR(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Delivery</dt>
                  <dd>{formatNPR(delivery)}</dd>
                </div>
                <div className="flex justify-between border-t border-rice-line pt-2 text-base font-semibold">
                  <dt>Total</dt>
                  <dd>{formatNPR(total)}</dd>
                </div>
              </dl>

              {!showForm ? (
                <button onClick={() => setShowForm(true)} className="btn-primary mt-6 w-full">
                  Proceed to Order
                </button>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div>
                    <label className="label" htmlFor="fullName">Full Name</label>
                    <input
                      id="fullName"
                      className="input"
                      value={form.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      autoComplete="name"
                    />
                    {errors.fullName && <p className="mt-1 text-xs text-sindoor">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="label" htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      className="input"
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      autoComplete="tel"
                      placeholder="98XXXXXXXX"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-sindoor">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="label" htmlFor="address">Delivery Address</label>
                    <textarea
                      id="address"
                      className="input"
                      rows={2}
                      value={form.address}
                      onChange={(e) => updateField("address", e.target.value)}
                    />
                    {errors.address && <p className="mt-1 text-xs text-sindoor">{errors.address}</p>}
                  </div>
                  <div>
                    <label className="label" htmlFor="notes">Order Notes (optional)</label>
                    <textarea
                      id="notes"
                      className="input"
                      rows={2}
                      value={form.notes}
                      onChange={(e) => updateField("notes", e.target.value)}
                      placeholder="e.g. less spicy, extra achar"
                    />
                  </div>
                  <div>
                    <span className="label">Payment Method</span>
                    <div className="space-y-2">
                      {[
                        { id: "cod", label: "Cash on Delivery" },
                        { id: "esewa", label: "eSewa (UI only)" },
                        { id: "khalti", label: "Khalti (UI only)" },
                      ].map((opt) => (
                        <label key={opt.id} className="flex items-center gap-2 text-sm">
                          <input
                            type="radio"
                            name="payment"
                            value={opt.id}
                            checked={form.payment === opt.id}
                            onChange={() => updateField("payment", opt.id)}
                            className="h-4 w-4 accent-sindoor"
                          />
                          {opt.label}
                        </label>
                      ))}
                    </div>
                  </div>

                  {errors.submit && <p className="text-xs text-sindoor">{errors.submit}</p>}

                  <button type="submit" disabled={status === "submitting"} className="btn-primary w-full disabled:opacity-60">
                    {status === "submitting" ? "Placing Order..." : "Place Order"}
                  </button>
                  <p className="text-center text-xs text-ink-soft">This is a frontend demonstration — no real payment is processed.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
