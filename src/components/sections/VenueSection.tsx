interface VenueInfo {
  venueName: string;
  addressLines: readonly string[];
  coordinates: { lat: number; lng: number };
  mapUrl: string;
  timeLabel: string;
  note?: string;
}

interface VenueSectionProps {
  groomVenue: VenueInfo;
  brideVenue: VenueInfo;
}

function VenueCard({ venue }: { venue: VenueInfo }) {
  return (
    <article className="flex min-w-0 flex-col border-b border-[var(--border-soft)] py-6 sm:py-8">
      <p className="text-sm font-medium text-[var(--accent)]">{venue.timeLabel}</p>
      <h3 className="mt-2 font-display-serif text-2xl font-medium leading-snug text-[var(--ink)] sm:text-3xl">
        {venue.venueName}
      </h3>
      <address className="mt-4 space-y-1 text-sm not-italic leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
        {venue.addressLines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </address>
      {venue.note && (
        <p className="mt-3 max-w-[55ch] text-sm leading-6 text-[var(--muted)]">
          {venue.note}
        </p>
      )}
      <a
        href={venue.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Mở ${venue.venueName} trên Google Maps`}
        className="focus-ring-accent mt-4 inline-flex min-h-11 w-fit items-center text-sm font-semibold text-[var(--ink)] underline underline-offset-4 decoration-[var(--accent)]"
      >
        Mở địa điểm trên Google Maps
      </a>
    </article>
  );
}

export function VenueSection({ groomVenue, brideVenue }: VenueSectionProps) {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&origin=${brideVenue.coordinates.lat},${brideVenue.coordinates.lng}&destination=${groomVenue.coordinates.lat},${groomVenue.coordinates.lng}&travelmode=driving`;

  return (
    <section
      id="venue"
      aria-labelledby="venue-heading"
      className="scroll-mt-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-soft)] pb-5">
        <div>
          <p className="text-sm font-medium text-[var(--accent)]">Địa điểm</p>
          <h2
            id="venue-heading"
            className="chapter-title mt-2 font-display-serif text-3xl sm:text-4xl"
          >
            Nơi đón tiếp
          </h2>
        </div>
      </div>

      <div className="grid gap-x-10 md:grid-cols-2">
        <VenueCard venue={brideVenue} />
        <VenueCard venue={groomVenue} />
      </div>

      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="focus-ring-accent mt-4 inline-flex min-h-11 items-center gap-2 border-b border-[var(--border-soft)] pb-1 text-sm font-medium text-[var(--muted)] underline-offset-4 hover:text-[var(--ink)] hover:underline"
      >
        Chỉ đường từ nhà gái sang nhà trai
      </a>
    </section>
  );
}
