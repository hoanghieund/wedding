import CountdownTimer from "@/components/ui/CountdownTimer";
import { EVENT_DATA } from "@/lib/constants/event-data";
import { formatDateTime } from "@/lib/formatters/date-format";

export function QuickFactsBand() {
  const venues = [EVENT_DATA.venues.bride, EVENT_DATA.venues.groom];
  const scheduleStart = EVENT_DATA.schedule[0].time.slice(0, 5);
  const scheduleEnd = EVENT_DATA.schedule.at(-1)!.time.slice(-5);

  return (
    <section
      aria-label={EVENT_DATA.copy.quickFacts.ariaLabel}
      className="border-y border-[var(--border-soft)] bg-[var(--bg-elevated)]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 px-5 sm:px-8 md:grid-cols-4 lg:px-12">
        <article className="border-b border-r border-[var(--border-soft)] py-2 pr-4 md:py-6">
          <p className="text-xs font-semibold tracking-wide text-[var(--muted)]">
            Thời gian
          </p>
          <p className="mt-2 text-sm font-medium leading-6 text-[var(--ink)]">
            {scheduleStart}–{scheduleEnd}
          </p>
        </article>

        <article className="border-b border-[var(--border-soft)] py-2 md:border-r md:py-6">
          <p className="text-xs font-semibold tracking-wide text-[var(--muted)]">
            {EVENT_DATA.copy.quickFacts.dateLabel}
          </p>
          <p className="mt-2 text-sm font-medium leading-6 text-[var(--ink)]">
            {formatDateTime(EVENT_DATA.event.startTime)}
          </p>
        </article>

        <article className="border-b border-r border-[var(--border-soft)] py-2 pr-4 md:py-6">
          <p className="text-xs font-semibold tracking-wide text-[var(--muted)]">
            {EVENT_DATA.copy.quickFacts.rsvpDeadlineLabel}
          </p>
          <p className="mt-2 text-sm font-medium leading-6 text-[var(--ink)]">
            {formatDateTime(EVENT_DATA.rsvp.deadline)}
          </p>
        </article>

        <article className="border-b border-[var(--border-soft)] py-2 md:py-6">
          <p className="text-xs font-semibold tracking-wide text-[var(--muted)]">
            {EVENT_DATA.copy.quickFacts.dressCodeLabel}
          </p>
          <p className="mt-2 text-sm font-medium leading-6 text-[var(--ink)]">
            {EVENT_DATA.details.dressCode}
          </p>
        </article>

        <div className="col-span-2 flex flex-col gap-1 border-b border-[var(--border-soft)] py-2 md:col-span-4 md:py-3">
          <p className="text-xs text-[var(--muted)]">
            {EVENT_DATA.copy.hero.countdownLabel}
          </p>
          <div className="mx-auto w-full max-w-md">
            <CountdownTimer />
          </div>
        </div>

        <article className="col-span-2 py-5 md:col-span-4 md:py-6">
          <p className="text-xs font-semibold tracking-wide text-[var(--muted)]">
            {EVENT_DATA.copy.quickFacts.venueLabel}
          </p>
          <ul className="mt-3 grid gap-4 sm:grid-cols-2">
            {venues.map((venue) => (
              <li key={venue.venueName} className="min-w-0">
                <p className="font-medium text-[var(--ink)]">{venue.venueName}</p>
                <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
                  {venue.addressLines.join(", ")}
                </p>
                <a
                  href={venue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring-accent mt-1 inline-flex min-h-11 items-center text-sm font-medium text-[var(--accent-soft)] underline underline-offset-4"
                >
                  Chỉ đường
                </a>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
