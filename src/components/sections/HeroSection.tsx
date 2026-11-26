import { EVENT_DATA } from "@/lib/constants/event-data";

const eventDate = new Date(EVENT_DATA.event.startTime);
const eventDay = new Intl.DateTimeFormat("vi-VN", {
  day: "2-digit",
  timeZone: EVENT_DATA.event.timeZone,
}).format(eventDate);
const eventMonthYear = new Intl.DateTimeFormat("vi-VN", {
  month: "long",
  year: "numeric",
  timeZone: EVENT_DATA.event.timeZone,
}).format(eventDate);

export default function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" id="hero" className="bg-[var(--bg)]">
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 border-b border-[var(--border-soft)] px-5 py-2 sm:px-8 md:py-4 lg:px-12">
        <a
          href="#hero"
          aria-label={EVENT_DATA.couple.combinedName}
          className="focus-ring-accent inline-flex min-h-11 items-center font-display-serif text-sm font-semibold tracking-[0.12em]"
        >
          {EVENT_DATA.couple.initials}
        </a>
        <nav aria-label="Điều hướng thiệp" className="flex items-center gap-4 text-sm sm:gap-7">
          <a className="focus-ring-accent inline-flex min-h-11 items-center underline-offset-4 hover:underline" href="#schedule">Chương trình</a>
          <a className="focus-ring-accent inline-flex min-h-11 items-center underline-offset-4 hover:underline" href="#venue">Địa điểm</a>
          <a className="focus-ring-accent inline-flex min-h-11 items-center underline-offset-4 hover:underline" href="#rsvp">Phản hồi</a>
        </nav>
      </header>

      <div className="mx-auto grid max-w-7xl md:grid-cols-2">
        <div className="order-2 flex flex-col justify-center px-5 pb-4 pt-4 sm:px-8 sm:pb-10 sm:pt-8 md:order-1 md:min-h-[600px] md:px-12 md:py-14">
          <p className="text-sm font-medium text-[var(--accent)]">
            {EVENT_DATA.copy.hero.invitation}
          </p>
          <time dateTime={EVENT_DATA.event.startTime} className="mt-3 flex items-baseline gap-3 text-[var(--accent)] sm:mt-4">
            <span className="font-display-serif text-6xl leading-none tracking-[-0.06em] sm:text-7xl">{eventDay}</span>
            <span className="text-sm font-semibold tracking-[0.1em] sm:text-base">{eventMonthYear}</span>
          </time>
          <h1
            id="hero-heading"
            tabIndex={-1}
            className="mt-2 max-w-xl font-display-serif text-3xl font-medium leading-[0.98] tracking-[-0.055em] text-[var(--ink)] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:mt-3 sm:text-5xl md:mt-5 md:text-7xl"
          >
            <span className="block">{EVENT_DATA.couple.groom.name}</span>
            <span aria-hidden="true" className="block py-0.5 text-[var(--accent)] md:py-1">&amp;</span>
            <span className="block">{EVENT_DATA.couple.bride.name}</span>
          </h1>
          <p className="mt-3 max-w-[38ch] text-sm leading-6 text-[var(--muted)] sm:mt-4 sm:text-base sm:leading-7 md:mt-5">
            {EVENT_DATA.event.description}
          </p>
          <a
            href="#rsvp"
            className="focus-ring-accent mt-3 inline-flex min-h-12 w-fit items-center justify-center bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-[var(--paper)] transition-colors hover:bg-[var(--accent)] sm:mt-4 md:mt-6"
          >
            {EVENT_DATA.copy.hero.rsvpLabel}
          </a>
        </div>

        <div
          role="img"
          aria-label="Ảnh cưới thật sẽ được thay sau"
          className="order-1 grid min-h-[160px] place-items-center bg-[var(--photo-slot)] px-6 py-2 text-[var(--muted)] sm:min-h-[210px] md:order-2 md:min-h-[600px] md:p-10"
        >
          <p className="inline-flex w-full max-w-xs items-center gap-4">
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--muted)]/50" />
            <span className="font-display-serif text-4xl leading-none tracking-[-0.04em] text-[var(--ink)]">
              {EVENT_DATA.couple.initials}
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--muted)]/50" />
          </p>
          <p className="border border-[var(--muted)]/50 px-5 py-3 text-center text-xs font-semibold tracking-[0.12em] text-[var(--ink)]">
            ẢNH CƯỚI THẬT SẼ ĐƯỢC THAY SAU
          </p>
        </div>
      </div>
    </section>
  );
}
