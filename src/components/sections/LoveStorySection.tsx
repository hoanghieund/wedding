import Image from "next/image";
import { EVENT_DATA } from "@/lib/constants/event-data";
import { WeddingIcon, type WeddingIconName } from "@/components/ui/WeddingIcon";

const MILESTONE_ICONS: Record<string, WeddingIconName> = {
  FIRST_SPARK: "sparkles",
  THE_DEPARTURE: "plane",
  LONG_DISTANCE: "letter",
  REUNION_TRIPS: "map",
  NEW_BEGINNING: "sunrise",
  WEDDING_DAY: "ring",
};

type StoryPhoto = { src: string; alt: string };
type LoveStorySectionProps = {
  photos: {
    departure?: StoryPhoto;
    reunion?: StoryPhoto;
  };
};

export default function LoveStorySection({ photos }: LoveStorySectionProps) {
  const timeline = EVENT_DATA.loveStoryTimeline;

  return (
    <section id="story" aria-labelledby="story-heading" className="scroll-mt-8">
      <div className="mb-8 border-b border-[var(--border-soft)] pb-5 sm:mb-10">
        <p className="text-sm font-medium text-[var(--accent)]">Chúng mình</p>
        <h2
          id="story-heading"
          className="chapter-title mt-2 font-display-serif text-3xl sm:text-4xl"
        >
          {EVENT_DATA.copy.sections.storyTitle}
        </h2>
      </div>

      <ol className="divide-y divide-[var(--border-soft)] border-y border-[var(--border-soft)]">
        {timeline.map((milestone, index) => {
          const photo =
            milestone.code === "THE_DEPARTURE"
              ? photos.departure
              : milestone.code === "REUNION_TRIPS"
                ? photos.reunion
                : undefined;

          return (
            <li
              key={milestone.code}
              className="grid gap-4 py-6 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-8 sm:py-8"
            >
              <div className="flex items-center gap-3 sm:block">
                <span className="font-display-serif text-3xl leading-none text-[var(--accent)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-xs font-semibold tracking-wide text-[var(--muted)] sm:mt-3">
                  {milestone.date}
                </p>
              </div>
              <article className="grid min-w-0 gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(12rem,0.8fr)] sm:items-start">
                <div>
                  <p className="flex items-center gap-2 text-sm text-[var(--muted)]">
                    <WeddingIcon
                      aria-hidden="true"
                      className="h-4 w-4 text-[var(--accent)]"
                      name={MILESTONE_ICONS[milestone.code] ?? "sparkles"}
                    />
                    {milestone.label}
                  </p>
                  <h3 className="mt-2 font-display-serif text-2xl font-medium leading-snug text-[var(--ink)] sm:text-3xl">
                    {milestone.title}
                  </h3>
                  <p className="mt-3 max-w-[60ch] text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
                    {milestone.desc}
                  </p>
                </div>
                {photo && (
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--photo-slot)]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 40vw"
                      className="object-cover object-[center_35%]"
                    />
                  </div>
                )}
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
