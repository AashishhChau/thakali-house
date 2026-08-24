import { useState } from "react";
import Seo from "../components/Seo";
import { IconCheck } from "../components/Icons";
import { WhatsAppCta } from "../components/WhatsAppButton";
import { submitReservation } from "../api/mockApi";

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: "2",
  request: "",
};

export default function Reservation() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success
  const [confirmation, setConfirmation] = useState(null);

  function updateField(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function validate() {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required.";
    if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())) e.phone = "Enter a valid phone number.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "Enter a valid email address.";
    if (!form.date) e.date = "Please choose a date.";
    if (!form.time) e.time = "Please choose a time.";
    if (!form.guests || Number(form.guests) < 1) e.guests = "At least 1 guest is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    const result = await submitReservation(form);
    setConfirmation(result);
    setStatus("success");
  }

  if (status === "success") {
    return (
      <>
        <Seo title="Reservation Confirmed" description="Your table reservation at Thakali House." canonicalPath="/reservation" />
        <section className="section flex flex-col items-center py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-pine/15 text-pine">
            <IconCheck className="h-8 w-8" />
          </div>
          <h1 className="mt-6 font-display text-3xl font-semibold">Your table has been requested.</h1>
          <p className="mt-3 max-w-md text-ink-soft">
            Confirmation reference <span className="font-semibold text-ink">{confirmation.confirmationId}</span>. We'll
            confirm your table for {confirmation.guests} guest{confirmation.guests === "1" ? "" : "s"} on {confirmation.date} at{" "}
            {confirmation.time}. This is a frontend demonstration — no real reservation has been made.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button onClick={() => { setForm(initialForm); setStatus("idle"); }} className="btn-secondary">
              Make Another Reservation
            </button>
            <WhatsAppCta message="Hello, I just requested a table reservation and would like to confirm the details." />
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <Seo
        title="Reserve a Table"
        description="Reserve a table at Thakali House, a Nepali restaurant in Kathmandu. Choose your date, time and party size."
        canonicalPath="/reservation"
      />
      <section className="section py-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Book Ahead</p>
          <h1 className="mt-2 text-3xl font-semibold">Reserve a Table</h1>
          <p className="mt-2 text-ink-soft">Planning a family dinner or a celebration? Let us know and we'll have your table ready.</p>
        </div>

        <form onSubmit={handleSubmit} className="card mx-auto mt-10 max-w-2xl space-y-5 p-6 sm:p-8" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="fullName">Full Name</label>
              <input id="fullName" className="input" value={form.fullName} onChange={(e) => updateField("fullName", e.target.value)} autoComplete="name" />
              {errors.fullName && <p className="mt-1 text-xs text-sindoor">{errors.fullName}</p>}
            </div>
            <div>
              <label className="label" htmlFor="phone">Phone Number</label>
              <input id="phone" className="input" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} autoComplete="tel" placeholder="98XXXXXXXX" />
              {errors.phone && <p className="mt-1 text-xs text-sindoor">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label className="label" htmlFor="email">Email</label>
            <input id="email" type="email" className="input" value={form.email} onChange={(e) => updateField("email", e.target.value)} autoComplete="email" />
            {errors.email && <p className="mt-1 text-xs text-sindoor">{errors.email}</p>}
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label className="label" htmlFor="date">Date</label>
              <input id="date" type="date" className="input" value={form.date} onChange={(e) => updateField("date", e.target.value)} min={new Date().toISOString().split("T")[0]} />
              {errors.date && <p className="mt-1 text-xs text-sindoor">{errors.date}</p>}
            </div>
            <div>
              <label className="label" htmlFor="time">Time</label>
              <input id="time" type="time" className="input" value={form.time} onChange={(e) => updateField("time", e.target.value)} />
              {errors.time && <p className="mt-1 text-xs text-sindoor">{errors.time}</p>}
            </div>
            <div>
              <label className="label" htmlFor="guests">Number of Guests</label>
              <input id="guests" type="number" min="1" max="20" className="input" value={form.guests} onChange={(e) => updateField("guests", e.target.value)} />
              {errors.guests && <p className="mt-1 text-xs text-sindoor">{errors.guests}</p>}
            </div>
          </div>

          <div>
            <label className="label" htmlFor="request">Special Request (optional)</label>
            <textarea id="request" className="input" rows={3} value={form.request} onChange={(e) => updateField("request", e.target.value)} placeholder="e.g. window seat, birthday celebration" />
          </div>

          <button type="submit" disabled={status === "submitting"} className="btn-primary w-full disabled:opacity-60">
            {status === "submitting" ? "Reserving..." : "Reserve a Table"}
          </button>
        </form>
      </section>
    </>
  );
}
