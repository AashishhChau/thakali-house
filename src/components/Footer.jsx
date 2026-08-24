import { Link } from "react-router-dom";
import { restaurantInfo } from "../data/restaurantInfo";
import { WhatsAppCta } from "./WhatsAppButton";

export default function Footer() {
  return (
    <footer className="mt-20 bg-ink text-rice">
      <div className="garland" />
      <div className="section grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="font-display text-xl font-semibold">Thakali House</h3>
          <p className="mt-2 text-sm text-rice/70">{restaurantInfo.tagline}</p>
          <div className="mt-4">
            <WhatsAppCta />
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-marigold-light">Explore</h4>
          <ul className="mt-3 space-y-2 text-sm text-rice/80">
            <li><Link to="/menu" className="hover:text-marigold-light">Menu</Link></li>
            <li><Link to="/about" className="hover:text-marigold-light">About Us</Link></li>
            <li><Link to="/reservation" className="hover:text-marigold-light">Reservations</Link></li>
            <li><Link to="/reviews" className="hover:text-marigold-light">Reviews</Link></li>
            <li><Link to="/contact" className="hover:text-marigold-light">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-marigold-light">Visit Us</h4>
          <p className="mt-3 text-sm text-rice/80">{restaurantInfo.address}</p>
          <p className="mt-2 text-sm text-rice/80">{restaurantInfo.phone}</p>
          <p className="text-sm text-rice/80">{restaurantInfo.email}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-marigold-light">Hours</h4>
          <ul className="mt-3 space-y-1.5 text-sm text-rice/80">
            {restaurantInfo.hours.map((row) => (
              <li key={row.days}>
                <span className="block font-medium text-rice">{row.days}</span>
                {row.lunch} &middot; {row.dinner}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-rice/10 py-5 text-center text-xs text-rice/50">
        © {new Date().getFullYear()} Thakali House. Portfolio demo project — not a real business.
      </div>
    </footer>
  );
}
