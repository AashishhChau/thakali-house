import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { IconCart, IconMenu, IconClose } from "./Icons";
import { WhatsAppCta } from "./WhatsAppButton";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "Our Story" },
  { to: "/menu", label: "Menu" },
  { to: "/menu", label: "Thakali Set" },
  { to: "/reservation", label: "Reservation" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalQuantity, openDrawer } = useCart();

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-gray-200">
      <nav
        className="mx-auto max-w-7xl px-8 py-6 flex h-full items-center justify-between"
        aria-label="Main navigation"
      >
        <NavLink
          to="/"
          className="flex items-center gap-2 shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <MomoMark />
          <span className="text-2xl font-semibold text-gray-900">
            Thakali Ghar
          </span>
        </NavLink>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `text-sm font-medium transition-all border-b-2 pb-1 ${
                    isActive
                      ? "border-gray-900 font-semibold text-gray-900"
                      : "border-transparent text-gray-700 hover:text-gray-900"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={openDrawer}
            className="relative flex items-center gap-2 rounded-full border border-gray-900/15 px-4 py-2 text-sm font-medium text-gray-900 transition-colors hover:bg-gray-100"
            aria-label={`Open cart, ${totalQuantity} items`}
          >
            <IconCart className="h-5 w-5" />
            Cart
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-gray-900 text-[11px] font-bold text-white">
                {totalQuantity}
              </span>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openDrawer}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-900"
            aria-label={`Open cart, ${totalQuantity} items`}
          >
            <IconCart className="h-6 w-6" />
            {totalQuantity > 0 && (
              <span className="absolute top-0 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-gray-900 text-[10px] font-bold text-white">
                {totalQuantity}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-900"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white/95 px-8 pb-6 pt-4 animate-fade-up">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-4 py-3 text-base font-semibold transition-all border-l-4 ${
                      isActive
                        ? "border-gray-900 bg-gray-50 text-gray-900"
                        : "border-transparent text-gray-700 hover:bg-gray-50"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <WhatsAppCta className="w-full" />
          </div>
        </div>
      )}
    </header>
  );
}

function MomoMark() {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#C13B2E" />
      <path
        d="M20 9c-6.8 0-11 3.8-11 8 0 4.9 4.8 8 8 8.2 0 0-1.2 1.9 1.2 2.8 0 0-.6-1.9 1.2-2.2 1.9 1.9 5 2.1 7.4-.7 3.1-.6 5.6-3.7 5.6-8 0-4.4-5.6-8-12.4-8z"
        fill="#FBF6EC"
      />
    </svg>
  );
}
