export function formatNPR(amount) {
  return `NPR ${Math.round(amount).toLocaleString("en-IN")}`;
}

export function isOpenNow(weeklySchedule) {
  const now = new Date();
  const day = now.getDay();
  const hourDecimal = now.getHours() + now.getMinutes() / 60;
  const slots = weeklySchedule[day] || [];
  return slots.some((slot) => hourDecimal >= slot.open && hourDecimal < slot.close);
}

export function buildWhatsAppLink(number, message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encoded}`;
}

export function starArray(rating) {
  const rounded = Math.round(rating);
  return Array.from({ length: 5 }, (_, i) => i < rounded);
}

export function formatReviewDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}
