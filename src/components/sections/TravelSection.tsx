import { EVENT_DATA } from "@/lib/constants/event-data";
import { WeddingIcon, type WeddingIconName } from "@/components/ui/WeddingIcon";

const TRAVEL_ICONS: Record<string, WeddingIconName> = {
  "hà nội": "car",
  bay: "plane",
  "xe máy": "car",
  xe: "car",
  tàu: "plane",
  taxi: "car",
};

function getIcon(title: string): WeddingIconName {
  const lower = title.toLowerCase();
  for (const [key, icon] of Object.entries(TRAVEL_ICONS)) {
    if (lower.includes(key)) return icon;
  }
  return "person";
}

export function TravelSection() {
  return (
    <section
      id="travel"
      aria-labelledby="travel-heading"
      className="scroll-mt-8"
    >
      <div className="mb-6 border-b border-[var(--border-soft)] pb-5 sm:mb-8">
        <p className="text-sm font-medium text-[var(--accent)]">Thông tin thêm</p>
        <h2
          id="travel-heading"
          className="chapter-title mt-2 font-display-serif text-3xl sm:text-4xl"
        >
          {EVENT_DATA.copy.sections.travelTitle}
        </h2>
      </div>

      {EVENT_DATA.travel.length === 0 ? (
        <p className="border-y border-dashed border-[var(--border-soft)] py-8 text-sm leading-6 text-[var(--muted)]">
          Thông tin di chuyển sẽ được cập nhật sớm.
        </p>
      ) : (
        <ul className="divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
          {EVENT_DATA.travel.map((item) => (
            <li key={item.title} className="py-5">
              <div className="flex items-start gap-3">
                <WeddingIcon
                  className="mt-1 h-5 w-5 shrink-0 text-[var(--accent)]"
                  name={getIcon(item.title)}
                />
                <div className="min-w-0">
                  <h3 className="font-display-serif text-xl font-medium text-[var(--ink)]">
                    {item.title}
                  </h3>
                  {item.summary && (
                    <p className="mt-1 text-xs font-semibold tracking-wide text-[var(--muted)]">
                      {item.summary}
                    </p>
                  )}
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    {item.details}
                  </p>
                  {item.link && (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring-accent mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--ink)] underline underline-offset-4 decoration-[var(--accent)]"
                    >
                      {item.link.label}
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
