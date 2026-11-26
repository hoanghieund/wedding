import { EVENT_DATA } from "@/lib/constants/event-data";

export function FooterSection() {
  return (
    <footer className="border-t border-[var(--border-soft)] py-12 sm:py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-5 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-wide text-[var(--accent)]">
            {EVENT_DATA.copy.footer.thankYouEyebrow}
          </p>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
            {EVENT_DATA.copy.footer.thankYouMessage}
          </p>
          <p className="mt-4 font-display-serif text-xl text-[var(--ink)]">
            {EVENT_DATA.couple.combinedName}
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">
            {EVENT_DATA.event.title}
          </p>
        </div>
        <div className="flex items-end gap-6">
          <p className="text-xs text-[var(--muted)]">
            &copy; {new Date().getFullYear()} {EVENT_DATA.couple.combinedName}
          </p>
          <a
            href="#hero"
            className="focus-ring-accent inline-flex min-h-11 items-center border-b border-[var(--border-soft)] text-sm font-medium text-[var(--ink)] underline-offset-4 hover:underline"
          >
            {EVENT_DATA.copy.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
