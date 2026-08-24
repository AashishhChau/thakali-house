import { useEffect, useState } from "react";
import { restaurantInfo } from "../data/restaurantInfo";
import { isOpenNow } from "../utils/format";
import { IconClock } from "./Icons";

export default function OpeningHours() {
  const [open, setOpen] = useState(() => isOpenNow(restaurantInfo.weeklySchedule));

  useEffect(() => {
    const interval = setInterval(() => setOpen(isOpenNow(restaurantInfo.weeklySchedule)), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
          <IconClock className="h-5 w-5 text-sindoor" />
          Opening Hours
        </h3>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            open ? "bg-pine/15 text-pine" : "bg-ink-soft/15 text-ink-soft"
          }`}
        >
          {open ? "Open Now" : "Closed Now"}
        </span>
      </div>
      <dl className="mt-4 space-y-3">
        {restaurantInfo.hours.map((row) => (
          <div key={row.days} className="flex items-start justify-between gap-4 border-b border-rice-line pb-3 last:border-0 last:pb-0">
            <dt className="font-medium">{row.days}</dt>
            <dd className="text-right text-sm text-ink-soft">
              <div>Lunch: {row.lunch}</div>
              <div>Dinner: {row.dinner}</div>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
