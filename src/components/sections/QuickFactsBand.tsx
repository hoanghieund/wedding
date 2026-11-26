"use client";

import { EVENT_DATA } from "@/lib/constants/event-data";
import { formatDateTime } from "@/lib/formatters/date-format";
import { useInView } from "@/hooks/useInView";
import { WeddingIcon, type WeddingIconName } from "@/components/ui/WeddingIcon";

export function QuickFactsBand() {
  const { ref, isInView } = useInView(0.2);
  const quickFacts = [
    { icon: "calendar" as const, label: EVENT_DATA.copy.quickFacts.dateLabel, value: formatDateTime(EVENT_DATA.event.startTime) },
    {
      icon: "pin" as const,
      label: EVENT_DATA.copy.quickFacts.venueLabel,
      venues: [EVENT_DATA.venues.bride, EVENT_DATA.venues.groom],
    },
    { icon: "shirt" as const, label: EVENT_DATA.copy.quickFacts.dressCodeLabel, value: EVENT_DATA.details.dressCode },
    { icon: "clock" as const, label: EVENT_DATA.copy.quickFacts.rsvpDeadlineLabel, value: formatDateTime(EVENT_DATA.rsvp.deadline) },
  ];

  return (
    <section
      ref={ref}
      aria-label={EVENT_DATA.copy.quickFacts.ariaLabel}
      className="relative border-y border-[var(--border-soft)] bg-[var(--bg-elevated)]/60 py-16 sm:py-20"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-deep)]/40 via-transparent to-[var(--bg-deep)]/40" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
        {quickFacts.map((fact, index) => (
          <div
            key={fact.label}
            className={`group section-shell hover-lift rounded-xl p-6 text-center ${fact.venues ? "lg:col-span-2" : ""} ${isInView ? `animate-fade-up stagger-${index + 1}` : 'reveal-hidden'}`}
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-soft)] bg-[var(--surface)] text-[var(--accent-soft)] shadow-[var(--glow-soft)] transition-all duration-300 group-hover:scale-110 group-hover:border-[var(--accent-soft)] mx-auto">
              <WeddingIcon name={fact.icon as WeddingIconName} className="h-6 w-6" />
            </div>
            <p className="section-label text-[10px]">
              {fact.label}
            </p>
            <div className="mt-2">
              {fact.venues ? (
                <ul className="space-y-3 text-base font-body-serif leading-6 text-[var(--text-primary)] lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
                  {fact.venues.map((venue) => (
                    <li key={venue.venueName} className="space-y-1">
                      <p className="font-medium text-[var(--accent)]">{venue.venueName}</p>
                      <p>{venue.addressLines.join(", ")}</p>
                      <a
                        href={venue.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="focus-ring-accent inline-flex min-h-11 items-center text-sm text-[var(--accent)] underline underline-offset-4 transition hover:text-[var(--accent-soft)]"
                      >
                        Chỉ đường đến {venue.venueName}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="whitespace-pre-line text-base font-body-serif leading-7 text-[var(--text-primary)]">
                  {fact.value}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
