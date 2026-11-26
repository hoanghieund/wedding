import { EVENT_DATA } from "@/lib/constants/event-data";

export default function ScheduleSection() {
  return (
    <section
      id="schedule"
      aria-labelledby="schedule-heading"
      className="scroll-mt-8"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-soft)] pb-5 sm:mb-10">
        <div>
          <p className="text-sm font-medium text-[var(--accent)]">Trong ngày</p>
          <h2
            id="schedule-heading"
            className="chapter-title mt-2 font-display-serif text-3xl sm:text-4xl"
          >
            Lịch trình buổi lễ
          </h2>
        </div>
        <p className="text-sm text-[var(--muted)]">{EVENT_DATA.event.title}</p>
      </div>

      <ol className="divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
        {EVENT_DATA.schedule.map((item) => (
          <li
            key={`${item.time}-${item.title}`}
            className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6 sm:py-6"
          >
            <p className="pt-1 font-mono text-xs font-semibold tabular-nums text-[var(--accent)] sm:text-sm">
              {item.time}
            </p>
            <div className="min-w-0">
              <h3 className="font-display-serif text-xl font-medium leading-snug text-[var(--ink)] sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-2 max-w-[65ch] text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
