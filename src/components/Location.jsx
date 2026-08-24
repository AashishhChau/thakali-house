import { restaurantInfo } from "../data/restaurantInfo";
import { IconPin } from "./Icons";

export default function Location() {
  return (
    <div className="card overflow-hidden">
      <div className="aspect-[16/9] w-full bg-rice-line">
        <iframe
          title="Thakali House location on Google Maps"
          src={restaurantInfo.mapsEmbedUrl}
          className="h-full w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-sm text-ink-soft">
          <IconPin className="mt-0.5 h-5 w-5 shrink-0 text-sindoor" />
          {restaurantInfo.address}
        </p>
        <a href={restaurantInfo.mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary shrink-0">
          Get Directions
        </a>
      </div>
    </div>
  );
}
