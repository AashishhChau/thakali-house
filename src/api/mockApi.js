// A dummy/mock API. Nothing here talks to a real backend — it wraps the
// static data in src/data with an artificial delay (and an occasional
// simulated failure) so the rest of the app can be written exactly as it
// would be against a real REST endpoint, including loading and error UI.

import { menuItems, categories } from "../data/menuData";
import { reviewsData } from "../data/reviewsData";

const NETWORK_DELAY_MS = 500;

// Set to a small number > 0 to rehearse the error state during development,
// e.g. 0.15 for a ~15% chance of a simulated failure. Kept at 0 by default
// so the demo is reliable.
const SIMULATED_FAILURE_RATE = 0;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function maybeFail() {
  if (Math.random() < SIMULATED_FAILURE_RATE) {
    throw new Error("Network error: could not reach the menu service.");
  }
}

export async function fetchCategories() {
  await delay(NETWORK_DELAY_MS);
  maybeFail();
  return categories;
}

export async function fetchMenuItems({ category } = {}) {
  await delay(NETWORK_DELAY_MS);
  maybeFail();
  if (!category || category === "all") return menuItems;
  return menuItems.filter((item) => item.category === category);
}

export async function fetchMenuItemById(id) {
  await delay(NETWORK_DELAY_MS);
  maybeFail();
  const item = menuItems.find((i) => i.id === id);
  if (!item) throw new Error("Item not found");
  return item;
}

export async function fetchFeaturedItems() {
  await delay(NETWORK_DELAY_MS);
  maybeFail();
  return menuItems.filter((item) => item.featured);
}

export async function fetchReviews() {
  await delay(NETWORK_DELAY_MS);
  maybeFail();
  return reviewsData;
}

// Simulates submitting an order to a backend. Always "succeeds" after a
// short delay since this is a frontend-only demonstration.
export async function submitOrder(orderPayload) {
  await delay(700);
  return {
    success: true,
    orderId: `TH-${Math.floor(100000 + Math.random() * 900000)}`,
    receivedAt: new Date().toISOString(),
    ...orderPayload,
  };
}

// Simulates submitting a table reservation.
export async function submitReservation(reservationPayload) {
  await delay(700);
  return {
    success: true,
    confirmationId: `RES-${Math.floor(100000 + Math.random() * 900000)}`,
    receivedAt: new Date().toISOString(),
    ...reservationPayload,
  };
}
