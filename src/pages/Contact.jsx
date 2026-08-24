import Seo from "../components/Seo";
import OpeningHours from "../components/OpeningHours";
import Location from "../components/Location";
import { WhatsAppCta } from "../components/WhatsAppButton";
import { restaurantInfo } from "../data/restaurantInfo";
import { IconPin } from "../components/Icons";

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact Us"
        description="Get in touch with Thakali House — Nepali restaurant in Kathmandu. Address, phone, WhatsApp and opening hours."
        canonicalPath="/contact"
      />
      <section className="section py-12">
        <p className="eyebrow">Get In Touch</p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Contact Us</h1>
        <p className="mt-2 max-w-2xl text-ink-soft">
          Have a question about an order, a large group booking, or just want to say hello? Reach out any way that suits you.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="card p-6">
            <h2 className="font-display text-lg font-semibold">Phone & Email</h2>
            <p className="mt-3 text-sm text-ink-soft">
              <a href={`tel:${restaurantInfo.phone.replace(/\s/g, "")}`} className="hover:text-sindoor">{restaurantInfo.phone}</a>
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              <a href={`mailto:${restaurantInfo.email}`} className="hover:text-sindoor">{restaurantInfo.email}</a>
            </p>
            <div className="mt-4">
              <WhatsAppCta message="Hello, I have a question about Thakali House." />
            </div>
          </div>

          <div className="card p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
              <IconPin className="h-5 w-5 text-sindoor" /> Address
            </h2>
            <p className="mt-3 text-sm text-ink-soft">{restaurantInfo.address}</p>
            <a href={restaurantInfo.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block btn-secondary">
              Get Directions
            </a>
          </div>

          <OpeningHours />
        </div>

        <div className="mt-10">
          <Location />
        </div>
      </section>
    </>
  );
}
